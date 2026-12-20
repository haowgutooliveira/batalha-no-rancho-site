import { mount } from '@vue/test-utils'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import BaseCalendario from '../src/components/base/BaseCalendario.vue'

const montar = (props = {}) =>
  mount(BaseCalendario, { props: { modelValue: '', min: '2026-12-11', max: '2027-12-10', ...props }, attachTo: document.body })
const dia = (w, iso) => w.find(`[data-iso="${iso}"]`)

afterEach(() => {
  document.body.innerHTML = ''
})

describe('BaseCalendario', () => {
  it('CF-09 mostra mês e ano e os dias da semana em português', () => {
    const w = montar()
    expect(w.find('[data-testid="mes-titulo"]').text()).toBe('dezembro de 2026')
    expect(w.findAll('[role="columnheader"]').map((c) => c.text())).toEqual(['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'])
  })
  it('CF-09 todos os 12 meses têm nome em português', async () => {
    const w = montar({ min: '2026-01-01', max: '2026-12-31', modelValue: '2026-01-15' })
    const nomes = []
    for (let i = 0; i < 12; i++) {
      nomes.push(w.find('[data-testid="mes-titulo"]').text())
      await w.find('[data-testid="mes-seguinte"]').trigger('click')
    }
    expect(nomes).toEqual(['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'].map((m) => `${m} de 2026`))
  })
  it('CF-10 clicar num dia disponível emite update:modelValue com a data ISO', async () => {
    const w = montar()
    await dia(w, '2026-12-12').trigger('click')
    expect(w.emitted('update:modelValue')[0]).toEqual(['2026-12-12'])
  })
  it('CF-11 abre no mês da data selecionada e marca o dia com aria-pressed', () => {
    const w = montar({ modelValue: '2027-01-12' })
    expect(w.find('[data-testid="mes-titulo"]').text()).toBe('janeiro de 2027')
    expect(dia(w, '2027-01-12').attributes('aria-pressed')).toBe('true')
  })
  it('CI-07 dias fora de min/max e os marcados em `desabilitar` ficam desabilitados e não emitem', async () => {
    const w = montar({ desabilitar: (iso) => iso === '2026-12-25' })
    for (const iso of ['2026-12-10', '2026-12-25']) {
      expect(dia(w, iso).attributes('disabled')).toBeDefined()
      await dia(w, iso).trigger('click')
    }
    expect(w.emitted('update:modelValue')).toBeUndefined()
  })
  it('CI-08 setas de mês ficam desabilitadas nos limites da janela', async () => {
    const w = montar({ max: '2027-01-20' })
    expect(w.find('[data-testid="mes-anterior"]').attributes('disabled')).toBeDefined()
    expect(w.find('[data-testid="mes-seguinte"]').attributes('disabled')).toBeUndefined()
    await w.find('[data-testid="mes-seguinte"]').trigger('click')
    expect(w.find('[data-testid="mes-seguinte"]').attributes('disabled')).toBeDefined()
    expect(w.find('[data-testid="mes-anterior"]').attributes('disabled')).toBeUndefined()
  })
  it('CF-13 cada dia tem rótulo acessível em português e as setas do teclado movem o foco', async () => {
    const w = montar()
    expect(dia(w, '2026-12-12').attributes('aria-label')).toBe('12 de dezembro de 2026')
    dia(w, '2026-12-12').element.focus()
    await dia(w, '2026-12-12').trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement.getAttribute('data-iso')).toBe('2026-12-13')
    await dia(w, '2026-12-13').trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement.getAttribute('data-iso')).toBe('2026-12-20')
  })
})

describe('varredura: nada de campo de data nativo nem "yyyy"', () => {
  const arquivos = (dir) =>
    readdirSync(dir).flatMap((n) => {
      const p = join(dir, n)
      return statSync(p).isDirectory() ? arquivos(p) : /\.(vue|js|md|html)$/.test(p) ? [p] : []
    })
  it('CI-09 o src/ não usa type="date" e não cita "yyyy"', () => {
    for (const f of arquivos('src')) {
      const t = readFileSync(f, 'utf8')
      expect(t, f).not.toMatch(/type=["']date["']/)
      expect(t, f).not.toMatch(/yyyy/i)
    }
  })
})
