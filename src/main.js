import './style.css'

const GH_ICON = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>`

const BRAND_MARK = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="10" width="20" height="16" fill="none" stroke="#7A2E2B" stroke-width="2"/><line x1="6" y1="6" x2="26" y2="6" stroke="#7A2E2B" stroke-width="2"/><line x1="16" y1="10" x2="16" y2="26" stroke="#7A2E2B" stroke-width="1.5"/><line x1="10" y1="10" x2="10" y2="26" stroke="#7A2E2B" stroke-width="1.5"/><line x1="22" y1="10" x2="22" y2="26" stroke="#7A2E2B" stroke-width="1.5"/></svg>`

export function renderHeader(activeKey) {
  const el = document.getElementById('siteHeader')
  if (!el) return

  const links = [
    { href: './practice.html', label: 'Practice', key: 'practice' },
    { href: './people.html', label: 'People', key: 'people' },
    { href: './index.html#approach', label: 'Approach', key: 'approach' },
    { href: './contact.html', label: 'Contact', key: 'contact' }
  ].map(l => `<a href="${l.href}" ${l.key === activeKey ? 'aria-current="page"' : ''}>${l.label}</a>`).join('')

  el.innerHTML = `
    <div class="header-inner">
      <a class="brand" href="./index.html" aria-label="Halvorsen & Voss home">
        <span class="brand-mark">${BRAND_MARK}</span>
        Halvorsen &amp; Voss
      </a>
      <nav class="primary-nav" id="primaryNav" aria-label="Primary">
        ${links}
        <a class="nav-cta" href="./contact.html">New matter</a>
      </nav>
      <button class="menu-btn" id="menuBtn" aria-label="Toggle menu" aria-expanded="false" aria-controls="primaryNav">
        <span></span><span></span><span></span>
      </button>
    </div>
  `

  const btn = document.getElementById('menuBtn')
  const menu = document.getElementById('primaryNav')

  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open')
    btn.setAttribute('aria-expanded', open)
    document.body.style.overflow = open ? 'hidden' : ''
  })

  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open')
    btn.setAttribute('aria-expanded', 'false')
    document.body.style.overflow = ''
  }))

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open')
      btn.setAttribute('aria-expanded', 'false')
      document.body.style.overflow = ''
      btn.focus()
    }
  })
}

export function renderFooter() {
  const el = document.getElementById('siteFooter')
  if (!el) return

  el.innerHTML = `
    <div class="footer-grid">
      <div>
        <p class="footer-brand">Halvorsen &amp; Voss</p>
        <p class="footer-desc">Advokatfirma practising commercial, maritime, and dispute resolution law in Bergen since 1947.</p>
      </div>
      <div class="footer-col">
        <h4>Practice</h4>
        <ul>
          <li><a href="./practice.html">Commercial law</a></li>
          <li><a href="./practice.html">Maritime law</a></li>
          <li><a href="./practice.html">Disputes</a></li>
          <li><a href="./practice.html">Employment</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Firm</h4>
        <ul>
          <li><a href="./people.html">People</a></li>
          <li><a href="./index.html#approach">Approach</a></li>
          <li><a href="./contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Office</h4>
        <address class="footer-address">
          Strandkaien 9<br />
          5013 Bergen<br />
          Norway<br />
          <a href="mailto:post@hv-advokater.no">post@hv-advokater.no</a>
        </address>
      </div>
    </div>
    <div class="footer-bottom">
      <span class="footer-copy">© 2026 Halvorsen &amp; Voss Advokatfirma DA · Org. 987 432 110</span>
      <a class="gh-link" href="https://github.com/temidayoxyz/halvorsen-voss" target="_blank" rel="noopener noreferrer" aria-label="Halvorsen & Voss on GitHub">
        ${GH_ICON} temidayoxyz/halvorsen-voss
      </a>
    </div>
  `
}

export function initReveal() {
  const els = document.querySelectorAll('.rv')
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('in'))
    return
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in')
        obs.unobserve(entry.target)
      }
    })
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' })
  els.forEach(el => obs.observe(el))
}

export function initForm() {
  const form = document.getElementById('contactForm')
  if (!form) return
  form.addEventListener('submit', e => {
    e.preventDefault()
    const btn = form.querySelector('.btn-solid')
    const note = form.querySelector('.form-note')
    btn.textContent = 'Message sent'
    btn.disabled = true
    note.textContent = 'Thank you. A partner will read your message within two working days.'
    form.reset()
  })
}
