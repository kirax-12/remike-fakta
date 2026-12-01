import './style.css'
import { FACTS, CATEGORIES } from './facts.js'

const SAVE_KEY = 'remike-fakta:tersimpan'

// ---------- state ----------
let activeView = 'semua' // 'semua' | nama kategori | 'tersimpan'
let savedIds = loadSaved()

function loadSaved() {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    const arr = raw ? JSON.parse(raw) : []
    return new Set(Array.isArray(arr) ? arr : [])
  } catch {
    return new Set()
  }
}

function persistSaved() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify([...savedIds]))
  } catch {
    // localStorage tidak tersedia — abaikan, fitur simpan jadi per-sesi
  }
}

// ---------- fakta hari ini (deterministik dari tanggal) ----------
function dailyFact() {
  const now = new Date()
  const key = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`
  let hash = 0
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0
  }
  return FACTS[hash % FACTS.length]
}

function todayLabel() {
  return new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// ---------- helpers ----------
function factById(id) {
  return FACTS.find((f) => f.id === id)
}

function visibleFacts() {
  if (activeView === 'semua') return FACTS
  if (activeView === 'tersimpan') return FACTS.filter((f) => savedIds.has(f.id))
  return FACTS.filter((f) => f.kategori === activeView)
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

// ---------- render ----------
const app = document.querySelector('#app')

function cardHtml(fact, { featured = false } = {}) {
  const saved = savedIds.has(fact.id)
  return `
    <article class="card${featured ? ' card-featured' : ''}">
      <div class="card-top">
        <span class="badge">${escapeHtml(fact.kategori)}</span>
        <button
          class="btn-save${saved ? ' is-saved' : ''}"
          data-save="${fact.id}"
          aria-pressed="${saved}"
          title="${saved ? 'Hapus dari simpanan' : 'Simpan fakta ini'}"
        >${saved ? '★ Tersimpan' : '☆ Simpan'}</button>
      </div>
      <h3 class="card-title">${escapeHtml(fact.judul)}</h3>
      <p class="card-text">${escapeHtml(fact.teks)}</p>
      <div class="card-bottom">
        ${fact.sumber ? `<span class="source">Sumber: ${escapeHtml(fact.sumber)}</span>` : '<span></span>'}
        <button class="btn-copy" data-copy="${fact.id}">Salin fakta</button>
      </div>
    </article>
  `
}

function render() {
  const daily = dailyFact()
  const list = visibleFacts()
  const chips = ['semua', ...CATEGORIES, 'tersimpan']

  app.innerHTML = `
    <header class="masthead">
      <p class="kicker">Remike Dev mempersembahkan</p>
      <h1>Fakta Hari Ini</h1>
      <p class="tagline">Satu fakta terkurasi setiap hari — dan arsip fakta mapan yang bisa kamu simpan untuk dibaca lagi kapan saja.</p>
    </header>

    <section class="daily">
      <div class="daily-label">Fakta hari ini · ${todayLabel()}</div>
      ${cardHtml(daily, { featured: true })}
      <div class="daily-actions">
        <button class="btn-random" id="btn-random">🎲 Fakta acak</button>
        <p class="daily-hint" id="random-spot" aria-live="polite"></p>
      </div>
    </section>

    <nav class="filters" aria-label="Filter kategori">
      ${chips
        .map((c) => {
          const label =
            c === 'semua' ? 'Semua' : c === 'tersimpan' ? `★ Tersimpan (${savedIds.size})` : c
          return `<button class="chip${activeView === c ? ' is-active' : ''}" data-view="${c}">${label}</button>`
        })
        .join('')}
    </nav>

    <main class="grid" id="grid">
      ${
        list.length
          ? list.map((f) => cardHtml(f)).join('')
          : `<div class="empty">
               <p class="empty-title">Belum ada fakta tersimpan.</p>
               <p>Tekan tombol <strong>☆ Simpan</strong> pada fakta mana pun — fakta pilihanmu akan berkumpul di sini, siap dibaca lagi kapan saja.</p>
             </div>`
      }
    </main>

    <footer class="footer">
      <p>${FACTS.length} fakta terkurasi dari sumber mapan · Pendamping kanal YouTube <strong>Hamud</strong> · Dibuat oleh Remike Dev</p>
    </footer>
  `

  bindEvents()
}

function bindEvents() {
  app.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeView = btn.dataset.view
      render()
    })
  })

  app.querySelectorAll('[data-save]').forEach((btn) => {
    btn.addEventListener('click', () => toggleSave(btn.dataset.save))
  })

  app.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => copyFact(btn.dataset.copy, btn))
  })

  const randomBtn = app.querySelector('#btn-random')
  if (randomBtn) randomBtn.addEventListener('click', showRandom)
}

function toggleSave(id) {
  if (savedIds.has(id)) savedIds.delete(id)
  else savedIds.add(id)
  persistSaved()
  render()
}

async function copyFact(id, btn) {
  const fact = factById(id)
  if (!fact) return
  const text = `${fact.judul} — ${fact.teks}`
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  const original = btn.textContent
  btn.textContent = 'Tersalin ✓'
  btn.classList.add('is-copied')
  setTimeout(() => {
    btn.textContent = original
    btn.classList.remove('is-copied')
  }, 1600)
}

function showRandom() {
  let fact = FACTS[Math.floor(Math.random() * FACTS.length)]
  if (FACTS.length > 1 && fact.id === dailyFact().id) {
    fact = FACTS[(FACTS.indexOf(fact) + 1) % FACTS.length]
  }
  activeView = fact.kategori
  render()
  const grid = app.querySelector('#grid')
  if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const hint = app.querySelector('#random-spot')
  if (hint) {
    hint.textContent = `Fakta acak untukmu ada di kategori ${fact.kategori} di bawah: “${fact.judul}”.`
  }
}

render()
