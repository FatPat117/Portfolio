import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import projects from '../src/data/projects.json' with { type: 'json' }

// Playwright is optional. Keep it outside the application dependency tree.
const qa = createRequire(new URL('../qa.local/package.json', import.meta.url))
const { chromium } = process.env.PW_MODULE ? await import(process.env.PW_MODULE) : qa('playwright')
const base = new URL(process.argv[2] || 'http://127.0.0.1:4173/')
assert.equal(base.protocol, 'http:')
assert.ok(['localhost', '127.0.0.1'].includes(base.hostname), 'Run against local Vite preview')
const output = 'qa.local/browser'
await mkdir(output, { recursive: true })
const reports = []
const browser = await chromium.launch({ executablePath: process.env.PW_BROWSER || undefined })

async function checkSize(width, height, scale = 1) {
  const page = await browser.newPage({
    viewport: { width, height }, deviceScaleFactor: scale, hasTouch: width <= 390,
    reducedMotion: 'reduce', colorScheme: 'light',
  })
  page.setDefaultTimeout(6000)
  const errors = []
  const report = { width, height, scale, details: 0, nodes: 0, steps: 0, errors }
  const find = selector => page.locator(selector)
  const snap = name => page.screenshot({ path: output + '/' + width + '-' + name + '.png' })
  page.on('pageerror', error => errors.push(error.name))
  page.on('console', message => { if (message.type() === 'error') errors.push('console error') })
  page.on('requestfailed', request => errors.push(request.resourceType() + ' failed'))
  page.on('response', response => { if (response.status() >= 400) errors.push(response.status()) })
  await page.route('**/*', route => {
    const request = route.request()
    if (new URL(request.url()).origin === base.origin && request.method() === 'GET') return route.continue()
    errors.push('Unexpected external request or write')
    return route.abort()
  })

  async function layout() {
    const overflow = await page.evaluate(() => {
      const bad = [...document.querySelectorAll('a,button,summary,h1,h2,section')].filter(el => {
        if (el.closest('.slide-thumbs')) return false // This strip scrolls horizontally.
        const rect = el.getBoundingClientRect()
        return rect.width && (rect.left < -1 || rect.right > innerWidth + 1)
      })
      return [document.documentElement.scrollWidth - innerWidth, bad.map(el => el.tagName + '.' + el.className)]
    })
    assert.deepEqual(overflow, [0, []], width + ' ' + page.url() + ' ' + JSON.stringify(overflow))
  }

  async function go(path, selector) {
    await page.goto(new URL(path, base).href)
    await find(selector).first().waitFor()
    await page.evaluate(() => document.fonts.ready)
    await layout()
  }

  await go('/', '#hero')
  assert.equal(await find('.project-link').count(), 9)
  await page.waitForLoadState('networkidle')
  report.homeImages = await page.evaluate(() => performance.getEntriesByType('resource')
    .filter(r => r.initiatorType === 'img')
    .map(r => ({ path: new URL(r.name).pathname, bytes: r.encodedBodySize })))
  assert(report.homeImages.length)
  assert(report.homeImages.every(r => !r.path.includes('/slide-')))
  await snap('home')
  await page.keyboard.press('Tab')
  assert(await find('.skip-link').evaluate(el => el === document.activeElement))
  await page.keyboard.press('Enter')
  await page.waitForFunction(() => document.activeElement.id === 'main')
  await find('.site-nav .icon-button').first().click()
  await page.reload()
  await find('html.dark #hero').waitFor()
  await snap('dark')
  if (width <= 760) {
    await find('.menu-toggle').click()
    await find('.site-links').waitFor()
    await page.keyboard.press('Escape')
    assert(await find('.menu-toggle').evaluate(el => el === document.activeElement))
    assert(await find('.site-links').isHidden())
  }
  await find('.site-nav .icon-button').first().click()
  await find('.hero-actions a').last().click()
  await find('#projects [aria-pressed=true]').filter({ hasText: 'Backend' }).waitFor()
  assert.equal(await find('.project-link').count(), 3)
  await find('#browse-projects').click()
  await find('#filter-Backend[aria-pressed=true]').waitFor()
  assert.equal(await find('.project-link').count(), 6)
  await layout()
  await snap('backend')
  await find('#filter-All').click()
  await find('#filter-All[aria-pressed=true]').waitFor()
  assert.equal(await find('.project-link').count(), projects.length)
  for (const project of projects) {
    const card = find('.project-card').filter({ has: find('#open-' + project.slug) })
    assert.equal(await card.locator('.card-actions a').count(),
      Number(!project.sourceUnavailable) + Number(Boolean(project.demoUrl)))
  }

  for (const project of projects) {
    const { slug, category, architecture, steps } = project
    const path = '/projects/' + slug + '?category=' + category
    await go(path, '.project-intro')
    assert.equal(await find('h1').textContent(), project.title + '.')
    assert.equal(await find('.detail-actions .source-notice').count(), Number(Boolean(project.sourceUnavailable)))
    report.details++
    if (project.team) {
      assert.equal(await find('.project-views, .engineering').count(), 0)
      continue
    }
    await find('#view-architecture[aria-current]').waitFor()
    await find('.component-map').waitFor()
    assert.equal(await find('.map-layer').count(), 3)
    assert.equal(await find('.map-summary').textContent(), project.mapSummary)
    await find('.detail-actions a[href$="#architecture"]').press('Enter')
    await find('#architecture:focus').waitFor()
    await find('#view-flow').click()
    await find('#flow').waitFor()
    const guide = project.engineering
    assert.equal(await find('.sequence').count(), guide.flows.length)
    const summaries = await find('.sequence').evaluateAll(sections => sections.map(section => ({
      goal: section.querySelector('.detail-copy').textContent,
      pair: Array.from(section.querySelectorAll('.guide-example pre'), pre => pre.textContent),
      alternative: section.querySelector('.case-alternative p').textContent,
      phases: Array.from(section.querySelectorAll('.sequence-phase'), el => el.textContent),
      links: section.querySelectorAll('.step-copy a').length,
    })))
    assert.deepEqual(summaries, guide.flows.map(flow => ({
      goal: flow.goal,
      pair: flow.example.map(side => side.content),
      alternative: flow.alternative.result,
      phases: flow.steps.map(step => step.phase).filter(Boolean),
      links: flow.steps.length,
    })))
    assert.equal(await find('.step-copy').count(), guide.flows.flatMap(f => f.steps).length)
    assert.equal(await find('.file-map li').count(), Object.keys(guide.files).length)
    await find('.detail-actions a[href$="#engineering"]').press('Enter')
    await find('#engineering:focus').waitFor()
    await find('.guide-intro a').first().press('Enter')
    await find('#sequence-1:focus').waitFor()
    await find('.step-copy a').first().press('Enter')
    const file = find('.file-map li:focus')
    await file.waitFor()
    assert.equal(await file.locator('.source-ref code').textContent(), guide.flows[0].steps[0].file)
    for (const summary of await find('.manifest summary').all()) await summary.press('Enter')
    assert.equal(await find('.manifest dl:visible').count(), await find('.manifest details').count())
    await layout()
    await go(path, '.project-intro')
    await find('#view-architecture').press('Enter')
    await find('.component-map').waitFor()
    for (const [index, part] of architecture.entries()) {
      await find('.map-node').nth(index).press('Space')
      assert.equal(await find('#component-info p').textContent(), part.body)
      assert.equal(await find('#component-info code').textContent(), part.path)
      const edges = Object.keys(part.links).length + architecture.filter(n => n.links[part.id]).length
      assert.equal(await find('#component-info li').count(), edges)
      if (width > 850) assert.equal(await find('.map-wires path.active').count(), edges)
      else assert(await find('.map-row:has([aria-expanded=true]) #component-info').isVisible())
      report.nodes++
    }
    if (width <= 850) {
      await find('.map-node').last().press('Enter')
      assert.equal(await find('#component-info').count(), 0)
    }
    await layout()
    await find('#view-source').click()
    await find('.source-explorer').waitFor()
    for (const [index, step] of steps.entries()) {
      const row = find('.source-steps details').nth(index)
      if (index) await row.locator('summary').press('Enter')
      assert(await row.locator('p').isVisible())
      assert.equal(await row.locator('.source-ref code').textContent(), step.path)
      const href = await row.locator('.source-ref').getAttribute('href')
      if (project.sourceUnavailable) assert.equal(href, null)
      else assert.equal(decodeURIComponent(href), project.githubUrl + '/blob/HEAD/' + step.path)
      report.steps++
    }
    await layout()
    if (slug === 'youtube-api') {
      await page.goBack()
      await find('.component-map').waitFor()
      await page.reload()
      await find('.component-map').waitFor()
      assert.equal(page.url(), new URL(path + '&view=architecture', base).href)
      await find('#next-project').click()
      await find('.component-map').waitFor()
      assert.equal(page.url(), new URL('/projects/spotify-api?category=Backend', base).href)
    }
  }
  await go('/projects/youtube-api#flow', '#flow')
  await page.waitForFunction(() => {
    const top = document.getElementById('flow').getBoundingClientRect().top
    return top >= 0 && top < 240
  })
  await go('/projects/unknown', '.missing-page')
  await find('.missing-page a').click()
  await find('#filter-All').waitFor()
  assert.deepEqual(errors, [])
  reports.push(report)
  console.log(width, height, scale, report.details, report.nodes, report.steps, 'OK')
  await page.close()
}

try {
  for (const [width, height] of [[320, 700], [390, 844], [768, 1024], [1440, 900]]) {
    await checkSize(width, height)
  }
  // Equivalent layout viewport for 1440x900 at 200% desktop zoom.
  await checkSize(720, 450, 2)
  await writeFile(output + '/results.json', JSON.stringify(reports, null, 2))
} finally {
  await browser.close()
}
