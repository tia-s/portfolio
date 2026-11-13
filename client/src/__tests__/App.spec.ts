import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { flushPromises } from '@vue/test-utils'
import App from '../App.vue'
import router from '../router'

describe('App', () => {
  beforeEach(async () => {
    sessionStorage.setItem('intro-seen', '1')
    await router.push('/')
    await router.isReady()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    sessionStorage.removeItem('intro-seen')
  })

  it('switches to French at /fr and back to English at /', async () => {
    const wrapper = mount(App, { global: { plugins: [router] } })
    await flushPromises()

    expect(wrapper.text()).toContain('SELECTED WORK')
    await wrapper.find('.language-toggle').trigger('click')
    await new Promise(resolve => setTimeout(resolve, 240))
    await flushPromises()

    expect(router.currentRoute.value.path).toBe('/fr')
    expect(document.documentElement.lang).toBe('fr')
    expect(wrapper.text()).toContain('PROJETS CHOISIS')

    await wrapper.find('.language-toggle').trigger('click')
    await new Promise(resolve => setTimeout(resolve, 240))
    await flushPromises()

    expect(router.currentRoute.value.path).toBe('/')
    expect(document.documentElement.lang).toBe('en')
    expect(wrapper.text()).toContain('SELECTED WORK')

    wrapper.unmount()
  })

  it('shows a recoverable not-found page for unknown routes', async () => {
    await router.push('/this-page-does-not-exist')
    const wrapper = mount(App, { global: { plugins: [router] } })
    await flushPromises()

    expect(wrapper.text()).toContain('ERROR 404')
    expect(wrapper.text()).toContain('Let\'s head back home')
    expect(wrapper.findAll('.not-found__frame')).toHaveLength(5)
    expect(wrapper.find('.not-found__frame--gap').text()).toBe('404')
    expect(wrapper.find('a.not-found__link').attributes('href')).toBe('/')

    await router.push('/fr/page-introuvable')
    await flushPromises()

    expect(document.documentElement.lang).toBe('fr')
    expect(wrapper.text()).toContain('ERREUR 404')
    expect(wrapper.find('a.not-found__link').attributes('href')).toBe('/fr')

    wrapper.unmount()
  })

  it('renders the Lovable homepage photos and featured posters without API data', async () => {
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    const wrapper = mount(App, { global: { plugins: [router] } })
    await flushPromises()

    expect(wrapper.find('.home-hero h1').text()).toBe('Tianna-Lee Salmon')
    expect(wrapper.findAll('.home-poster')).toHaveLength(2)
    expect(wrapper.findAll('.scene-placeholder')).toHaveLength(0)
    expect(wrapper.findAll('.home-scrapbook')).toHaveLength(0)
    expect(fetch).not.toHaveBeenCalled()

    wrapper.unmount()
  })

  it('renders the local console controls without calling the backend', async () => {
    const fetch = vi.fn()
    vi.stubGlobal('fetch', fetch)
    const wrapper = mount(App, { global: { plugins: [router] } })
    await flushPromises()

    expect(wrapper.find('.home-console__ask input').exists()).toBe(true)
    expect(wrapper.findAll('.home-console__keys button')).toHaveLength(5)
    expect(fetch).not.toHaveBeenCalled()

    wrapper.unmount()
  })

  it('sends Telegram messages to the contact API and marks them sent on success', async () => {
    const fetch = vi.fn().mockResolvedValue({ ok: true, status: 200 })
    vi.stubGlobal('fetch', fetch)
    await router.push('/telegram')
    const wrapper = mount(App, { global: { plugins: [router] } })
    await flushPromises()

    await wrapper.find('input[autocomplete="name"]').setValue('Alex Example')
    await wrapper.find('input[autocomplete="email"]').setValue('alex@example.com')
    await wrapper.find('.contact-page__postcard textarea').setValue('Hello Tianna!')
    await wrapper.find('.contact-page__postcard').trigger('submit')
    await flushPromises()

    expect(fetch).toHaveBeenCalledWith(
      expect.stringMatching(/\/contact$/),
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Alex Example',
          email: 'alex@example.com',
          message: 'Hello Tianna!',
        }),
      }),
    )
    expect(wrapper.find('.contact-page__actions [role="status"]').text()).toBe('MESSAGE SENT')
    expect(wrapper.find('.contact-page__postmark').exists()).toBe(true)

    wrapper.unmount()
  })

  it('does not mark a Telegram message sent when the contact API fails', async () => {
    const fetch = vi.fn().mockResolvedValue({ ok: false, status: 503 })
    vi.stubGlobal('fetch', fetch)
    vi.spyOn(console, 'error').mockImplementation(() => undefined)
    await router.push('/telegram')
    const wrapper = mount(App, { global: { plugins: [router] } })
    await flushPromises()

    await wrapper.find('input[autocomplete="name"]').setValue('Alex Example')
    await wrapper.find('input[autocomplete="email"]').setValue('alex@example.com')
    await wrapper.find('.contact-page__postcard textarea').setValue('Hello Tianna!')
    await wrapper.find('.contact-page__postcard').trigger('submit')
    await flushPromises()

    expect(wrapper.find('.contact-page__actions [role="status"]').text()).toBe(
      'MESSAGE NOT SENT. PLEASE TRY AGAIN.',
    )
    expect(wrapper.find('.contact-page__postmark').exists()).toBe(false)

    wrapper.unmount()
  })
})
