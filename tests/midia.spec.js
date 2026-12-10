import { existsSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fotos, videos } from '../src/data/fotos.js'
import { capas } from '../src/data/capas.js'
import { posts } from '../src/content/index.js'

const PUBLIC = join(process.cwd(), 'public')
const PROIBIDAS = ['I-01', 'I-63', 'I-66', 'IG-53', 'IG-68']
const kb = (p) => statSync(join(PUBLIC, p)).size / 1024

describe('Manifesto de mídia', () => {
  it('CF-01 toda foto tem alt descritivo, dimensões e todos os tamanhos gerados em disco', () => {
    const ids = Object.keys(fotos)
    expect(ids.length).toBeGreaterThan(15)
    for (const id of ids) {
      const f = fotos[id]
      expect(f.alt.length, id).toBeGreaterThan(10)
      expect(f.w, id).toBeGreaterThan(0)
      expect(f.h, id).toBeGreaterThan(0)
      expect(f.larguras.length, id).toBeGreaterThan(0)
      for (const l of f.larguras) expect(existsSync(join(PUBLIC, `img/${id}-${l}.webp`)), `${id}-${l}`).toBe(true)
    }
  })
  it('CF-01 nenhuma foto proibida (rosto de menor sem máscara, arte com texto) entra no manifesto', () => {
    const origens = Object.values(fotos).map((f) => f.origem)
    for (const p of PROIBIDAS) expect(origens).not.toContain(p)
  })
  it('CI-04 orçamento de peso: topo ≤ 150 KB no mobile, qualquer foto ≤ 400 KB, vídeos ≤ 10 MB no total', () => {
    expect(kb(`img/topo-time-960.webp`)).toBeLessThanOrEqual(150)
    for (const [id, f] of Object.entries(fotos)) for (const l of f.larguras) expect(kb(`img/${id}-${l}.webp`), `${id}-${l}`).toBeLessThanOrEqual(400)
    let total = 0
    for (const v of Object.values(videos)) {
      expect(existsSync(join(PUBLIC, v.arquivo)), v.arquivo).toBe(true)
      expect(existsSync(join(PUBLIC, v.poster)), v.poster).toBe(true)
      expect(v.titulo.length).toBeGreaterThan(5)
      total += kb(v.arquivo)
    }
    expect(total).toBeLessThanOrEqual(10 * 1024)
  })
  it('CF-07 todo artigo do blog tem capa válida no manifesto', () => {
    for (const p of posts) expect(fotos[capas[p.slug]], p.slug).toBeTruthy()
  })
})
