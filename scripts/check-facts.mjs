// Sanity check dataset fakta: jumlah per kategori, field kosong, duplikat.
import { FACTS, CATEGORIES } from '../src/facts.js'

let errors = 0
const fail = (msg) => {
  errors++
  console.error('✗', msg)
}

// field wajib tidak boleh kosong
for (const f of FACTS) {
  for (const field of ['id', 'kategori', 'judul', 'teks']) {
    if (!f[field] || String(f[field]).trim() === '') {
      fail(`Fakta ${f.id ?? '(tanpa id)'}: field "${field}" kosong`)
    }
  }
  if (!CATEGORIES.includes(f.kategori)) {
    fail(`Fakta ${f.id}: kategori "${f.kategori}" tidak dikenal`)
  }
  if (f.sumber !== null && (typeof f.sumber !== 'string' || f.sumber.trim() === '')) {
    fail(`Fakta ${f.id}: sumber harus null atau string non-kosong`)
  }
}

// duplikat: id, judul, dan teks
const seen = { id: new Set(), judul: new Set(), teks: new Set() }
for (const f of FACTS) {
  for (const key of Object.keys(seen)) {
    if (seen[key].has(f[key])) fail(`Duplikat ${key}: "${f[key]}"`)
    seen[key].add(f[key])
  }
}

// hitung per kategori
console.log('Jumlah fakta per kategori:')
for (const c of CATEGORIES) {
  const n = FACTS.filter((f) => f.kategori === c).length
  console.log(`  ${c}: ${n}`)
  if (n === 0) fail(`Kategori ${c} tidak punya fakta`)
}
console.log(`  TOTAL: ${FACTS.length}`)
if (FACTS.length < 24) fail(`Total fakta ${FACTS.length} < 24 (syarat minimum)`)

if (errors > 0) {
  console.error(`\nGAGAL: ${errors} masalah ditemukan.`)
  process.exit(1)
}
console.log('\nOK: dataset valid, tidak ada field kosong atau duplikat.')
