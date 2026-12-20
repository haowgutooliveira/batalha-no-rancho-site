#!/usr/bin/env python3
"""Gera as imagens WebP e os vídeos leves do site a partir das originais.

Uso: FFMPEG=/caminho/ffmpeg python3 scripts/otimizar-midia.py
Originais ficam fora do repositório (pastas ao lado do projeto). Saída: public/img, public/media e src/data/fotos.js.
Fonte I-nn = "Fotos enviadas pelo Iago" (prioridade). IG-nn = "Fotos instagram" (apoio). nn = ordem alfabética do arquivo.
"""
import json, os, subprocess, sys
from PIL import Image, ImageOps

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJ = os.path.join(os.path.dirname(RAIZ), 'Assets')
PASTAS = {
    'I': os.path.join(PROJ, 'Fotos enviadas pelo Iago', 'WhatsApp Unknown 2026-12-10 at 09.25.03'),
    'IG': os.path.join(PROJ, 'Fotos instagram'),
}
EXT = {'I': ('.jpeg', '.jpg', '.png', '.webp'), 'IG': ('.jpg', '.webp')}
LARGURAS = (480, 960, 1600)
FF = os.environ.get('FFMPEG', 'ffmpeg')

# id: (origem, alt)
FOTOS = {
    'topo-time': ('I-40', 'Grupo de jogadores equipados posando entre as araucárias'),
    'jogo-casal': ('IG-36', 'Dupla de casais equipados com macacão e colete no campo, entre as árvores'),
    'jogo-turma': ('I-64', 'Turma de amigos equipados agachados e em pé, posando no campo'),
    'jogo-familia': ('I-65', 'Adulto e crianças equipados com máscara, colete e marcador'),
    'pais-filhos': ('I-04', 'Criança de colete mirando atrás de um tronco'),
    'selfie-time': ('I-61', 'Jogador sorrindo em selfie, com o time equipado atrás dele'),
    'campo-1': ('I-45', 'Barricadas de madeira entre as árvores'),
    'campo-2': ('I-05', 'Time reunido sob a luz da mata'),
    'equipamento': ('I-60', 'Três jogadores com máscara, colete e macacão no campo'),
    'mata-1': ('I-46', 'Campo com barricadas de madeira sob as árvores'),
    'mata-2': ('I-49', 'Barricadas e troncos no campo, em meio à mata'),
    'mata-3': ('I-51', 'Barricadas baixas de madeira na clareira do campo'),
    'passo-chegada': ('I-42', 'Placa "Rancho Batalha" montada no campo, com jogadores atrás'),
    'passo-times': ('IG-71', 'Dois times alinhados com bandeiras azul e vermelha'),
    'passo-batalha': ('I-03', 'Jogador de colete vermelho mirando atrás de uma barricada'),
    'conta': ('I-02', 'Criança de colete vermelho com marcador ao lado de uma árvore'),
    'chegar': ('I-30', 'Pôr do sol sobre a serra de Campos do Jordão'),
    'clareira': ('I-62', 'Clareira do campo sob céu azul, entre as árvores'),
    'mascote': ('IG-26', 'Cachorro golden retriever sentado na grama do Rancho'),
    'capa-roteiro': ('I-38', 'Jogadores no campo sob araucárias e céu azul'),
    'capa-aventura': ('I-41', 'Time de jogadores na mata sob um céu de nuvens'),
    'capa-horto': ('I-47', 'Árvores altas e barricadas no campo do Batalha'),
    'capa-passeios': ('I-57', 'Jogador entre as araucárias do campo'),
    'trincheira': ('I-36', 'Jogadores de máscara escondidos atrás de uma barricada de madeira com rede'),
    'mira': ('I-00', 'Criança de colete vermelho mirando o marcador entre as árvores'),
    'base': ('I-39', 'Time sentado na grama dentro da base de madeira, entre uma partida e outra'),
    'bandeira': ('I-58', 'Jogador junto à bandeira vermelha, no meio da mata'),
}
PROIBIDAS = {'I-01', 'I-63', 'I-66', 'IG-53', 'IG-68'}


def listar(chave):
    return sorted(f for f in os.listdir(PASTAS[chave]) if f.lower().endswith(EXT[chave]))


def caminho(origem):
    chave, n = origem.split('-')
    return os.path.join(PASTAS[chave], listar(chave)[int(n)])


def fotos():
    out = os.path.join(RAIZ, 'public', 'img')
    os.makedirs(out, exist_ok=True)
    manifesto = {}
    for id_, (origem, alt) in FOTOS.items():
        assert origem not in PROIBIDAS, origem
        im = ImageOps.exif_transpose(Image.open(caminho(origem))).convert('RGB')
        w, h = im.size
        larguras = [l for l in LARGURAS if l < w] + ([min(w, 1600)] if w <= 1600 else [])
        larguras = sorted(set(larguras))
        for l in larguras:
            r = im if l == w else im.resize((l, round(h * l / w)), Image.LANCZOS)
            q = 50 if l >= 1100 else 58 if l >= 960 else 64
            if id_ == 'topo-time':
                q -= 12  # foto de topo: orçamento de 150 KB no mobile
            r.save(os.path.join(out, f'{id_}-{l}.webp'), 'WEBP', quality=q, method=6)
        manifesto[id_] = {'origem': origem, 'alt': alt, 'w': w, 'h': h, 'larguras': larguras}
    return manifesto


def ff(*args):
    subprocess.run([FF, '-loglevel', 'error', '-y', *args], check=True)


# Loops curtos e mudos cortados à parte com AVFoundation (macOS), sem ffmpeg:
# loop-corrida = "WhatsApp Video 2026-12-10 at 08.48.55.mp4" (0 s a 4,5 s);
# loop-familia = Instagram "batalha_no_rancho_1650048697_…mp4" (2 s a 7 s).
# H.264 sem áudio, ~650 kbps (corrida, 432x768) e ~500 kbps (família, 480x600), dentro do orçamento de 10 MB de vídeo. Poster redimensionado para 480 px.
VIDEOS_EXTRA = {
    'loop-corrida': {'arquivo': 'media/loop-corrida.mp4', 'poster': 'media/loop-corrida.jpg', 'titulo': 'Time correndo pela mata', 'w': 432, 'h': 768},
    'loop-familia': {'arquivo': 'media/loop-familia.mp4', 'poster': 'media/loop-familia.jpg', 'titulo': 'Criança equipada no campo', 'w': 480, 'h': 600},
}


def videos():
    out = os.path.join(RAIZ, 'public', 'media')
    if os.environ.get('SKIP_VIDEOS'):
        return {**VIDEOS_EXTRA,
            'pov-jogo': {'arquivo': 'media/pov-jogo.mp4', 'poster': 'media/pov-jogo.jpg', 'titulo': 'Veja de dentro do jogo', 'w': 848, 'h': 478},
            'loop-campo': {'arquivo': 'media/loop-campo.mp4', 'poster': 'media/loop-campo.jpg', 'titulo': 'O campo no meio da mata', 'w': 848, 'h': 478},
        }
    os.makedirs(out, exist_ok=True)
    pasta = PASTAS['I']
    longo = os.path.join(pasta, 'WhatsApp Video 2026-12-10 at 08.49.40.mp4')
    # POV completo, 480p, leve
    ff('-i', longo, '-vf', 'scale=-2:478', '-c:v', 'libx264', '-crf', '34', '-preset', 'slow', '-maxrate', '480k', '-bufsize', '960k',
       '-c:a', 'aac', '-b:a', '40k', '-movflags', '+faststart', os.path.join(out, 'pov-jogo.mp4'))
    ff('-ss', '3', '-i', longo, '-frames:v', '1', '-vf', 'scale=-2:478', '-q:v', '4', os.path.join(out, 'pov-jogo.jpg'))
    # trecho curto mudo para o topo da landing
    ff('-ss', '20', '-t', '10', '-i', longo, '-an', '-vf', 'scale=-2:478', '-c:v', 'libx264', '-crf', '35', '-preset', 'slow',
       '-movflags', '+faststart', os.path.join(out, 'loop-campo.mp4'))
    ff('-ss', '22', '-i', longo, '-frames:v', '1', '-vf', 'scale=-2:478', '-q:v', '4', os.path.join(out, 'loop-campo.jpg'))
    return {
        **VIDEOS_EXTRA,
        'pov-jogo': {'arquivo': 'media/pov-jogo.mp4', 'poster': 'media/pov-jogo.jpg', 'titulo': 'Veja de dentro do jogo', 'w': 848, 'h': 478},
        'loop-campo': {'arquivo': 'media/loop-campo.mp4', 'poster': 'media/loop-campo.jpg', 'titulo': 'O campo no meio da mata', 'w': 848, 'h': 478},
    }


if __name__ == '__main__':
    f = fotos()
    v = videos()
    js = '// Gerado por scripts/otimizar-midia.py. Não edite à mão.\n'
    js += f'export const fotos = {json.dumps(f, ensure_ascii=False, indent=2)}\n\n'
    js += f'export const videos = {json.dumps(v, ensure_ascii=False, indent=2)}\n'
    open(os.path.join(RAIZ, 'src', 'data', 'fotos.js'), 'w').write(js)
    print(len(f), 'fotos,', len(v), 'vídeos')
