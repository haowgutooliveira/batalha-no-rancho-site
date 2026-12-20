import { mount } from '@vue/test-utils'
import BaseField from '../src/components/base/BaseField.vue'
import BaseCheckbox from '../src/components/base/BaseCheckbox.vue'

describe('BaseField: formatar', () => {
  it('CF-18 aplica a função `formatar` ao que o usuário digita, no campo e no v-model', async () => {
    const w = mount(BaseField, { props: { id: 'tel', label: 'Tel', modelValue: '', formatar: (v) => v.replace(/\D/g, ''), 'onUpdate:modelValue': (v) => w.setProps({ modelValue: v }) } })
    await w.find('input').setValue('a1b2')
    expect(w.find('input').element.value).toBe('12')
    expect(w.props('modelValue')).toBe('12')
  })
})

describe('BaseField', () => {
  it('CF-05 liga o rótulo ao input e propaga o v-model', async () => {
    const w = mount(BaseField, { props: { id: 'nome', label: 'Seu nome', modelValue: '', 'onUpdate:modelValue': (v) => w.setProps({ modelValue: v }) } })
    expect(w.find('label').attributes('for')).toBe('nome')
    await w.find('input').setValue('Maria')
    expect(w.props('modelValue')).toBe('Maria')
  })
  it('CI-04 com erro marca aria-invalid, descreve o campo e mostra a mensagem', () => {
    const w = mount(BaseField, { props: { id: 'zap', label: 'WhatsApp', modelValue: '1', erro: 'Informe o DDD.' } })
    const input = w.find('input')
    expect(input.attributes('aria-invalid')).toBe('true')
    const alvo = w.find(`#${input.attributes('aria-describedby')}`)
    expect(alvo.text()).toBe('Informe o DDD.')
  })
  it('CF-05 sem erro não marca aria-invalid nem mostra mensagem', () => {
    const w = mount(BaseField, { props: { id: 'nome', label: 'Seu nome', modelValue: 'Ana' } })
    expect(w.find('input').attributes('aria-invalid')).toBeUndefined()
    expect(w.find('[data-erro]').exists()).toBe(false)
  })
  it('CF-05 repassa type, autocomplete e inputmode ao input', () => {
    const w = mount(BaseField, { props: { id: 'zap', label: 'WhatsApp', modelValue: '', type: 'tel', autocomplete: 'tel', inputmode: 'tel' } })
    expect(w.find('input').attributes()).toMatchObject({ type: 'tel', autocomplete: 'tel', inputmode: 'tel' })
  })
})

describe('BaseCheckbox', () => {
  it('CF-05 mostra o texto do rótulo (slot) e propaga o v-model', async () => {
    const w = mount(BaseCheckbox, { props: { id: 'aceite', modelValue: false, 'onUpdate:modelValue': (v) => w.setProps({ modelValue: v }) }, slots: { default: 'Aceito o uso dos meus dados' } })
    expect(w.find('label').text()).toContain('Aceito o uso dos meus dados')
    await w.find('input[type="checkbox"]').setValue(true)
    expect(w.props('modelValue')).toBe(true)
  })
  it('CI-04 com erro marca aria-invalid e mostra a mensagem', () => {
    const w = mount(BaseCheckbox, { props: { id: 'aceite', modelValue: false, erro: 'Precisamos do seu aceite.' }, slots: { default: 'Aceito' } })
    expect(w.find('input').attributes('aria-invalid')).toBe('true')
    expect(w.text()).toContain('Precisamos do seu aceite.')
  })
  it('CF-25 com obrigatorio, o rótulo ganha asterisco aria-hidden e o input aria-required', () => {
    const w = mount(BaseField, { props: { id: 'nome', label: 'Seu nome', modelValue: '', obrigatorio: true } })
    expect(w.find('label .obrigatorio').text()).toBe('*')
    expect(w.find('label .obrigatorio').attributes('aria-hidden')).toBe('true')
    expect(w.find('input').attributes('aria-required')).toBe('true')
  })
  it('CF-25 sem obrigatorio, não há asterisco nem aria-required', () => {
    const w = mount(BaseField, { props: { id: 'nome', label: 'Seu nome', modelValue: '' } })
    expect(w.find('.obrigatorio').exists()).toBe(false)
    expect(w.find('input').attributes('aria-required')).toBeUndefined()
  })
})
