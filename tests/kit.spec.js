import { mount, flushPromises } from '@vue/test-utils'
import { beforeEach } from 'vitest'
import BaseButton from '../src/components/base/BaseButton.vue'
import ReserveButton from '../src/components/base/ReserveButton.vue'
import BaseDetails from '../src/components/base/BaseDetails.vue'
import IncludedList from '../src/components/base/IncludedList.vue'
import ProofBar from '../src/components/base/ProofBar.vue'
import BaseAlert from '../src/components/base/BaseAlert.vue'
import SkipLink from '../src/components/base/SkipLink.vue'
import ConsentBanner from '../src/components/base/ConsentBanner.vue'
import VideoFacade from '../src/components/base/VideoFacade.vue'
import BatalhaCard from '../src/components/base/BatalhaCard.vue'
import StickyReserveBar from '../src/components/base/StickyReserveBar.vue'
import BasePolaroid from '../src/components/base/BasePolaroid.vue'
import MarqueeBand from '../src/components/base/MarqueeBand.vue'
import BaseEtapas from '../src/components/base/BaseEtapas.vue'
import BaseNumero from '../src/components/base/BaseNumero.vue'
import BaseDepoimento from '../src/components/base/BaseDepoimento.vue'
import { useReserva } from '../src/composables/useReserva.js'

beforeEach(() => {
  window.dataLayer = []
  localStorage.clear()
  useReserva().fechar()
})

describe('BaseButton', () => {
  it('CF-07 vira link <a> quando tem href e botão <button type=button> quando não tem', () => {
    expect(mount(BaseButton, { props: { href: '/x' }, slots: { default: 'Ir' } }).element.tagName).toBe('A')
    const b = mount(BaseButton, { slots: { default: 'Ok' } })
    expect(b.element.tagName).toBe('BUTTON')
    expect(b.attributes('type')).toBe('button')
  })
  it('CF-07 aplica a variante e emite click', async () => {
    const w = mount(BaseButton, { props: { variant: 'secundario' }, slots: { default: 'Ok' } })
    expect(w.classes()).toContain('btn--secundario')
    await w.trigger('click')
    expect(w.emitted('click')).toBeTruthy()
  })
  it('CF-07 desabilitado usa o atributo disabled', () => {
    expect(mount(BaseButton, { props: { disabled: true }, slots: { default: 'Ok' } }).attributes('disabled')).toBeDefined()
  })
})

describe('ReserveButton', () => {
  it('CF-07 usa sempre o texto padrão "Reservar pelo WhatsApp"', () => {
    expect(mount(ReserveButton, { props: { local: 'topo' } }).text()).toBe('Reservar pelo WhatsApp')
  })
  it('CF-07 aceita rótulo específico (variação da landing)', () => {
    expect(mount(ReserveButton, { props: { local: 'topo', label: 'Reservar o duelo de casais' } }).text()).toContain('duelo de casais')
  })
  it('CF-07 o clique registra reserva_iniciada e abre o seletor', async () => {
    const w = mount(ReserveButton, { props: { local: 'fixo' } })
    await w.trigger('click')
    expect(window.dataLayer).toContainEqual(expect.objectContaining({ event: 'reserva_iniciada', local_do_botao: 'fixo' }))
    expect(useReserva().aberto.value).toBe(true)
  })
})

describe('BaseDetails', () => {
  it('CF-08 usa <details>/<summary> nativo', () => {
    const w = mount(BaseDetails, { props: { titulo: 'Qual o valor?' }, slots: { default: 'Resposta' } })
    expect(w.find('details summary').text()).toBe('Qual o valor?')
    expect(w.text()).toContain('Resposta')
  })
})

describe('IncludedList', () => {
  it('CF-02 mostra cada item incluso com seu benefício e a segurança, sem nenhum valor', () => {
    const t = mount(IncludedList).text()
    for (const i of ['bolinhas', 'máscara', 'colete', 'marcador', 'macacão']) expect(t).toContain(i)
    expect(t).toContain('pescoceira: Protetor de pescoço para não machucar.')
    expect(t).toMatch(/proteg/i)
    expect(t).not.toContain('R$')
  })
  it('CF-02 segurança cita a pescoceira junto de máscara, colete e macacão e a pressão igual para todos', () => {
    const t = mount(IncludedList).text()
    expect(t).toContain('Máscara, pescoceira, colete e macacão protegem você do início ao fim.')
    expect(t).toContain('Todos jogam com a mesma pressão do marcador, mais baixa que a normal.')
  })
  it('CF-02 recarga aparece como cobrada à parte, sem valor', () => {
    const t = mount(IncludedList).text()
    expect(t).toMatch(/recarga/i)
    expect(t).toMatch(/cobrada à parte/i)
    expect(t).toContain('recarga de 50 tiros')
    expect(t).not.toMatch(/recarga de (100|\d+ bolinhas)/i)
    expect(t).not.toContain('R$')
  })
  it('CI-01 não diz que o tempo fica livre ou aberto', () => {
    const t = mount(IncludedList).text()
    expect(t).not.toMatch(/livre|tempo aberto|sem outro jogo/i)
    expect(t).toMatch(/30 minutos/)
  })
  it('CF-02 usa <th> para os cabeçalhos', () => {
    expect(mount(IncludedList).findAll('th').length).toBeGreaterThan(0)
  })
})

describe('ProofBar', () => {
  it('CF-08 lista os itens recebidos', () => {
    const w = mount(ProofBar, { props: { itens: ['A', 'B', 'C'] } })
    expect(w.findAll('li').map((l) => l.text())).toEqual(['A', 'B', 'C'])
  })
})

describe('BaseAlert', () => {
  it('CF-08 informação usa role=status e erro usa role=alert', () => {
    expect(mount(BaseAlert, { slots: { default: 'ok' } }).attributes('role')).toBe('status')
    expect(mount(BaseAlert, { props: { tipo: 'erro' }, slots: { default: 'x' } }).attributes('role')).toBe('alert')
  })
})

describe('SkipLink', () => {
  it('CF-08 aponta para o conteúdo principal', () => {
    const w = mount(SkipLink)
    expect(w.attributes('href')).toBe('#conteudo')
    expect(w.text()).toBe('Pular para o conteúdo')
  })
})

describe('ConsentBanner', () => {
  const montar = async () => {
    const w = mount(ConsentBanner, { global: { stubs: { RouterLink: true } } })
    await flushPromises()
    return w
  }
  it('CF-08 mostra Aceitar e Recusar com o mesmo destaque', async () => {
    const w = await montar()
    const bs = w.findAll('button')
    const a = bs.find((b) => /aceitar/i.test(b.text()))
    const r = bs.find((b) => /recusar/i.test(b.text()))
    expect(a.classes()).toEqual(r.classes())
  })
  it('CI-07 recusar grava a escolha, esconde o banner e emite o valor', async () => {
    const w = await montar()
    await w.findAll('button').find((b) => /recusar/i.test(b.text())).trigger('click')
    expect(localStorage.getItem('bnr_consent')).toBe('recusado')
    expect(w.emitted('escolha')[0]).toEqual(['recusado'])
    expect(w.find('[role="dialog"]').exists()).toBe(false)
  })
  it('CF-08 não aparece se já houve escolha', async () => {
    localStorage.setItem('bnr_consent', 'aceito')
    expect((await montar()).find('[role="dialog"]').exists()).toBe(false)
  })
})

describe('VideoFacade', () => {
  it('CF-08 mostra botão de play e só cria o iframe depois do clique', async () => {
    const w = mount(VideoFacade, { props: { youtubeId: 'abc123', titulo: 'Como é por dentro' } })
    expect(w.find('iframe').exists()).toBe(false)
    expect(w.find('button').attributes('aria-label')).toContain('Como é por dentro')
    await w.find('button').trigger('click')
    const f = w.find('iframe')
    expect(f.attributes('src')).toContain('youtube-nocookie.com/embed/abc123')
    expect(f.attributes('title')).toBe('Como é por dentro')
  })
})

describe('BatalhaCard', () => {
  it('CF-08 usa a fonte única de dados', () => {
    const t = mount(BatalhaCard).text()
    expect(t).not.toContain('R$')
    expect(t).toMatch(/tudo incluso/i)
    expect(t).toContain('10h às 16h')
    expect(t).toMatch(/sexta a domingo, feriados e férias/i)
    expect(t).toContain('8 anos')
    expect(t).toMatch(/Reservar pelo WhatsApp/)
  })
  it('CF-16 sem foto o cartão fica compacto, sem imagem', () => {
    const w = mount(BatalhaCard)
    expect(w.find('img').exists()).toBe(false)
    expect(w.find('.bcard--foto').exists()).toBe(false)
  })
  it('CF-16 com foto mostra a imagem ao lado do texto, decorativa para leitores de tela', () => {
    const w = mount(BatalhaCard, { props: { foto: 'pais-filhos' } })
    expect(w.find('.bcard--foto').exists()).toBe(true)
    const img = w.find('img[data-foto="pais-filhos"]')
    expect(img.exists()).toBe(true)
    expect(img.attributes('alt')).toBe('')
    expect(w.text()).toMatch(/Reservar pelo WhatsApp/)
  })
})

describe('StickyReserveBar', () => {
  it('CF-08 contém o botão de reserva e some quando oculto', () => {
    expect(mount(StickyReserveBar).text()).toContain('Reservar pelo WhatsApp')
    expect(mount(StickyReserveBar, { props: { oculto: true } }).find('.sticky-bar').exists()).toBe(false)
  })
})

describe('BasePolaroid', () => {
  it('CF-09 mostra a foto do manifesto com a legenda manuscrita', () => {
    const w = mount(BasePolaroid, { props: { id: 'pais-filhos', legenda: 'Pais x Filhos' } })
    expect(w.find('figure.polaroid').exists()).toBe(true)
    expect(w.find('figcaption').text()).toBe('Pais x Filhos')
    expect(w.find('img').attributes('alt')).toMatch(/Criança/)
  })
  it('CF-09 decorativa deixa o alt vazio e sem legenda não cria figcaption', () => {
    const w = mount(BasePolaroid, { props: { id: 'selfie-time', decorativa: true } })
    expect(w.find('img').attributes('alt')).toBe('')
    expect(w.find('figcaption').exists()).toBe(false)
  })
  it('CF-09 marca a foto com o id para o CSS manter a cabeça enquadrada nas fotos verticais', () => {
    const w = mount(BasePolaroid, { props: { id: 'jogo-familia', decorativa: true } })
    expect(w.find('img').attributes('data-foto')).toBe('jogo-familia')
  })
  it('CI-09 foto inexistente no manifesto não quebra: mostra o espaço vazio', () => {
    const w = mount(BasePolaroid, { props: { id: 'nao-existe' } })
    expect(w.find('img').exists()).toBe(false)
    expect(w.find('.foto--vazia').exists()).toBe(true)
  })
})

describe('MarqueeBand', () => {
  it('CF-09 repete a lista duas vezes para a rolagem contínua e fica oculta para leitor de tela', () => {
    const w = mount(MarqueeBand, { props: { itens: ['A', 'B', 'C'] } })
    expect(w.attributes('aria-hidden')).toBe('true')
    expect(w.findAll('ul').length).toBe(2)
    expect(w.findAll('li').length).toBe(6)
  })
})

describe('BaseButton seta', () => {
  it('CF-09 a seta é só visual (classe CSS) e não entra no texto do botão', () => {
    const w = mount(BaseButton, { props: { seta: true }, slots: { default: 'Ir' } })
    expect(w.classes()).toContain('btn--seta')
    expect(w.text()).toBe('Ir')
  })
})

describe('BaseEtapas', () => {
  const etapas = [
    { titulo: 'Pedido enviado', texto: 'Feito.', estado: 'feito' },
    { titulo: 'Resposta no WhatsApp', texto: 'Agora.', estado: 'atual' },
    { titulo: 'Horário confirmado', texto: 'Depois.', estado: 'pendente' },
  ]
  it('KIT-01 renderiza uma lista ordenada com uma etapa por item, título e texto', () => {
    const w = mount(BaseEtapas, { props: { etapas } })
    expect(w.element.tagName).toBe('OL')
    expect(w.findAll('li').length).toBe(3)
    expect(w.findAll('li')[0].text()).toContain('Pedido enviado')
    expect(w.findAll('li')[0].text()).toContain('Feito.')
  })
  it('KIT-01 só a etapa atual tem aria-current="step" e classe de estado', () => {
    const w = mount(BaseEtapas, { props: { etapas } })
    const li = w.findAll('li')
    expect(li.map((l) => l.attributes('aria-current'))).toEqual([undefined, 'step', undefined])
    expect(li[0].classes()).toContain('etapas__item--feito')
    expect(li[2].classes()).toContain('etapas__item--pendente')
  })
  it('KIT-01 etapa feita é anunciada como concluída para leitor de tela', () => {
    const w = mount(BaseEtapas, { props: { etapas } })
    expect(w.findAll('li')[0].find('.sr-only').text()).toMatch(/concluída/i)
  })
  it('KIT-01 estado inválido vira pendente', () => {
    const w = mount(BaseEtapas, { props: { etapas: [{ titulo: 'X', estado: 'qualquer' }] } })
    expect(w.find('li').classes()).toContain('etapas__item--pendente')
    expect(w.find('li').attributes('aria-current')).toBeUndefined()
  })
  it('KIT-01 lista vazia não renderiza nada', () => {
    const w = mount(BaseEtapas, { props: { etapas: [] } })
    expect(w.find('ol').exists()).toBe(false)
  })
})

describe('BaseNumero', () => {
  it('KIT-02 mostra o número e a legenda na variante pedida', () => {
    const w = mount(BaseNumero, { props: { numero: '1999', legenda: 'no ecoturismo', variante: 'escuro' } })
    expect(w.find('.numero__valor').text()).toBe('1999')
    expect(w.find('.numero__legenda').text()).toBe('no ecoturismo')
    expect(w.classes()).toContain('numero--escuro')
  })
  it('KIT-02 variante amarelo (para fundo escuro)', () => {
    const w = mount(BaseNumero, { props: { numero: '1', legenda: 'x', variante: 'amarelo' } })
    expect(w.classes()).toContain('numero--amarelo')
  })
  it('KIT-02 variante inválida cai em areia', () => {
    const w = mount(BaseNumero, { props: { numero: '1', legenda: 'x', variante: 'roxo' } })
    expect(w.classes()).toContain('numero--areia')
  })
})

describe('BaseDepoimento', () => {
  const props = { texto: 'Experiência muito bacana.', autor: 'Rodrigo Fontenele', origem: 'Avaliação no Google' }
  it('KIT-03 mostra o texto em blockquote e autor e origem na legenda', () => {
    const w = mount(BaseDepoimento, { props })
    expect(w.element.tagName).toBe('FIGURE')
    expect(w.find('blockquote').text()).toBe('Experiência muito bacana.')
    expect(w.find('figcaption').text()).toContain('Rodrigo Fontenele')
    expect(w.find('figcaption').text()).toContain('Avaliação no Google')
  })
  it('KIT-03 estrelas com rótulo acessível e avatar com a inicial', () => {
    const w = mount(BaseDepoimento, { props })
    expect(w.find('[role="img"]').attributes('aria-label')).toBe('5 de 5 estrelas')
    expect(w.find('.depoimento__avatar').text()).toBe('R')
    expect(w.find('.depoimento__avatar').attributes('aria-hidden')).toBe('true')
  })
  it('KIT-03 variante destaque', () => {
    const w = mount(BaseDepoimento, { props: { ...props, destaque: true } })
    expect(w.classes()).toContain('depoimento--destaque')
  })
  it('KIT-03 nota fora de 1 a 5 vira 5', () => {
    for (const nota of [0, 9, 'x']) {
      const w = mount(BaseDepoimento, { props: { ...props, nota } })
      expect(w.find('[role="img"]').attributes('aria-label')).toBe('5 de 5 estrelas')
    }
    expect(mount(BaseDepoimento, { props: { ...props, nota: 4 } }).find('[role="img"]').attributes('aria-label')).toBe('4 de 5 estrelas')
  })
  it('KIT-03 sem texto ou sem autor não renderiza', () => {
    expect(mount(BaseDepoimento, { props: { ...props, texto: '' } }).find('figure').exists()).toBe(false)
    expect(mount(BaseDepoimento, { props: { ...props, autor: '  ' } }).find('figure').exists()).toBe(false)
  })
})
