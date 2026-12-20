import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { mount } from '@vue/test-utils'
import IncludedList from '../src/components/base/IncludedList.vue'

function arquivos(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? arquivos(p) : [p]
  })
}
const todos = arquivos('src').filter((p) => /\.(vue|js|md)$/.test(p))
const AMBIGUO = />\s*Sem cobrança\s*<|Sem estacionamento/

describe('Ajuste 5: estacionamento e entrada', () => {
  it('CF-01 tabela de incluso diz que não cobramos estacionamento nem entrada', () => {
    const t = mount(IncludedList).text()
    expect(t).toContain('Não cobramos estacionamento nem entrada')
  })
  it('CF-02 card e home usam o mesmo texto claro', () => {
    for (const p of ['src/components/base/BatalhaCard.vue', 'src/views/HomeView.vue']) {
      expect(readFileSync(p, 'utf8'), p).toContain('Não cobramos estacionamento nem entrada')
    }
  })
  it('CI-01 nenhum texto permite entender que não há estacionamento', () => {
    const achados = todos.filter((p) => AMBIGUO.test(readFileSync(p, 'utf8')))
    expect(achados).toEqual([])
  })
})
