// Runs after `vite build`. The deploy rsyncs dist/ with --delete, so everything
// the live site serves has to be in dist/. These folders stay at the repo root
// (other work edits /learn and /dani in place) and are copied here on each build.
import { cpSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

const copy = (from) => {
  if (!existsSync(join(root, from))) return false
  cpSync(join(root, from), join(dist, from), { recursive: true })
  return true
}

// Whole folders.
for (const dir of ['assets', 'learn', 'dani']) {
  console.log(copy(dir) ? `copied ${dir}/` : `skipped ${dir}/ (not found)`)
}

// CV: the PDFs only, never the Python builders.
mkdirSync(join(dist, 'cv'), { recursive: true })
for (const file of readdirSync(join(root, 'cv'))) {
  if (file.toLowerCase().endsWith('.pdf')) {
    copy(join('cv', file))
    console.log(`copied cv/${file}`)
  }
}

// Single files, when they exist.
for (const file of ['resume.html', 'robots.txt', 'sitemap.xml']) {
  if (copy(file)) console.log(`copied ${file}`)
}

const required = [
  'index.html',
  'journey.html',
  'resume.html',
  'cv/Sebastian_Ruiz_CV.pdf',
  'cv/Sebastian_Ruiz_CV_ES.pdf',
  'dani/index.html',
  'learn/index.html',
  'assets/og-image.jpg',
]
const missing = required.filter((f) => !existsSync(join(dist, f)))
if (missing.length) {
  console.error(`dist/ is missing: ${missing.join(', ')}`)
  process.exit(1)
}
console.log('dist/ is complete')
