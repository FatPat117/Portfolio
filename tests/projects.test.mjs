import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import sharp from 'sharp'
import projects from '../src/data/projects.json' with { type: 'json' }
import icons from '../src/data/project-icons.json' with { type: 'json' }
import { categories, filterProjects, findProject, homeProjects, nextProject, normalizeProjectQuery, projectPath, sourceUrl, viewSearch } from '../src/data/projects.js'
import { albumRequest, allocateVoucher, checkScenario, presetInput, simulate, topicDelivery } from '../src/data/simulations.js'

const detailed = projects.filter(p => !p.team)
const count = (rows, field) => rows.reduce((sum, p) => sum + p[field].length, 0)
const publicFile = src => readFile(new URL('../public' + src, import.meta.url))

test('catalog, team scope and selected work order', async () => {
  assert.equal(projects.length, 15)
  assert.equal(new Set(projects.map(p => p.slug)).size, 15)
  assert.deepEqual(homeProjects.map(p => p.slug), [
    'spotify', 'youtube-api', 'codesync', 'easy-shop', 'spotify-api', 'comfy', 'chat', 'microservices', 'restaurant',
  ])
  assert.equal(homeProjects.filter(p => p.demoUrl).length, 5)
  for (const card of homeProjects) {
    assert.ok((await publicFile(card.cover.src)).length)
    assert.ok(card.title && card.headline && card.desc && card.tags.length)
  }
  assert.deepEqual(projects.filter(p => p.team).map(p => p.slug), ['restaurant', 'registration', 'ie303'])
  assert.equal(detailed.length, 12)
  assert.deepEqual(projects.filter(p => p.sourceUnavailable).map(p => p.slug), ['codeflex', 'registration', 'shop-api', 'rabbitmq'])
  assert.deepEqual(['scenarios', 'architecture', 'steps'].map(field => count(detailed, field)), [37, 103, 52])
  for (const p of projects) {
    assert.match(p.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/)
    assert.ok(['Portfolio','Additional'].includes(p.section))
    assert.equal(Boolean(p.home), p.section === 'Portfolio')
    assert.ok(icons[p.symbol])
    assert.match(p.githubUrl, /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/)
    if (p.demoUrl) assert.equal(new URL(p.demoUrl).protocol, 'https:')
    if (p.team) {
      for (const section of ['scenarios','architecture','steps','control']) assert.equal(p[section], undefined)
    }
  }
})

test('all media and shortcuts match on-disk assets', async () => {
  assert.equal(count(projects, 'shots'), 44)
  assert.equal(projects.filter(p => p.shots.length).length, 8)
  async function check(image) {
    assert.match(image.src, /^\/[\w./-]+$/)
    assert.ok(!image.src.includes('..'))
    const {width,height} = await sharp(await publicFile(image.src)).metadata()
    assert.deepEqual([width, height], [image.width, image.height], image.src)
  }
  const originals = new Set()
  for (const p of projects) {
    assert.ok(p.cover.alt.trim())
    await check(p.cover)
    const portrait = p.shots.find(shot => shot.height > shot.width)
    assert.equal(Boolean(p.phoneCover), Boolean(portrait))
    if (portrait) {
      await check(p.phoneCover)
      assert.equal(p.phoneCover.alt, portrait.alt)
      assert.ok(p.phoneCover.width <= 240)
      assert.notEqual(p.phoneCover.src, portrait.preview.src)
    }
    for (const shortcut of p.shortcuts) {
      assert.ok(shortcut.label && Number.isInteger(shortcut.index) && p.shots[shortcut.index], p.slug)
    }
    for (const shot of p.shots) {
      assert.ok(shot.alt.trim())
      originals.add(shot.src)
      assert.equal(new Set([shot.src, shot.preview.src, shot.thumbnail.src, p.cover.src]).size, 4)
      assert.ok(shot.thumbnail.width <= 180 && shot.thumbnail.height <= 140)
      assert.ok(shot.preview.width <= 1080)
      await Promise.all([shot, shot.preview, shot.thumbnail].map(check))
    }
  }
  assert.equal(originals.size, 44)
})

test('architecture, node symbols, forks and source links', () => {
  for (const p of detailed) {
    assert.ok(p.overview && p.mapTitle && p.mapSummary && p.insight)
    const nodes = new Map(p.architecture.map(n => [n.id, n]))
    const layers = [...new Set(p.architecture.map(n => n.layer))]
    assert.equal(nodes.size, p.architecture.length)
    assert.equal(layers.length, 3)
    const connected = new Set()
    for (const node of nodes.values()) {
      assert.ok(node.id && node.layer && node.subtitle)
      for (const [target, label] of Object.entries(node.links)) {
        assert.ok(label.trim() && nodes.has(target))
        assert.equal(layers.indexOf(nodes.get(target).layer), layers.indexOf(node.layer) + 1)
        connected.add(node.id).add(target)
      }
    }
    assert.equal(connected.size, nodes.size, p.slug)
    if (p.coverDiagram) {
      assert.equal(p.coverDiagram.nodes.length, 4)
      assert.ok(p.coverDiagram.nodes.every(n => icons[n.symbol] && n.label))
    }
    for (const rows of [p.architecture, p.steps]) {
      assert.equal(new Set(rows.map(row => row.label)).size, rows.length)
    }
    for (const step of p.steps) assert.ok(step.label && step.detail)
    for (const part of p.architecture) assert.ok(icons[part.symbol] && part.body && part.label)
    for (const s of p.scenarios) {
      assert.ok(s.result && s.detail && s.nodes.length >= 2)
      for (const node of s.nodes) assert.ok(node.label && icons[node.symbol])
      if (s.branchAfter) assert.ok(s.branchAfter > 0 && s.branchAfter < s.nodes.length - 1)
    }
    const paths = [...p.steps, ...p.architecture].map(item => item.path).concat(p.scenarios.map(item => item.source))
    for (const path of paths) {
      assert.ok(path && !path.split('/').some(part => ['', '.', '..'].includes(part)))
      const url = new URL(sourceUrl(p, path))
      assert.equal(decodeURIComponent(url.href), p.githubUrl + '/blob/HEAD/' + path)
    }
  }
  assert.match(sourceUrl(findProject('codesync'), 'src/app/(root)/meeting/[id]/page.tsx'), /%5Bid%5D/)
  assert.match(sourceUrl(findProject('chat'), 'backend/src'), /\/tree\/HEAD\/backend\/src$/)
})

test('filters, query normalization and Next stay in the active collection', () => {
  assert.deepEqual(categories.map(c => filterProjects(c).length), [15,2,6,7])
  assert.deepEqual(categories.map(c => filterProjects(c,homeProjects).length), [9,2,3,4])
  for (const c of categories) {
    const list = filterProjects(c)
    list.forEach((p,i) => assert.equal(nextProject(p.slug,c),list[(i+1)%list.length]))
  }
  const yt = findProject('youtube-api')
  assert.equal(nextProject(yt.slug,'Backend').slug,'spotify-api')
  assert.equal(nextProject('missing'),undefined)
  assert.deepEqual(normalizeProjectQuery('?category=Backend&view=architecture', yt),{category:'Backend',view:'architecture'})
  assert.deepEqual(normalizeProjectQuery('?category=Frontend&view=oops',yt),{category:'All',view:'architecture'})
  assert.equal(normalizeProjectQuery('', yt).view, 'architecture')
  assert.equal(normalizeProjectQuery('', yt, '#flow').view, 'flow')
  assert.equal(normalizeProjectQuery('?view=source', yt, '#flow').view, 'source')
  assert.deepEqual(normalizeProjectQuery('?category=unknown&view=source',yt),{category:'All',view:'source'})
  assert.deepEqual(normalizeProjectQuery('?view=flow',findProject('ie303')),{category:'All',view:null})
  assert.deepEqual(normalizeProjectQuery('?category=Backend'),{category:'Backend',view:null})
})

test('catalog and project URLs round-trip within their filter', () => {
  assert.equal(projectPath(), '/projects')
  assert.equal(projectPath('missing'), '/projects')
  assert.equal(projectPath('Frontend', findProject('youtube-api'), 'unknown'), '/projects/youtube-api')
  assert.equal(projectPath('Backend', findProject('registration'), 'source'), '/projects/registration?category=Backend')
  for (const category of categories) {
    const base = new URL(projectPath(category), 'https://example.test')
    assert.equal(normalizeProjectQuery(base.search).category, category)
    for (const project of filterProjects(category)) {
      for (const view of ['flow', 'architecture', 'source']) {
        const url = new URL(projectPath(category, project, view), base)
        assert.equal(url.pathname, '/projects/' + project.slug)
        assert.deepEqual(normalizeProjectQuery(url.search, project), {category, view: project.team ? null : view})
      }
    }
  }
})

test('album IDs, seller discount, role checks and fixed RabbitMQ binding', () => {
  const spotify = findProject('spotify')
  assert.deepEqual([0,1,2,3].map(i => albumRequest(spotify,i).tracks.length), [4,4,3,3])
  assert.match(albumRequest(spotify,4).result,/404/)
  assert.match(albumRequest(spotify,5).result,/503/)
  const prices = findProject('easy-shop').control.subtotals
  assert.deepEqual(allocateVoucher(prices,17).map(p => p.share),[13,4])
  for (let amount=0;amount<=100;amount++) {
    assert.equal(allocateVoucher(prices,amount).reduce((sum,p)=>sum+p.net,0),100-amount)
  }
  for (const slug of ['youtube-api','spotify-api','shop-api']) {
    const {control} = findProject(slug)
    control.presets.forEach((values,index) => assert.equal(checkScenario(control,values),index))
    assert.equal(checkScenario(control,[false,false]),slug==='shop-api'?2:1)
  }
  const broker = findProject('rabbitmq')
  assert.equal(topicDelivery(broker,'order.new').matches,true)
  for (const key of ['account.new','order.new.more','order.']) {
    const result = topicDelivery(broker,key)
    assert.equal(result.matches,false)
    assert.equal(result.nodes.at(-1).label,'Queue skipped')
  }
})

test('each flow preset selects its own diagram, sample, result and source', () => {
  for (const project of detailed) {
    project.scenarios.forEach((scenario, index) => {
      const flow = simulate(project, presetInput(project, index))
      assert.equal(flow.index, index, project.slug)
      assert.equal(flow.source, scenario.source)
      assert.deepEqual(flow.nodes, scenario.nodes)
      assert.ok(flow.sample && flow.detail && flow.result)
      assert.equal(flow.branchAfter, scenario.branchAfter)
    })
  }
})

test('all checkbox combinations follow the first applicable guard', () => {
  const cases = {
    'youtube-api': ['401', '401', '400', '201'],
    'spotify-api': ['403', '403', '404', '201'],
    'shop-api': ['No matching record', 'Back to draft', 'No matching record', 'Public listing'],
  }
  for (const [slug, expected] of Object.entries(cases)) {
    expected.forEach((label, i) => {
      const checks = [i >= 2, i % 2 === 1]
      assert.ok(simulate(findProject(slug), { checks }).result.startsWith(label), slug + ' ' + checks)
    })
  }
})

test('interactive inputs update the displayed case and output together', () => {
  const album = choice => simulate(findProject('spotify'), { choice })
  assert.deepEqual([0,1,2,3,4,5].map(i=>album(i).index),[0,0,0,0,1,2])
  assert.match(album(2).result,/3 tracks · Midnight Sessions/)
  const price = amount => simulate(findProject('easy-shop'), { index: 1, amount })
  assert.deepEqual(price(17).allocation.map(row=>row.share),[13,4])
  assert.deepEqual([0,17,100].map(i=>price(i).result),['100 before shipping','83 before shipping','0 before shipping'])
  const route = choice => simulate(findProject('rabbitmq'), { choice })
  assert.deepEqual([0,1,2,3].map(i=>route(i).index),[0,1,2,2])
  assert.equal(route(1).branchAfter,2)
  assert.equal(route(2).matches,true)
  assert.equal(route(3).nodes.at(-1).label,'Queue skipped')
  assert.match(route(3).detail,/skips.*account.new/)
  assert.equal(simulate(findProject('codeflex'),{choice:0,hasText:false}).result,'No new line')
  assert.equal(simulate(findProject('comfy'),{index:1,grid:true,dark:true}).sample,'Grid view · Dark')
})

test('view navigation retains unrelated query keys and the hero returns to the system map', () => {
  const query = '?category=Backend&view=flow&via=cv&view=source'
  const architecture = viewSearch(query, 'architecture')
  assert.equal(architecture, '?category=Backend&view=architecture&via=cv')
  assert.equal(viewSearch(architecture, 'source'), '?category=Backend&view=source&via=cv')
  assert.equal(viewSearch(architecture), '?category=Backend&via=cv')
  assert.equal(viewSearch('?view=source'), '')
  assert.equal(viewSearch('', 'flow'), '?view=flow')
})

test('technical guides connect every step to a participant, file and symbol', () => {
  for (const project of projects) {
    const guide = project.engineering
    if (project.team) {
      assert.equal(guide, undefined)
      continue
    }
    const { actors, flows, files, manifests, exceptions, tradeoff } = guide
    assert.ok(actors.every(actor => actor.name && actor.role))
    assert.equal(new Set(actors.map(actor => actor.name)).size, actors.length)
    assert.ok(flows.length >= 2 && exceptions.length >= 2 && tradeoff.body)
    const participants = new Set()
    for (const flow of flows) {
      assert.ok(flow.caption && flow.steps.length && flow.goal)
      assert.ok(flow.alternative.condition && flow.alternative.result)
      assert.equal(flow.example.length, 2)
      assert.ok(flow.example.every(side => side.label && side.content))
      assert.equal(new Set(flow.steps.map(step => step.label)).size, flow.steps.length)
      for (const step of flow.steps) {
        assert.ok(actors[step.source] && actors[step.target])
        participants.add(step.source).add(step.target)
        assert.ok(step.body && files[step.file]?.symbols.includes(step.symbol), project.slug + ' ' + step.file)
      }
    }
    assert.equal(participants.size, actors.length)
    assert.ok(manifests.length)
    for (const manifest of manifests) {
      assert.ok(manifest.path.endsWith('package.json'))
      assert.ok(manifest.dependencies || manifest.devDependencies)
    }
  }
})

test('voucher rounding cannot allocate more than a seller subtotal', () => {
  for (const prices of [[1,1,1],[20,80],[100,500,1]]) {
    const total = prices.reduce((sum, n) => sum + n, 0)
    for (let d = 0; d <= total; d++) {
      const rows = allocateVoucher(prices, d)
      assert.ok(rows.every(row => row.share <= row.price && row.net >= 0))
      assert.equal(rows.reduce((sum, row) => sum + row.share, 0), d)
    }
  }
})

test('case studies distinguish branches, local decisions and separate requests', () => {
  const flows = slug => findProject(slug).engineering.flows
  const [album] = flows('spotify')
  const readiness = album.steps.find(step => step.symbol === 'isDatabaseReady')
  assert.equal(readiness.source, readiness.target)
  for (const flow of [album, flows('checkout')[1]]) {
    const phases = flow.steps.map(step => step.phase).filter(Boolean)
    assert.ok(phases.some(phase => phase.startsWith('Path A')))
    assert.ok(phases.some(phase => phase.startsWith('Path B')))
  }
  const publish = flows('youtube-api')[1]
  assert.ok(publish.caption.startsWith('PATCH /api/v1/videos/toggle-publish/:videoId'))
  assert.equal(publish.steps[0].symbol, 'verifyJWT')
  const scenarios = detailed.flatMap(p => p.engineering.flows)
  assert.equal(new Set(scenarios.map(flow => flow.goal)).size, scenarios.length)
  assert.equal(new Set(scenarios.map(flow => flow.alternative.condition)).size, scenarios.length)
})

test('system maps keep independent workers, messaging examples and Compose services separate', () => {
  const links = (slug, id) => Object.keys(findProject(slug).architecture.find(n => n.id === id).links)
  assert.deepEqual(links('microservices', 'gateway'), ['auth', 'user'])
  assert.deepEqual(links('shop-api', 'worker'), ['consumers'])
  assert.deepEqual(links('shop-api', 'product'), ['mongo'])
  for (const [start, middle, end] of [['send','queue','work'], ['post','fanout','notify'], ['mail','topic','match']]) {
    assert.deepEqual(links('rabbitmq', start), [middle])
    assert.deepEqual(links('rabbitmq', middle), [end])
  }
})
