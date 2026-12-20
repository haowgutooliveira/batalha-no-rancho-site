import { readFileSync } from 'node:fs'
import { inflateSync } from 'node:zlib'

// decodificador mínimo de PNG (8 bits, RGB, sem entrelaçamento), só para ler os pixels do og.png
function lerPng(caminho) {
  const buf = readFileSync(caminho)
  let pos = 8
  let largura = 0
  let altura = 0
  const dados = []
  while (pos < buf.length) {
    const tam = buf.readUInt32BE(pos)
    const tipo = buf.toString('ascii', pos + 4, pos + 8)
    const corpo = buf.subarray(pos + 8, pos + 8 + tam)
    if (tipo === 'IHDR') {
      largura = corpo.readUInt32BE(0)
      altura = corpo.readUInt32BE(4)
      if (corpo[8] !== 8 || corpo[9] !== 2 || corpo[12] !== 0) throw new Error('og.png precisa ser RGB de 8 bits, sem entrelaçamento')
    }
    if (tipo === 'IDAT') dados.push(corpo)
    pos += 12 + tam
  }
  const bruto = inflateSync(Buffer.concat(dados))
  const bpp = 3
  const linha = largura * bpp
  const pix = Buffer.alloc(altura * linha)
  for (let y = 0; y < altura; y++) {
    const filtro = bruto[y * (linha + 1)]
    const ini = y * (linha + 1) + 1
    for (let i = 0; i < linha; i++) {
      const x = bruto[ini + i]
      const a = i >= bpp ? pix[y * linha + i - bpp] : 0
      const b = y > 0 ? pix[(y - 1) * linha + i] : 0
      const c = i >= bpp && y > 0 ? pix[(y - 1) * linha + i - bpp] : 0
      let v = x
      if (filtro === 1) v = x + a
      else if (filtro === 2) v = x + b
      else if (filtro === 3) v = x + Math.floor((a + b) / 2)
      else if (filtro === 4) {
        const p = a + b - c
        const pa = Math.abs(p - a)
        const pb = Math.abs(p - b)
        const pc = Math.abs(p - c)
        v = x + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)
      }
      pix[y * linha + i] = v & 255
    }
  }
  return { largura, altura, pix }
}

describe('preview de compartilhamento (og.png)', () => {
  it('CF-01 a imagem do preview não traz a linha de preço em laranja', () => {
    const { largura, altura, pix } = lerPng('public/og.png')
    expect([largura, altura]).toEqual([1200, 630])
    let laranja = 0
    for (let y = 430; y < altura; y++) {
      for (let x = 580; x < largura; x++) {
        const o = (y * largura + x) * 3
        const [r, g, b] = [pix[o], pix[o + 1], pix[o + 2]]
        if (r > 150 && r - b > 60 && r > g) laranja++
      }
    }
    expect(laranja).toBe(0)
  })

  it('CF-02 a imagem segue com a logo e o nome (texto claro à direita do ícone)', () => {
    const { largura, pix } = lerPng('public/og.png')
    let claros = 0
    for (let y = 130; y < 330; y++) {
      for (let x = 600; x < largura; x++) {
        const o = (y * largura + x) * 3
        if (pix[o] > 220 && pix[o + 1] > 220 && pix[o + 2] > 220) claros++
      }
    }
    expect(claros).toBeGreaterThan(5000)
  })
})
