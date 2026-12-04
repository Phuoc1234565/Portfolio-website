import { mkdir, readFile, writeFile } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const read = path => readFile(new URL(path, root), 'utf8')
const home = await read('dist/index.html')
const sources = await Promise.all(['src/data/projects.ts', 'src/data/fantasy.ts'].map(read))
const projects = sources.flatMap(source => Array.from(source.matchAll(/slug:\s*'([a-z0-9-]+)'\s*,\s*title:\s*'([^']+)'/g)))
if (!projects.length || new Set(projects.map(([, slug]) => slug)).size !== projects.length) {
  throw new Error('Expected unique static project routes')
}
const escape = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
for (const [, slug, title] of projects) {
  const path = '/du-an/' + slug + '/'
  const url = 'https://pixel-workfolio.vercel.app' + path
  const label = escape(title) + ' · Nguyễn Thế Phước'
  const page = home
    .replace(/<title>[^<]*<\/title>/, '<title>' + label + '</title>')
    .replace(/(<meta property="og:title" content=")[^"]*"/, '$1' + label + '"')
    .replace(/(<meta property="og:url" content=")[^"]*"/, '$1' + url + '"')
    .replace(/(<link rel="canonical" href=")[^"]*"/, '$1' + url + '"')
  const output = new URL('dist' + path, root)
  await mkdir(output, {recursive:true})
  await writeFile(new URL('index.html', output), page)
}
console.log('Generated ' + projects.length + ' project pages')
