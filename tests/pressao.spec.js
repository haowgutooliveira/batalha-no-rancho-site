import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { mount } from '@vue/test-utils'
import IncludedList from '../src/components/base/IncludedList.vue'
import { negocio } from '../src/data/negocio.js'

function arquivos(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? arquivos(p) : [p]
  })
}
const todos = [...arquivos('src'), ...arquivos('public/img/blog')].filter((p) => /\.(vue|js|md|svg)$/.test(p))
const ANTIGO = /press[ãa]o[^.<]{0,40}ajustad[ao]|marcador[^.<]{0,30}ajustad[ao] para|para os menores[^.<]{0,30}press/i

describe('Ajuste 4: pressão igual para todos', () => {
  it('CI-01 nenhum texto diz que a pressão é ajustada para menores', () => {
    const achados = todos.filter((p) => ANTIGO.test(readFileSync(p, 'utf8')))
    expect(achados).toEqual([])
  })
  it('CF-01 segurança diz que a pressão é mais baixa que a normal para todos', () => {
    const t = mount(IncludedList).text()
    expect(t).toContain('Máscara, pescoceira, colete e macacão protegem você do início ao fim.')
    expect(t).toMatch(/mesma pressão[^.]*mais baixa que a normal/i)
  })
  it('CF-01 dado do marcador não cita ajuste para menores', () => {
    const m = negocio.beneficios.find((i) => i.item === 'marcador')
    expect(m.texto).toMatch(/mais baixa que a normal/i)
  })
})
