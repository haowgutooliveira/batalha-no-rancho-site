import { mount } from '@vue/test-utils'
import { vi, afterEach } from 'vitest'
import BasePhoto from '../src/components/base/BasePhoto.vue'
import BaseVideo from '../src/components/base/BaseVideo.vue'
import { fotos, videos } from '../src/data/fotos.js'

const id = Object.keys(fotos)[0]
const vid = Object.keys(videos)[0]
const movimento = (reduzir) =>
  vi.stubGlobal('matchMedia', (q) => ({ matches: reduzir && q.includes('reduce'), addEventListener() {}, removeEventListener() {} }))
afterEach(() => vi.unstubAllGlobals())

describe('BasePhoto', () => {
  it('CF-02 renderiza picture com srcset por largura, alt, width e height', () => {
    const w = mount(BasePhoto, { props: { id } })
    const img = w.find('img')
    expect(img.attributes('alt')).toBe(fotos[id].alt)
    expect(img.attributes('width')).toBe(String(fotos[id].w))
    expect(img.attributes('height')).toBe(String(fotos[id].h))
    expect(w.find('source').attributes('type')).toBe('image/webp')
    expect(w.find('source').attributes('srcset')).toMatch(new RegExp(`${id}-${fotos[id].larguras[0]}\\.webp ${fotos[id].larguras[0]}w`))
  })
  it('CF-02 carrega lazy por padrão e eager com prioridade quando é a imagem do topo', () => {
    expect(mount(BasePhoto, { props: { id } }).find('img').attributes('loading')).toBe('lazy')
    const topo = mount(BasePhoto, { props: { id, eager: true } }).find('img')
    expect(topo.attributes('loading')).toBe('eager')
    expect(topo.attributes('fetchpriority')).toBe('high')
  })
  it('CF-02 permite alt decorativo vazio quando a foto só ilustra o texto ao lado', () => {
    expect(mount(BasePhoto, { props: { id, decorativa: true } }).find('img').attributes('alt')).toBe('')
  })
  it('CI-02 id inexistente não renderiza imagem quebrada, só um bloco vazio', () => {
    const w = mount(BasePhoto, { props: { id: 'nao-existe' } })
    expect(w.find('img').exists()).toBe(false)
    expect(w.classes()).toContain('foto--vazia')
  })
})

describe('BaseVideo', () => {
  it('CF-03 player: poster, preload none, controles, sem autoplay e sem loop', () => {
    movimento(false)
    const v = mount(BaseVideo, { props: { id: vid } }).find('video')
    expect(v.attributes('poster')).toContain(videos[vid].poster)
    expect(v.attributes('preload')).toBe('none')
    expect(v.attributes('controls')).toBeDefined()
    expect(v.attributes('autoplay')).toBeUndefined()
    expect(v.attributes('loop')).toBeUndefined()
    expect(v.find('source').attributes('src')).toContain(videos[vid].arquivo)
  })
  it('CF-03 player mostra a legenda com o título do vídeo', () => {
    movimento(false)
    expect(mount(BaseVideo, { props: { id: vid } }).text()).toContain(videos[vid].titulo)
  })
  it('CF-03 loop: mudo, em loop, sem controles, escondido de leitor de tela', async () => {
    movimento(false)
    const w = mount(BaseVideo, { props: { id: vid, modo: 'loop' } })
    await w.vm.$nextTick()
    const v = w.find('video')
    expect(v.element.muted).toBe(true)
    expect(v.attributes('loop')).toBeDefined()
    expect(v.attributes('autoplay')).toBeDefined()
    expect(v.attributes('controls')).toBeUndefined()
    expect(w.attributes('aria-hidden')).toBe('true')
  })
  it('CI-03 movimento reduzido: loop não toca, mostra só o poster', async () => {
    movimento(true)
    const w = mount(BaseVideo, { props: { id: vid, modo: 'loop' } })
    await w.vm.$nextTick()
    expect(w.find('video').exists()).toBe(false)
    expect(w.find('img').attributes('src')).toContain(videos[vid].poster)
  })
  it('CI-02 id inexistente não renderiza nada quebrado', () => {
    movimento(false)
    expect(mount(BaseVideo, { props: { id: 'nao-existe' } }).find('video').exists()).toBe(false)
  })
})
