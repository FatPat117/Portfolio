import { fileURLToPath } from 'node:url'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const catalog = new URL('../src/data/projects.json', import.meta.url)
const projects = JSON.parse(await readFile(catalog, 'utf8'))
const asset = path => new URL('../public' + path, import.meta.url)

async function webp(image, src, width, height, quality) {
  const info = await image.clone()
    .resize({ width, height, fit: 'inside', withoutEnlargement: true })
    .webp({ quality })
    .toFile(fileURLToPath(asset(src)))
  return { src, width: info.width, height: info.height }
}

for (const project of projects) {
  const folder = '/projects/' + project.slug
  await mkdir(asset(folder), { recursive: true })
  delete project.phoneCover
  for (const [index, shot] of project.shots.entries()) {
    const input = sharp(await readFile(asset(shot.src)))
    const { width, height } = await input.metadata()
    shot.width = width
    shot.height = height
    const base = folder + '/slide-' + (index + 1)
    shot.thumbnail = await webp(input, base + '-thumb.webp', 180, 140, 76)
    shot.preview = await webp(input, base + '.webp', 1080, 2100, 86)
    if (!project.phoneCover && height > width) {
      const phone = await webp(input, folder + '/phone.webp', 240, 720, 82)
      project.phoneCover = { ...phone, alt: shot.alt }
    }
    if (index === 0) {
      const cover = await webp(input, folder + '/cover.webp', 640, 480, 82)
      project.cover = { ...cover, alt: shot.alt }
    }
  }
}
await writeFile(catalog, JSON.stringify(projects, null, 2) + '\n')
