/* ══════════════════════════════════════════
THEME TOGGLE

══════════════════════════════════════════ */

const html      = document.documentElement;
const themeBtn  = document.getElementById('theme-btn');
const themeIcon = document.getElementById('theme-icon');

function setTheme(dark) {
  html.classList.toggle('dark', dark);
  themeIcon.className = dark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  localStorage.setItem('ad-theme', dark ? 'dark' : 'light');
}
(function initTheme() {
  const saved = localStorage.getItem('ad-theme');
  setTheme(saved ? saved === 'dark' : true);
})();
themeBtn.addEventListener('click', () => setTheme(!html.classList.contains('dark')));

/* ══════════════════════════════════════════
SMOOTH SCROLL

══════════════════════════════════════════ */

function smoothTo(hash) {
  const el = document.querySelector(hash);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function scrollTo(event, hash) {
  event.preventDefault();
  smoothTo(hash);
}

function drawerNav(event, hash) {
  event.preventDefault();
  closeDrawer();
  setTimeout(() => smoothTo(hash), 340);
}

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const hash = a.getAttribute('href');
    if (hash && hash !== '#') { e.preventDefault(); smoothTo(hash); }
  });
});

/* ══════════════════════════════════════════
DRAWER

══════════════════════════════════════════ */

const drawer  = document.getElementById('drawer');
const overlay = document.getElementById('overlay');

function openDrawer()  { drawer.classList.add('open'); overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeDrawer() { drawer.classList.remove('open'); overlay.classList.remove('open'); document.body.style.overflow = ''; }

document.getElementById('menu-btn').addEventListener('click', openDrawer);
document.getElementById('close-btn').addEventListener('click', closeDrawer);
overlay.addEventListener('click', closeDrawer);

document.querySelectorAll('#drawer a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const hash = a.getAttribute('href');
    if (hash && hash !== '#') {
      e.preventDefault();
      closeDrawer();
      setTimeout(() => smoothTo(hash), 340);
    }
  });
});

/* ══════════════════════════════════════════
HEADER SCROLL + ACTIVE NAV

══════════════════════════════════════════ */

const header   = document.getElementById('header');
const SECTIONS = ['home', 'services', 'founder', 'about', 'contact'];

const desktopLinks = {
  home:     document.getElementById('nav-home'),
  services: document.getElementById('nav-services'),
  founder:  document.getElementById('nav-founder'),
  about:    document.getElementById('nav-about'),
  contact:  document.getElementById('nav-contact'),
};
const drawerLinks = {
  home:     document.getElementById('d-home'),
  services: document.getElementById('d-services'),
  founder:  document.getElementById('d-founder'),
  about:    document.getElementById('d-about'),
  contact:  document.getElementById('d-contact'),
};

function setActive(id) {
  Object.entries(desktopLinks).forEach(([k, el]) => { if (el) el.classList.toggle('active', k === id); });
  Object.entries(drawerLinks).forEach(([k, el]) =>  { if (el) el.classList.toggle('active', k === id); });
}

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
  const wh = window.innerHeight;
  let cur = 'home';
  SECTIONS.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= wh * 0.45) cur = id;
  });
  setActive(cur);

  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < wh - 80) el.classList.add('visible');
  });
}, { passive: true });

setTimeout(() => {
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80) el.classList.add('visible');
  });
}, 100);

/* ══════════════════════════════════════════
TYPING EFFECT

══════════════════════════════════════════ */

const WORDS = [
'Premium Branding & Printing',

'Creative Design Concepts',

'Modern Advertising Agency',

'Your Brand, Our Passion',

'Quality That Speaks Volumes',

];
const typingEl = document.getElementById('typing-text');
let tWord = 0, tText = '', tDel = false;

function tick() {
  const word = WORDS[tWord];
  if (tDel) {
    tText = word.substring(0, tText.length - 1);
    typingEl.textContent = tText;
    if (!tText) { tDel = false; tWord = (tWord + 1) % WORDS.length; setTimeout(tick, 450); return; }
    setTimeout(tick, 30);
  } else {
    tText = word.substring(0, tText.length + 1);
    typingEl.textContent = tText;
    if (tText === word) { setTimeout(() => { tDel = true; tick(); }, 2400); return; }
    setTimeout(tick, 70);
  }
}
setTimeout(tick, 900);

/* ══════════════════════════════════════════
PARTICLE CANVAS

══════════════════════════════════════════ */

(function () {
  const canvas = document.getElementById('particle-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth  || window.innerWidth;
    H = canvas.height = canvas.offsetHeight || window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  function mkP() {
    return {
      x:   Math.random() * W,
      y:   Math.random() * H,
      r:   Math.random() * 1.8 + 0.4,
      dx:  (Math.random() - .5) * .32,
      dy:  (Math.random() - .5) * .32,
      o:   Math.random() * .35 + .07,
      do_: (Math.random() - .5) * .004,
    };
  }
  for (let i = 0; i < 60; i++) particles.push(mkP());

  function draw() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => {
      p.x += p.dx; p.y += p.dy; p.o += p.do_;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
      if (p.o < .05 || p.o > .48) p.do_ *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,30,30,${p.o.toFixed(2)})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();


/* ══════════════════════════════════════════
SERVICES GRID

══════════════════════════════════════════ */

const WA = '94787696426';
function waOpen(msg) { window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank'); }

const SERVICES = [
  { icon: 'fa-pen-nib',          title: 'Design',           desc: 'Logo & graphic design with premium branding style.',                                                       img: 'download.jpg',          type: 'select',   options: ['Logo Design', 'Graphic Design'],                                     msgFn: v => `Hello Arrow Digital,\n\nI need ${v} service.\n\nPlease send price & details.` },
  { icon: 'fa-panorama',         title: 'Digital Printing',  desc: 'Creative Synthetic Banner, Flex Banner & PVC Stickers for your business branding.',                       img: 'download (1).jpg',      type: 'select',   options: ['Synthetic Banner', 'Flex Banner', 'PVC Stickers'],                  msgFn: v => `Hello Arrow Digital,\n\nI need ${v}.\n\nPlease send price & details.` },
  { icon: 'fa-address-card',     title: 'Corporate ID Cards',  desc: 'Professional Corporate ID card printing with modern quality design.',                                               img: 'idcards.jpg',           type: 'direct',   href: `https://wa.me/${WA}?text=Hi%20I%20Need%20ID%20Cards` },
  { icon: 'fa-gift',             title: 'Promotion Items',   desc: 'Customize mugs, t-shirts, caps, plates & key tags.',                                                      img: 'idcard.png',            type: 'select',   options: ['Mug', 'T-Shirt', 'Cap', 'Plate', 'Key Tag'],                       msgFn: v => `Hello Arrow Digital,\n\nI need ${v}.\n\nPlease send price & details.` },
  { icon: 'fa-calendar-days',    title: 'Calendars',         desc: 'Board Calendars, Monthly Sheet Calendars, 3-month Calendars & small calendars with custom finishing.',    img: 'Calendar.jpg',          type: 'calendar' },
  { icon: 'fa-calendar-check',   title: 'Table Calendars',   desc: '2 Colour & 4 Colour Table Calendars with custom finishing.',                                              img: 'table calender.png',    type: 'select',   options: ['2 Colour Table Calendars', '4 Colour Table Calendars'],           msgFn: v => `Hello Arrow Digital,\n\nI need ${v}.\n\nPlease send price & details.` },
  { icon: 'fa-book-open',        title: 'Note Book',         desc: 'Custom notebook printing solutions for business promotion.',                                              img: 'Spiral Note Book.png',  type: 'direct',   href: `https://wa.me/${WA}?text=Hello%20I%20would%20like%20info%20about%20Custom%20Notebook%20Printing.` },
  { icon: 'fa-file-invoice',     title: 'Corporate Stationary',desc: 'Professional Corporate Stationary for business.',                                                                    img: 'BILL-BOOKS-02.jpg',     type: 'select',   options: ['Bill Book', 'Letterhead', 'Envelopes', 'Leaflet', 'Memos'],       msgFn: v => `Hello Arrow Digital,\n\nI need ${v}.\n\nPlease send price & details.` },
  { icon: 'fa-envelope-open-text',title: 'Cards Printing',   desc: 'Business Cards, Wedding Cards, Thank You Cards & custom invitation card designs.',                       img: 'business.jpg',          type: 'select',   options: ['Business Card', 'Thank You Card', 'Wedding Card', 'Invitation Card', 'Birthday Card'], msgFn: v => `Hello Arrow Digital,\n\nI need ${v}.\n\nPlease send price & details.` },
  { icon: 'fa-bullhorn',         title: 'Advertising',       desc: 'Creative digital advertising boards for your company.',                                                   img: 'Advertising.jpg',       type: 'direct',   href: `https://wa.me/${WA}?text=Hi%20I%20Need%20Advertising` },
  { icon: 'fa-box',              title: 'Box Packaging',     desc: 'Premium custom packaging box solutions for your brand.',                                                  img: 'box.jpg',               type: 'select',   options: ['Product Box', 'Gift Box', 'Cake Box', 'Food Box'],                 msgFn: v => `Hello Arrow Digital,\n\nI need ${v} packaging.\n\nPlease send price & details.` },
  { icon: 'fa-bag-shopping',     title: 'Code Handle Bags',  desc: 'Premium custom printed code handle bag solutions.',                                                       img: 'codehandlebag.png',     type: 'direct',   href: `https://wa.me/${WA}?text=Hi%20I%20Need%20Code%20Handle%20Bags` },
  { icon: 'fa-cart-shopping',    title: 'Bag Printing',      desc: 'HDPE, LDPE & Non Woven custom printed bag solutions for all needs.',                                     img: 'Non-Woven Bag.png',     type: 'select',   options: ['HDPE Bags', 'LDPE Bags', 'Non Woven Bags'],                        msgFn: v => `Hello Arrow Digital,\n\nI need ${v} printing.\n\nPlease send price & details.` },
  { icon: 'fa-print',            title: 'Printing',  desc: 'High-quality off-set & screen printing with premium finishing & results.',                                        img: 'printing.png',          type: 'select',   options: ['Off-Set Printing', 'Screen Printing'],                             msgFn: v => `Hello Arrow Digital,\n\nI need ${v} printing.\n\nPlease send price & details.` },
];

(function buildServices() {
  const grid = document.getElementById('services-grid');

  SERVICES.forEach((s, idx) => {
    const card = document.createElement('div');
    card.className = 'svc-card reveal';
    card.style.transitionDelay = (idx % 4 * 90) + 'ms';

    const uid = 'svc_' + idx;
    let actionHTML = '';

    if (s.type === 'direct') {
      actionHTML = `<a href="${s.href}" target="_blank" class="query-btn"><i class="fa-brands fa-whatsapp"></i> Query Now</a>`;
    } else if (s.type === 'select') {
      const opts = s.options.map(o => `<option value="${o}">${o}</option>`).join('');
      actionHTML = `<div class="svc-select-wrap">
        <select id="${uid}_sel" class="service-select"><option value="">— Select Type —</option>${opts}</select>
        <p class="err-msg" id="${uid}_err">Please select an option</p>
        <button class="query-btn" onclick="svcSend('${uid}',${idx})"><i class="fa-brands fa-whatsapp"></i> Query Now</button>
      </div>`;
    } else if (s.type === 'calendar') {
      actionHTML = `<div class="svc-select-wrap">
        <select id="${uid}_type" class="service-select"><option value="">— Calendar Type —</option><option>Board Calendar</option><option>Monthly Sheet Calendar</option><option>3 Month Calendar</option><option>Small Calendar</option></select>
        <select id="${uid}_fin" class="service-select"><option value="">— Finishing —</option><option>Sheet Only</option><option>Full Finishing</option></select>
        <p class="err-msg" id="${uid}_err">Please fill all fields</p>
        <button class="query-btn" id="${uid}_btn" onclick="calSend('${uid}')"><i class="fa-brands fa-whatsapp"></i> Query Now</button>
      </div>`;
    }

    card.innerHTML = `
      <div class="svc-img">
        <img src="${s.img}" alt="${s.title}" loading="lazy" onerror="this.classList.add('img-hidden')"/>
        <div class="svc-img-overlay"></div>
        <div class="svc-icon"><i class="fa-solid ${s.icon}"></i></div>
      </div>
      <div class="svc-body">
        <div class="svc-title">${s.title}</div>
        <div class="svc-desc">${s.desc}</div>
        <div class="svc-action">${actionHTML}</div>
      </div>`;
    grid.appendChild(card);

    if (s.type === 'calendar') {
      setTimeout(() => {
        const typeEl = document.getElementById(uid + '_type');
        const finEl  = document.getElementById(uid + '_fin');
        if (!typeEl || !finEl) return;
        function updateCalUI() {
          finEl.style.display = typeEl.value === 'Table Calendar' ? 'none' : '';
        }
        updateCalUI();
        typeEl.addEventListener('change', updateCalUI);
      }, 150);
    }
  });

  setTimeout(() => {
    document.querySelectorAll('.svc-card.reveal').forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight - 50) el.classList.add('visible');
    });
  }, 120);

  function centerLastRow() {
    const cols  = window.innerWidth >= 1024 ? 4 : window.innerWidth >= 520 ? 2 : 1;
    const cards = Array.from(grid.querySelectorAll('.svc-card'));
    cards.forEach(c => { c.style.gridColumnStart = ''; });
    if (cols <= 1) return;
    const rem = cards.length % cols;
    if (!rem) return;
    const start = Math.floor((cols - rem) / 2) + 1;
    cards.slice(-rem).forEach((c, i) => { c.style.gridColumnStart = start + i; });
  }
  setTimeout(centerLastRow, 250);
  window.addEventListener('resize', () => setTimeout(centerLastRow, 150), { passive: true });
})();

function svcSend(uid, idx) {
  const sel = document.getElementById(uid + '_sel');
  const err = document.getElementById(uid + '_err');
  if (!sel || !sel.value) { if (err) err.style.display = 'block'; return; }
  if (err) err.style.display = 'none';
  waOpen(SERVICES[idx].msgFn(sel.value));
}

function calSend(uid) {
  const typeEl = document.getElementById(uid + '_type');
  const finEl  = document.getElementById(uid + '_fin');
  const err    = document.getElementById(uid + '_err');
  const type   = typeEl ? typeEl.value : '';
  const finish = finEl  ? finEl.value  : '';
  if (!type) { if (err) err.style.display = 'block'; return; }
  if (type !== 'Table Calendar' && !finish) { if (err) err.style.display = 'block'; return; }
  if (err) err.style.display = 'none';
  waOpen(type === 'Table Calendar'
    ? `Hello Arrow Digital,\n\nI need ${type}.\n\nPlease send price & details.`
    : `Hello Arrow Digital,\n\nI need ${type} Calendar with ${finish} finishing.\n\nPlease send price & details.`
  );
}

/* ══════════════════════════════════════════
INTERSECTION OBSERVER (reveal)

══════════════════════════════════════════ */

const ro = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); }
  });
}, { threshold: 0.07 });
document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

/* ══════════════════════════════════════════
HERO MOUSE PARALLAX

══════════════════════════════════════════ */

const heroLogo = document.getElementById('hero-logo');
if (heroLogo) {
  document.addEventListener('mousemove', e => {
    const x = (window.innerWidth  / 2 - e.clientX) / 30;
    const y = (window.innerHeight / 2 - e.clientY) / 30;
    heroLogo.style.setProperty('--mx', `${x}deg`);
    heroLogo.style.setProperty('--my', `${y}deg`);
  }, { passive: true });
}

// Services list — ticker
const ITEMS = [
  'Logo Design', 'Business Cards', 'Banner Design', 'Corporate ID Cards',
  'Gift Items', 'Calendars', 'Note Books', 'Bill Books',
  'Cards Printing', 'Advertising', 'Box Packaging', 'Bag Printing',
  'Screen Printing', 'Code Handle Bags'
];

const ticker = document.getElementById('ticker');
const tickerWrap = ticker?.closest('.ticker-wrap');

if (ticker && tickerWrap) {
  const baseHTML = ITEMS.map(s =>
    `<span class="ticker-item"><span class="ticker-dot"></span>${s}</span>`
  ).join('');

  const initTicker = () => {
    ticker.innerHTML = baseHTML + baseHTML;

    while (ticker.scrollWidth < tickerWrap.offsetWidth * 2) {
      ticker.innerHTML += baseHTML;
    }

    const halfWidth = Math.round(ticker.scrollWidth / 2);
    const duration = Math.min(60, Math.max(24, Math.round(halfWidth / 100)));

    ticker.style.setProperty('--ticker-duration', `${duration}s`);
    ticker.style.setProperty('--ticker-translate', `${halfWidth}px`);
  };

  window.addEventListener('load', initTicker);
  window.addEventListener('resize', () => {
    initTicker();
  });
}
