import { mkdir, readFile, writeFile } from 'node:fs/promises'
const root = new URL('../', import.meta.url)
const read = path => readFile(new URL(path, root), 'utf8')
const home = await read('dist/index.html')
const projects = JSON.parse(await read('src/data/catalog.json'))
if (!projects.length || projects.some(p => !/^[a-z0-9-]+$/.test(p.slug)) ||
    new Set(projects.map(p => p.slug)).size !== projects.length) throw new Error('Expected unique static routes')
const escape = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const origin = 'https://pixel-workfolio.vercel.app'
for (const { slug, title, summary, cover } of projects) {
  const path = '/du-an/' + slug + '/'
  const label = escape(title) + ' · Nguyễn Thế Phước'
  const values = {'og:title': label, 'og:url': origin + path, 'og:description': escape(summary), 'og:image': cover ? origin + cover : origin + '/og-cover.webp'}
  let page = home.replace(/<title>[^<]*<\/title>/, () => '<title>' + label + '</title>')
    .replace(/(<meta name="description" content=")[^"]*"/, (_,prefix) => prefix + escape(summary) + '"')
    .replace(/(<link rel="canonical" href=")[^"]*"/, (_,prefix) => prefix + origin + path + '"')
  for (const [name,value] of Object.entries(values)) {
    page = page.replace(new RegExp('(<meta property="' + name + '" content=")[^"]*"'), (_,prefix) => prefix + value + '"')
  }
  const output = new URL('dist' + path, root)
  await mkdir(output, { recursive:true })
  await writeFile(new URL('index.html', output), page)
}
await writeFile(new URL('dist/sitemap.xml', root), '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ['/', ...projects.map(p=>'/du-an/'+p.slug+'/')].map(p=>'<url><loc>'+origin+p+'</loc></url>').join('')+'</urlset>\n')
console.log('Generated ' + projects.length + ' project pages')
