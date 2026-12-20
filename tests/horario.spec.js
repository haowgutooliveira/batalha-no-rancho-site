import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { schemaNegocio } from '../src/composables/useSeo.js'

const raiz = join(import.meta.dirname, '..', 'src')

function arquivos(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? arquivos(p) : [p]
  })
}
const ler = (p) => readFileSync(p, 'utf-8')

describe('horário de funcionamento: dados estruturados', () => {
  it('CF-05 informa sexta, sábado e domingo, das 10:00 às 16:00', () => {
    const [spec] = schemaNegocio().openingHoursSpecification
    expect(spec.dayOfWeek).toEqual(['Friday', 'Saturday', 'Sunday'])
    expect(spec.opens).toBe('10:00')
    expect(spec.closes).toBe('16:00')
  })
})

describe('horário de funcionamento: varredura do código-fonte', () => {
  const codigo = arquivos(raiz).filter((p) => /\.(vue|js)$/.test(p))

  it('CI-04 nenhum texto do site traz o horário antigo do Batalha', () => {
    for (const p of codigo) {
      const t = ler(p)
      expect(t, p).not.toMatch(/9h às 17h/)
      expect(t, p).not.toMatch(/[sS]ábados, domingos e feriados/)
      expect(t, p).not.toMatch(/'09:00'|'17:00'/)
    }
  })
  it('CI-05 o horário do Batalha não restringe as férias às escolares', () => {
    for (const p of arquivos(raiz).filter((x) => /\.(vue|js|md)$/.test(x))) {
      expect(ler(p), p).not.toMatch(/feriados e férias escolares|férias escolares, (das )?10/i)
    }
  })
})

describe('horário de funcionamento: artigos do blog', () => {
  const blog = join(raiz, 'content', 'blog')
  const md = arquivos(blog).filter((p) => p.endsWith('.md'))
  const todos = md.map((p) => [p, ler(p)])

  it('CF-08 nenhum artigo cita o horário antigo do Batalha', () => {
    for (const [p, t] of todos) {
      expect(t, p).not.toMatch(/[sS]ábados, domingos e feriados/)
      expect(t, p).not.toMatch(/das 9 h às 17 h/)
      expect(t, p).not.toMatch(/Como o campo abre das 9h às 17h/)
    }
  })
  it('CF-08 os artigos que citavam o horário trazem o texto novo', () => {
    const com = todos.filter(([, t]) => /sexta a domingo, feriados e férias/.test(t))
    expect(com.length).toBeGreaterThanOrEqual(5)
    for (const [p, t] of com) expect(t, p).toMatch(/10h às 16h|10 h às 16 h/)
  })
  it('CI-06 o horário do Horto Florestal não é alterado', () => {
    const horto = ler(join(blog, 'o-que-fazer-no-horto-florestal-campos-do-jordao.md'))
    expect(horto).toContain('O parque costuma funcionar das 9h às 17h ou 18h')
  })
})
