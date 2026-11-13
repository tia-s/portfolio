import { test, expect } from '@playwright/test'

// See here how to get started:
// https://playwright.dev/docs/intro
test('switches the portfolio between English and French URLs', async ({ page }) => {
  await page.goto('/fr')
  const skipIntro = page.locator('.clapper-intro__skip')
  await expect(page.locator('.clapper-board__name')).toHaveText('TIANNA-LEE SALMON')
  if (await skipIntro.isVisible()) await skipIntro.click()

  await expect(page).toHaveURL(/\/fr$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await expect(page.getByText('PROJETS CHOISIS')).toBeVisible()

  await page.getByRole('button', { name: 'Switch to English' }).click()

  await expect(page).toHaveURL(/\/$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByText('SELECTED WORK')).toBeVisible()
})

test('matches the Lovable homepage sections and uses the supplied photos', async ({ page }) => {
  await page.goto('/')
  const skipIntro = page.locator('.clapper-intro__skip')
  await expect(page.locator('.clapper-board__scenes')).toContainText('SCENE')
  await expect(page.locator('.clapper-board__details')).toContainText('TYPESCRIPT')
  await expect(page.locator('.clapper-board__details')).toContainText('FULL-STACK')
  if (await skipIntro.isVisible()) await skipIntro.click()

  await expect(page.locator('.home-hero h1')).toHaveText('Tianna-Lee Salmon')
  await expect(page.locator('.home-page main > section')).toHaveCount(6)
  await expect(page.locator('.scene-placeholder')).toHaveCount(0)
  await expect(page.locator('.home-scrapbook')).toHaveCount(0)
  await expect(page.locator('.home-poster')).toHaveCount(2)

  const photos = [
    '5161213323335372124.jpg',
    '5161213323335372133.jpg',
    '5161213323335372121.jpg',
    '5161213323335372139.jpg',
    '5161213323335372156.jpg',
    '5161213323335372153.jpg',
    '5161213323335372136-beach-crop.jpg',
  ]
  for (const photo of photos) {
    const response = await page.request.get(`/photos/${photo}`)
    expect(response.ok()).toBe(true)
    expect(response.headers()['content-type']).toContain('image/jpeg')
  }
  await expect(page.locator('.home-ending__card')).toBeVisible()
  await expect(page.locator('.home-ending__card')).toBeVisible()
  await expect(page.locator('.home-ending .photo-backdrop')).toHaveAttribute('style', /2136-beach-crop\.jpg/)
})

test('shows a live clapperboard intro with image progress before action', async ({ page }) => {
  await page.goto('/')

  const intro = page.locator('.clapper-intro')
  await expect(intro).toBeVisible()
  await expect(page.getByRole('progressbar', { name: 'Loading site images' })).toBeVisible()
  await expect(page.locator('.clapper-board__details')).toContainText('DATE')
  await expect(page.locator('.clapper-board__details')).toContainText('TYPESCRIPT')
  await expect(page.locator('.clapper-board__details')).toContainText('FULL-STACK')
  await expect(page.locator('.clapper-board__scenes')).toContainText('ROLL')
  await expect(page.locator('.clapper-board__status')).toHaveText('ACTION!', { timeout: 12000 })
  await expect(intro).toBeHidden()
})

test('uses the same Lovable masthead across every page', async ({ page }) => {
  for (const route of ['/', '/features', '/press', '/record', '/telegram']) {
    await page.goto(route)
    await expect(page.locator('.site-nav')).toHaveCSS('position', 'absolute')
    await expect(page.locator('.site-nav__brand-title')).toHaveText('VOL. I — No. 1 : T. Salmon')
    await expect(page.locator('.site-nav__links a')).toHaveCount(4)
    await expect(page.locator('.site-nav .language-toggle')).toBeVisible()
    await expect(page.locator('.site-nav .theme-toggle')).toHaveCount(0)
  }
})

test('shows all five project posters and opens project details', async ({ page }) => {
  const projectTitles = [
    'Campus Connect',
    'Caribbean Voices ASR Model',
    'Avocado API',
    'Polyphonic Scorer',
    'Leet Notes',
  ]

  await page.route('**/me?*', (route) =>
    route.fulfill({
      json: {
        name: 'Tianna-Lee Salmon',
        tagline: 'Software engineer',
        github: 'https://github.com/tia-s',
        linkedin: 'https://www.linkedin.com/in/tia-salmon/',
        email: 'tiakristensalmon@gmail.com',
      },
    }),
  )
  await page.route('**/projects?*', (route) =>
    route.fulfill({
      json: projectTitles.map((title, index) => ({
        id: index + 1,
        title,
        description: `${title} project`,
        long_description: `${title} details`,
        motivation: 'A project built to explore the problem.',
        features: ['A representative feature'],
        tech: ['TypeScript'],
        url: 'https://github.com/tia-s',
      })),
    }),
  )

  await page.goto('/features')

  const cards = page.locator('.project-card')
  await expect(cards).toHaveCount(5)

  const posters = cards.locator('img')
  await expect(posters).toHaveCount(5)
  for (const poster of await posters.all()) {
    await poster.scrollIntoViewIfNeeded()
    await expect(poster).toHaveJSProperty('naturalWidth', 768)
  }
  await expect(cards.first().locator('.project-card__billing')).toHaveText('A FINE-TUNED PRODUCTION')
  await expect(cards.first().locator('.project-card__title')).toHaveText('Caribbean Voices')
  const featuresBackdrop = await page.request.get('/photos/5161213323335372139.jpg')
  expect(featuresBackdrop.ok()).toBeTruthy()

  await cards.first().locator('.project-card__button').click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Caribbean Voices' })).toBeVisible()
  await expect(page.getByText('THE CAST')).toBeVisible()
  await expect(page.getByText('so the machines finally hear the islands the way they speak.')).toBeVisible()
  await expect(page.locator('.features-modal__dialog a').first()).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(page.getByRole('button', { name: 'CLOSE ✕' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.locator('.features-modal__dialog a').first()).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(cards.first().locator('.project-card__button')).toBeFocused()
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')
})

test('switches language without leaving a secondary page', async ({ page }) => {
  await page.goto('/features')

  await page.getByRole('button', { name: 'Passer en français' }).click()

  await expect(page).toHaveURL(/\/fr\/features$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
  await expect(page.getByRole('heading', { name: 'Projets' })).toBeVisible()
})

test('renders the press, record, and postcard pages', async ({ page }) => {
  await page.goto('/press')
  await page.setViewportSize({ width: 1440, height: 900 })
  await expect(page.getByRole('heading', { name: 'Press' })).toBeVisible()
  await expect(page.locator('.site-nav')).toHaveCSS('position', 'absolute')
  await expect(page.locator('.site-nav__brand-title')).toHaveText('VOL. I — No. 1 : T. Salmon')
  await expect(page.locator('.site-nav__brand-subtitle')).toHaveCount(0)
  await expect(page.locator('.site-nav .theme-toggle')).toHaveCount(0)
  await expect(page.locator('.site-nav .language-toggle')).toBeVisible()
  await expect(page.locator('.press-page')).toHaveCSS('--font-display', /Abril Fatface/)
  await expect(page.locator('.press-page')).toHaveCSS('--font-serif', /Cormorant Garamond/)
  await expect(page.locator('.press-page')).toHaveCSS('--font-mono', /Courier Prime/)
  await expect(page.locator('.press-page__paper')).toHaveCount(4)
  const newspaperHeights = await page.locator('.press-page__paper').evaluateAll((papers) =>
    papers.map((paper) => paper.offsetHeight),
  )
  expect(new Set(newspaperHeights).size).toBe(1)
  await expect(page.locator('.press-page__paper h2').first()).toHaveText('Constraint Optimization')
  await expect(page.locator('.press-page__paper h3').first()).toHaveText(
    'Issue Prioritization in Agile Development through the Lens of Constraint Solving',
  )
  const firstPaperTopline = page.locator('.press-page__paper').first().locator('.press-page__topline')
  await expect(firstPaperTopline).toContainText('2025 · IEEE Xplore')
  await expect(firstPaperTopline).toContainText('Research paper')
  await expect(page.locator('.press-page__paper').first().locator('.press-page__story .press-page__kind')).toHaveCount(0)
  await expect(page.locator('.press-page__inside').first()).toBeVisible()
  await expect(page.locator('.press-page__paper').getByText(/Placeholder/)).toHaveCount(0)
  const pressBackdrop = await page.request.get('/photos/5161213323335372131.jpg')
  expect(pressBackdrop.ok()).toBe(true)
  await page.getByRole('button', { name: 'Research papers' }).click()
  await expect(page.locator('.press-page__paper')).toHaveCount(1)
  await page.getByRole('button', { name: 'Whitepapers' }).click()
  await expect(page.locator('.press-page__paper')).toHaveCount(2)
  const whitepaperLink = page.locator('.press-page__paper a').first()
  await expect(whitepaperLink).toHaveAttribute('target', '_blank')
  await expect(whitepaperLink).toHaveAttribute('href', '/papers/api-performance-comparison.pdf')
  const firstWhitepaper = await page.request.get('/papers/api-performance-comparison.pdf')
  expect(firstWhitepaper.ok()).toBe(true)
  expect(firstWhitepaper.headers()['content-type']).toContain('application/pdf')
  await page.getByRole('button', { name: 'Articles' }).click()
  await expect(page.locator('.press-page__paper')).toHaveCount(1)
  await expect(page.locator('.press-page__paper h3')).toHaveText('How Do Bounded Queues Keep Threads in Sync?')
  const articleLink = page.locator('.press-page__paper a')
  await expect(articleLink).toHaveAttribute('href', 'https://leet-notes.netlify.app/notes/concurrency/')
  await expect(articleLink).toHaveAttribute('target', '_blank')
  await page.getByRole('button', { name: 'Passer en français' }).click()
  await expect(page.locator('.press-page__paper h3')).toHaveText(
    'Comment les files bornées synchronisent-elles les threads ?',
  )
  await expect(page.getByRole('button', { name: 'Articles' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Publications scientifiques' })).toBeVisible()
  await page.getByRole('button', { name: 'Tout' }).click()
  await expect(page.locator('.press-page__paper')).toHaveCount(4)
  await expect(page.locator('.press-page__paper h2').first()).toHaveText('Optimisation des Contraintes')
  await expect(page.locator('.press-page__paper h3').first()).toHaveText(
    'Priorisation des problèmes en développement Agile par la résolution de contraintes',
  )
  await expect(page.locator('.press-page__paper h2').nth(1)).toHaveText('PERFORMANCE DES API')

  await page.goto('/record')
  await expect(page.getByRole('heading', { name: 'Experience' })).toBeVisible()
  await expect(page.locator('.record-page__filmstrip')).toHaveCount(4)
  await expect(page.locator('.record-page__diploma')).toHaveCount(2)
  await expect(page.locator('.record-page__cert')).toHaveCount(3)
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  const siteAccent = await page.locator('html').evaluate((element) =>
    getComputedStyle(element).getPropertyValue('--color-accent').trim(),
  )
  expect(siteAccent).toBe('#62b8bd')
  await expect(page.locator('.record-page .photo-backdrop__fade')).toHaveCount(0)
  await expect(page.locator('.record-page')).toHaveCSS('clip-path', 'none')
  await page.mouse.wheel(0, 1000)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
  const backdropTop = await page.locator('.record-page .photo-backdrop').evaluate((backdrop) =>
    backdrop.getBoundingClientRect().top,
  )
  expect(backdropTop).toBe(0)
  const certificateAccent = await page.locator('.record-page__cert').first().evaluate((cert) =>
    getComputedStyle(cert).borderTopColor,
  )
  expect(certificateAccent).toBe('oklch(0.66 0.08 190)')
  const recordBackdrop = await page.request.get('/photos/5161213323335372135.jpg')
  expect(recordBackdrop.ok()).toBe(true)
  await expect(page.getByText('CPSA-F')).toBeVisible()

  await page.goto('/telegram')
  await expect(page.getByRole('heading', { name: "Let's build something." })).toBeVisible()
  await expect(page.getByText('Roles, collaborations or just a hello.')).toBeVisible()
  await expect(page.locator('.contact-page .photo-backdrop')).toHaveAttribute(
    'style',
    /5161213323335372151\.jpg/,
  )
  await expect.poll(() =>
    page.locator('.contact-page__portrait img').evaluate((image: HTMLImageElement) => image.naturalWidth),
  ).toBeGreaterThan(0)
  await expect(page.locator('.contact-page__postcard input')).toHaveCount(2)
  await expect(page.locator('.contact-page__postcard textarea')).toHaveCount(1)
  await expect(page.locator('.contact-page__links a')).toHaveCount(4)
  await expect(page.locator('.contact-page')).toHaveCSS('clip-path', 'none')
  await page.mouse.wheel(0, 600)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
})

test('provides keyboard access and responsive layouts across routes', async ({ page }) => {
  await page.goto('/press')
  await page.evaluate(() => window.sessionStorage.setItem('intro-seen', '1'))

  for (const route of ['/', '/features', '/press', '/record', '/telegram']) {
    for (const width of [320, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(route)

      const skipLink = page.getByRole('link', { name: 'Skip to main content' })
      const main = page.locator('#main-content')
      await expect(main).toHaveAttribute('tabindex', '-1')
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(skipLink).toBeAttached()
      expect(await page.evaluate(() => document.documentElement.scrollWidth))
        .toBeLessThanOrEqual(await page.evaluate(() => document.documentElement.clientWidth))

      await page.keyboard.press('Tab')
      await expect(skipLink).toBeFocused()
      await page.keyboard.press('Enter')
      await expect(main).toBeFocused()
    }
  }
})
