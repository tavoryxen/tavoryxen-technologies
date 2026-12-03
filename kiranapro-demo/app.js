/* ================= Kirana Pro – App Logic ================= */
'use strict';

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad = n => String(n).padStart(2, '0');
const ymd = d => { d = new Date(d); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const todayStr = () => ymd(new Date());
const fmt = n => '₹' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });
const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dShow = d => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
const tShow = d => new Date(d).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
const daysBetween = (a, b) => Math.round((new Date(ymd(b)) - new Date(ymd(a))) / 86400000);
const COLORS = ['#0f766e', '#f59e0b', '#3b82f6', '#ec4899', '#8b5cf6', '#ef4444', '#16a34a', '#f97316'];
const colorFor = s => COLORS[[...String(s)].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];
const CAT_EMO = {
  'Aata/Chawal': '🌾',
  'Dal/Pulses': '🫘',
  'Tel/Ghee': '🛢️',
  'Masale': '🌶️',
  'Snacks': '🍪',
  'Drinks': '🥤',
  'Dairy': '🥛',
  'Sabun/Safai': '🧼',
  'Personal Care': '🧴',
  'Chai/Coffee': '☕',
  'Biscuits': '🍘',
  'Clothing': '👕',
  'Footwear': '👟',
  'Electronics': '📱',
  'Mobile Accessories': '🎧',
  'Medical': '💊',
  'Cosmetics': '💄',
  'Hardware': '🔧',
  'Stationery': '📚',
  'Furniture': '🪑',
  'Toys': '🧸',
  'Other': '📦'
};
const emo = cat => CAT_EMO[cat] || '📦';

/* ---------- Storage ---------- */
const KEY = 'kiranaPro_web_demo_v1';
const DEMO_MODE = true;
let S;
function blank() {
  return {
    settings: { name: 'Sharma Kirana Store', type: 'Kirana', owner: '', phone: '', addr: '', gst: '', upi: '', limit: 5000, min: 5, billNo: 1001 },
    products: [], customers: [], ctx: [], suppliers: [], stx: [], purchases: [], sales: [], expenses: [], held: [],
    demoMeta: { productsAdded: 0, billsCreated: 0 }
  };
}
function load() {
  try { S = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { S = null; }
  if (!S) { S = blank(); seedDemo(); save(); }
  S = Object.assign(blank(), S);
  S.demoMeta = Object.assign({ productsAdded: 0, billsCreated: 0 }, S.demoMeta || {});
}
function save() {
  try { sessionStorage.setItem(KEY, JSON.stringify(S)); }
  catch (e) { toast('Demo session storage full hai', 'err'); }
}
function updateDemoStatus() {
  const el = $('#demoUsage');
  if (el) el.textContent = `Naye Products: ${S.demoMeta.productsAdded}/5  •  Naye Bills: ${S.demoMeta.billsCreated}/3`;
}

/* ---------- Demo data ---------- */
function seedDemo() {
  const P = (name, cat, unit, buy, sell, stock, gst = 5, expDays = null, bc = '') => ({
    id: uid(), name, cat, unit, buy, sell, mrp: sell, stock, min: S.settings.min, gst,
    expiry: expDays === null ? '' : ymd(Date.now() + expDays * 86400000), barcode: bc
  });
  S.products = [
    P('Aashirvaad Aata 5kg', 'Aata/Chawal', 'pcs', 215, 245, 18, 5, 120, '8901725181222'),
    P('Basmati Chawal', 'Aata/Chawal', 'kg', 78, 95, 40, 5),
    P('Sona Masoori Chawal', 'Aata/Chawal', 'kg', 48, 58, 3, 5),
    P('Toor Dal', 'Dal/Pulses', 'kg', 128, 150, 22, 5),
    P('Moong Dal', 'Dal/Pulses', 'kg', 105, 125, 4, 5),
    P('Chana Dal', 'Dal/Pulses', 'kg', 82, 98, 15, 5),
    P('Fortune Sunflower Oil 1L', 'Tel/Ghee', 'pcs', 142, 160, 25, 5, 200),
    P('Amul Ghee 500ml', 'Tel/Ghee', 'pcs', 285, 315, 8, 12, 150),
    P('Tata Namak 1kg', 'Masale', 'pcs', 24, 28, 50, 0, 400, '8904043901015'),
    P('Haldi Powder 100g', 'Masale', 'pcs', 28, 35, 30, 5, 250),
    P('MDH Garam Masala', 'Masale', 'pcs', 72, 85, 2, 5, 300),
    P('Lays Classic', 'Snacks', 'pcs', 17, 20, 60, 12, 20),
    P('Kurkure', 'Snacks', 'pcs', 17, 20, 45, 12, 12),
    P('Parle-G', 'Biscuits', 'pcs', 8.5, 10, 120, 18, 90, '8901719110016'),
    P('Good Day Cashew', 'Biscuits', 'pcs', 26, 30, 0, 18, 60),
    P('Coca Cola 750ml', 'Drinks', 'pcs', 34, 40, 24, 28, 75),
    P('Frooti 600ml', 'Drinks', 'pcs', 26, 30, 18, 12, 6),
    P('Amul Taaza Doodh 500ml', 'Dairy', 'pcs', 26, 28, 20, 0, 1),
    P('Amul Butter 100g', 'Dairy', 'pcs', 54, 60, 10, 12, -2),
    P('Surf Excel 1kg', 'Sabun/Safai', 'pcs', 128, 145, 14, 18),
    P('Vim Bar', 'Sabun/Safai', 'pcs', 9, 10, 40, 18),
    P('Lifebuoy Sabun', 'Personal Care', 'pcs', 32, 38, 3, 18, 500),
    P('Colgate 200g', 'Personal Care', 'pcs', 98, 112, 16, 18, 365),
    P('Tata Tea Premium 250g', 'Chai/Coffee', 'pcs', 118, 135, 20, 5, 270),
    P('Cheeni (Sugar)', 'Other', 'kg', 40, 46, 55, 5)
  ];
  const C = (name, phone, limit) => ({ id: uid(), name, phone, addr: '', limit, created: Date.now() });
  S.customers = [C('Ramesh Gupta', '9876543210', 5000), C('Sunita Devi', '9812345678', 3000), C('Mohd. Irfan', '9988776655', 8000), C('Priya Verma', '9123456780', 2000), C('Rajesh (Chai wale)', '9000011111', 4000)];
  const now = Date.now();
  const tx = (ci, type, amt, dAgo, note) => S.ctx.push({ id: uid(), cid: S.customers[ci].id, type, amt, note, date: now - dAgo * 86400000 });
  tx(0, 'gave', 2450, 40, 'Mahine ka saman'); tx(0, 'got', 1000, 20, 'Cash');
  tx(1, 'gave', 860, 5, 'Dal, chawal'); tx(2, 'gave', 3200, 12, 'Party order'); tx(2, 'got', 1200, 3, 'UPI');
  tx(3, 'gave', 2350, 2, 'Saman'); tx(4, 'gave', 540, 1, 'Doodh, cheeni');
  const Sp = (name, phone, items) => ({ id: uid(), name, phone, items });
  S.suppliers = [Sp('Agarwal Traders', '9811122233', 'Aata, Dal, Chawal'), Sp('HUL Distributor', '9822233344', 'Sabun, Surf'), Sp('Pepsi/Coke Agency', '9833344455', 'Cold drinks, Snacks')];
  S.stx.push({ id: uid(), sid: S.suppliers[0].id, type: 'purchase', amt: 18500, note: 'Mahine ka maal', date: now - 10 * 86400000 });
  S.stx.push({ id: uid(), sid: S.suppliers[0].id, type: 'paid', amt: 12000, note: 'Cash', date: now - 10 * 86400000 });
  S.stx.push({ id: uid(), sid: S.suppliers[1].id, type: 'purchase', amt: 6400, note: 'Surf, Vim', date: now - 6 * 86400000 });
  // Sales for last 7 days
  const modes = ['Cash', 'Cash', 'Cash', 'UPI', 'UPI', 'Card'];
  for (let d = 6; d >= 0; d--) {
    const n = 4 + Math.floor(Math.random() * 6);
    for (let i = 0; i < n; i++) {
      const items = [];
      const k = 1 + Math.floor(Math.random() * 4);
      for (let j = 0; j < k; j++) {
        const p = S.products[Math.floor(Math.random() * S.products.length)];
        if (items.find(x => x.pid === p.id)) continue;
        items.push({ pid: p.id, name: p.name, qty: 1 + Math.floor(Math.random() * 3), price: p.sell, buy: p.buy, gst: p.gst, unit: p.unit });
      }
      const t = new Date(now - d * 86400000); t.setHours(8 + Math.floor(Math.random() * 13), Math.floor(Math.random() * 60));
      if (t > new Date()) t.setTime(Date.now() - (i + 1) * 600000);
      makeSale(items, 0, modes[Math.floor(Math.random() * modes.length)], null, t.getTime(), false);
    }
  }
  const E = (cat, amt, dAgo, note) => S.expenses.push({ id: uid(), cat, amt, date: ymd(now - dAgo * 86400000), note });
  E('Bijli Bill', 1450, 8, 'Mahine ka bill'); E('Chai-Paani', 120, 1, ''); E('Transport', 350, 3, 'Maal laane ka auto'); E('Packing Material', 400, 5, 'Polythene');
}

/* ---------- Calculations ---------- */
const custBal = cid => S.ctx.filter(t => t.cid === cid).reduce((a, t) => a + (t.type === 'gave' ? t.amt : -t.amt), 0);
const supDue = sid => S.stx.filter(t => t.sid === sid).reduce((a, t) => a + (t.type === 'purchase' ? t.amt : -t.amt), 0);
const lastCtx = cid => S.ctx.filter(t => t.cid === cid).sort((a, b) => b.date - a.date)[0];
const oldestUnpaidDays = cid => { const g = S.ctx.filter(t => t.cid === cid && t.type === 'gave').sort((a, b) => a.date - b.date)[0]; return g ? daysBetween(g.date, Date.now()) : 0; };
const prodById = id => S.products.find(p => p.id === id);
const isLow = p => p.stock > 0 && p.stock <= (p.min ?? S.settings.min);
const expDays = p => p.expiry ? daysBetween(Date.now(), p.expiry) : null;
const salesIn = (from, to) => S.sales.filter(s => !s.returned && ymd(s.date) >= from && ymd(s.date) <= to);

function makeSale(items, disc, mode, cid, date = Date.now(), touchStock = true) {
  const sub = r2(items.reduce((a, i) => a + i.qty * i.price, 0));
  const total = r2(Math.max(0, sub - disc));
  const ratio = sub ? total / sub : 0;
  const gst = r2(items.reduce((a, i) => { const amt = i.qty * i.price * ratio; return a + (amt - amt / (1 + (i.gst || 0) / 100)); }, 0));
  const cost = items.reduce((a, i) => a + i.qty * (i.buy || 0), 0);
  const cust = S.customers.find(c => c.id === cid);
  const sale = { id: uid(), no: S.settings.billNo++, date, cid: cid || null, cname: cust ? cust.name : 'Walk-in', items: items.map(i => ({ ...i })), sub, disc, total, gst, profit: r2(total - cost), mode, returned: false };
  S.sales.push(sale);
  if (touchStock) items.forEach(i => { const p = prodById(i.pid); if (p) p.stock = r2(p.stock - i.qty); });
  if (mode === 'Udhaar' && cid) S.ctx.push({ id: uid(), cid, type: 'gave', amt: total, note: 'Bill #' + sale.no, date, billId: sale.id });
  return sale;
}

/* ---------- UI: toast, modal, ripple, countUp ---------- */
function toast(msg, type = 'ok') {
  const t = document.createElement('div');
  t.className = 'toast';
  t.style.setProperty('--c', { ok: '#16a34a', err: '#ef4444', warn: '#f97316', info: '#3b82f6' }[type]);
  t.textContent = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 350); }, 2600);
}
function openModal(title, html, wide = false) {
  $('#modalTitle').textContent = title;
  $('#modalBody').innerHTML = html;
  $('#modal').classList.toggle('wide', wide);
  $('#modalBg').classList.add('show');
  setTimeout(() => { const f = $('#modalBody input:not([type=hidden]), #modalBody select'); f && f.focus(); }, 300);
}
function closeModal() { $('#modalBg').classList.remove('show'); }
document.addEventListener('click', e => {
  const b = e.target.closest('.btn, .pm');
  if (!b) return;
  const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height);
  const sp = document.createElement('span');
  sp.className = 'ripple';
  sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  b.appendChild(sp); setTimeout(() => sp.remove(), 600);
});
function countUp(el, val, money = true) {
  const start = performance.now(), dur = 900;
  const step = now => {
    const p = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - p, 3);
    el.textContent = money ? fmt(Math.round(val * e)) : Math.round(val * e);
    if (p < 1) requestAnimationFrame(step); else el.textContent = money ? fmt(val) : val;
  };
  requestAnimationFrame(step);
}
function statCards(container, arr) {
  container.innerHTML = arr.map((s, i) => `
    <div class="stat" style="--c:${s.c};animation-delay:${i * 70}ms">
      <div class="s-ico">${s.ico}</div>
      <div class="s-lbl">${s.lbl}</div>
      <div class="s-val" data-v="${s.val}" data-m="${s.money !== false}">0</div>
      ${s.sub ? `<div class="s-sub">${s.sub}</div>` : ''}
    </div>`).join('');
  container.querySelectorAll('.s-val').forEach(el => countUp(el, +el.dataset.v, el.dataset.m === 'true'));
}
const emptyBox = (ico, msg) => `<div class="empty"><span class="e-ico">${ico}</span>${msg}</div>`;
const waLink = (phone, text) => { let p = String(phone || '').replace(/\D/g, ''); if (p.length === 10) p = '91' + p; return `https://wa.me/${p}?text=${encodeURIComponent(text)}`; };

/* ---------- Router ---------- */
const TITLES = { dashboard: 'Dashboard', billing: 'Billing (POS)', inventory: 'Stock / Maal', khata: 'Udhaar Khata', suppliers: 'Supplier / Kharid', expenses: 'Kharcha', reports: 'Reports & Galla', settings: 'Settings' };
const RENDER = {};
let current = 'dashboard';
function go(page) {
  current = page;
  $$('.nav-item, .bottom-nav a').forEach(a => a.classList.toggle('active', a.dataset.page === page));
  $$('.page').forEach(p => p.classList.remove('active'));
  $('#page-' + page).classList.add('active');
  $('#pageTitle').textContent = TITLES[page];
  $('#sidebar').classList.remove('open');
  RENDER[page] && RENDER[page]();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function refreshBadges() {
  const n = S.products.filter(p => p.stock <= (p.min ?? S.settings.min)).length;
  $('#lowBadge').textContent = n || '';
  $('#brandName').textContent = S.settings.name || 'Kirana Pro';
}

/* ================= DASHBOARD ================= */
RENDER.dashboard = () => {
  const t = todayStr(), mStart = t.slice(0, 8) + '01';
  const tS = salesIn(t, t), mS = salesIn(mStart, t);
  const udhaar = S.customers.reduce((a, c) => a + Math.max(0, custBal(c.id)), 0);
  const stockVal = S.products.reduce((a, p) => a + Math.max(0, p.stock) * p.buy, 0);
  statCards($('#statCards'), [
    { ico: '💰', lbl: 'Aaj ki bikri', val: r2(tS.reduce((a, s) => a + s.total, 0)), sub: tS.length + ' bills', c: '#0f766e' },
    { ico: '📈', lbl: 'Aaj ka munafa', val: r2(tS.reduce((a, s) => a + s.profit, 0)), sub: 'Bikri − kharid', c: '#16a34a' },
    { ico: '🗓️', lbl: 'Is mahine bikri', val: r2(mS.reduce((a, s) => a + s.total, 0)), sub: mS.length + ' bills', c: '#3b82f6' },
    { ico: '📒', lbl: 'Total udhaar baaki', val: r2(udhaar), sub: S.customers.filter(c => custBal(c.id) > 0).length + ' grahak', c: '#ef4444' },
    { ico: '📦', lbl: 'Stock ki keemat', val: r2(stockVal), sub: S.products.length + ' products', c: '#f59e0b' }
  ]);
  // Alerts
  const al = [];
  S.products.forEach(p => {
    const ed = expDays(p);
    if (p.expiry && ed < 0) al.push({ c: '#ef4444', t: `⛔ <b>${esc(p.name)}</b> expire ho chuka hai – counter se hatayein`, a: p.id });
    else if (p.expiry && ed <= 7) al.push({ c: '#f97316', t: `⏳ <b>${esc(p.name)}</b> ${ed} din mein expire – discount dekar bechein`, a: p.id });
    if (p.stock <= 0) al.push({ c: '#ef4444', t: `🚫 <b>${esc(p.name)}</b> ka stock khatam`, a: p.id });
    else if (isLow(p)) al.push({ c: '#f59e0b', t: `📉 <b>${esc(p.name)}</b> sirf ${p.stock} ${p.unit} bacha`, a: p.id });
  });
  S.customers.forEach(c => {
    const b = custBal(c.id), lim = c.limit || S.settings.limit;
    if (b > lim) al.push({ c: '#8b5cf6', t: `👤 <b>${esc(c.name)}</b> ka udhaar limit se zyada (${fmt(b)})`, cid: c.id });
    else if (b > 0 && oldestUnpaidDays(c.id) > 30) al.push({ c: '#3b82f6', t: `🔔 <b>${esc(c.name)}</b> ka udhaar 30+ din purana`, cid: c.id });
  });
  $('#alertList').innerHTML = al.length ? al.slice(0, 25).map((x, i) => `<div class="al" style="--c:${x.c};animation-delay:${i * 40}ms">${x.t}${x.cid ? `<button class="btn btn-ghost sm al-act" onclick="openLedger('${x.cid}')">Khata</button>` : ''}</div>`).join('') : emptyBox('✅', 'Sab theek hai! Koi alert nahi.');
  // Recent bills
  const rb = [...S.sales].sort((a, b) => b.date - a.date).slice(0, 6);
  $('#recentBills').innerHTML = rb.length ? rb.map((s, i) => `<div class="list-item" style="animation-delay:${i * 50}ms"><div><b>#${s.no}</b> · ${esc(s.cname)}<div class="muted" style="font-size:11.5px">${tShow(s.date)} · ${s.mode}${s.returned ? ' · <span class="due">Returned</span>' : ''}</div></div><div class="row gap"><b>${fmt(s.total)}</b><button class="btn btn-ghost sm" onclick="showInvoice('${s.id}')">👁</button></div></div>`).join('') : emptyBox('🧾', 'Abhi koi bill nahi');
  // Top dues
  const td = S.customers.map(c => ({ c, b: custBal(c.id) })).filter(x => x.b > 0).sort((a, b) => b.b - a.b).slice(0, 5);
  $('#topDues').innerHTML = td.length ? td.map((x, i) => `<div class="list-item" style="animation-delay:${i * 50}ms"><div class="row gap"><div class="avatar" style="background:${colorFor(x.c.name)};width:34px;height:34px;font-size:14px">${esc(x.c.name[0])}</div><div>${esc(x.c.name)}<div class="muted" style="font-size:11.5px">${oldestUnpaidDays(x.c.id)} din se</div></div></div><div class="row gap"><b class="due">${fmt(x.b)}</b><a class="btn btn-wa sm" target="_blank" href="${waLink(x.c.phone, reminderText(x.c, x.b))}">WhatsApp</a></div></div>`).join('') : emptyBox('🎉', 'Kisi ka udhaar baaki nahi');
  drawChart();
};

function drawChart() {
  const c = $('#salesChart'); if (!c || !c.offsetParent) return;
  const ctx = c.getContext('2d'), dpr = window.devicePixelRatio || 1;
  const W = c.clientWidth, H = 220;
  c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return ymd(d); });
  const vals = days.map(d => salesIn(d, d).reduce((a, s) => a + s.total, 0));
  $('#weekTotal').textContent = 'Total ' + fmt(vals.reduce((a, b) => a + b, 0));
  const max = Math.max(...vals, 100) * 1.15;
  const css = getComputedStyle(document.body);
  const muted = css.getPropertyValue('--muted').trim(), line = css.getPropertyValue('--line').trim(), text = css.getPropertyValue('--text').trim();
  const pl = 8, pb = 28, pt = 18, cw = (W - pl * 2) / 7, bw = Math.min(42, cw * .55);
  const start = performance.now();
  const frame = now => {
    const p = Math.min(1, (now - start) / 800), e = 1 - Math.pow(1 - p, 3);
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = line; ctx.lineWidth = 1;
    for (let g = 0; g <= 3; g++) { const y = pt + (H - pt - pb) * g / 3; ctx.beginPath(); ctx.moveTo(pl, y); ctx.lineTo(W - pl, y); ctx.stroke(); }
    vals.forEach((v, i) => {
      const bh = (H - pt - pb) * (v / max) * e, x = pl + cw * i + (cw - bw) / 2, y = H - pb - bh;
      const gr = ctx.createLinearGradient(0, y, 0, H - pb);
      const isToday = i === 6;
      gr.addColorStop(0, isToday ? '#f59e0b' : '#14b8a6'); gr.addColorStop(1, isToday ? '#fbbf24' : '#0f766e');
      ctx.fillStyle = gr;
      const r = Math.min(8, bh / 2);
      ctx.beginPath(); ctx.moveTo(x, H - pb); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.lineTo(x + bw - r, y); ctx.quadraticCurveTo(x + bw, y, x + bw, y + r); ctx.lineTo(x + bw, H - pb); ctx.fill();
      ctx.fillStyle = muted; ctx.font = '11px Poppins, sans-serif'; ctx.textAlign = 'center';
      const dn = new Date(days[i]).toLocaleDateString('en-IN', { weekday: 'short' });
      ctx.fillText(isToday ? 'Aaj' : dn, x + bw / 2, H - 8);
      if (p > .6 && v > 0) { ctx.fillStyle = text; ctx.font = '600 10.5px Poppins, sans-serif'; ctx.fillText(v >= 1000 ? (v / 1000).toFixed(1) + 'k' : Math.round(v), x + bw / 2, y - 5); }
    });
    if (p < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/* ================= BILLING ================= */
let cart = [], payMode = 'Cash', posCat = 'Sab';
RENDER.billing = () => {
  const cats = ['Sab', ...new Set(S.products.map(p => p.cat))];
  $('#catChips').innerHTML = cats.map(c => `<button class="chip ${c === posCat ? 'active' : ''}" data-cat="${esc(c)}">${c === 'Sab' ? '🛍️' : emo(c)} ${esc(c)}</button>`).join('');
  fillCustSelect();
  renderProdGrid(); renderCart();
  $('#heldCount').textContent = S.held.length;
  setTimeout(() => $('#posSearch').focus(), 200);
};
function fillCustSelect(sel) {
  const v = sel || $('#billCustomer').value;
  $('#billCustomer').innerHTML = `<option value="">🚶 Walk-in grahak</option>` + S.customers.map(c => `<option value="${c.id}">👤 ${esc(c.name)} ${custBal(c.id) > 0 ? '(baaki ' + fmt(custBal(c.id)) + ')' : ''}</option>`).join('');
  $('#billCustomer').value = v || '';
}
function renderProdGrid() {
  const q = $('#posSearch').value.trim().toLowerCase();
  const list = S.products.filter(p => (posCat === 'Sab' || p.cat === posCat) && (!q || p.name.toLowerCase().includes(q) || (p.barcode || '').includes(q)));
  $('#prodGrid').innerHTML = list.length ? list.map((p, i) => {
    const ed = expDays(p);
    const flag = p.expiry && ed < 0 ? '⛔' : p.expiry && ed <= 7 ? '⏳' : isLow(p) ? '📉' : '';
    return `<div class="prod ${p.stock <= 0 ? 'out' : ''}" data-id="${p.id}" style="animation-delay:${Math.min(i, 20) * 25}ms">
      <span class="p-flag">${flag}</span><div class="p-emo">${emo(p.cat)}</div>
      <div class="p-name">${esc(p.name)}</div><div class="p-price">${fmt(p.sell)}<span class="muted" style="font-weight:400;font-size:11px">/${p.unit}</span></div>
      <div class="p-stock">Stock: ${p.stock} ${p.unit}</div></div>`;
  }).join('') : emptyBox('🔍', 'Koi product nahi mila. <a class="link" onclick="productForm()">＋ Naya jodein</a>');
}
function addToCart(pid, qty) {
  const p = prodById(pid); if (!p) return;
  const ed = expDays(p);
  if (p.expiry && ed < 0 && !confirm(`${p.name} expire ho chuka hai! Fir bhi bechna hai?`)) return;
  const step = ['kg', 'ltr'].includes(p.unit) ? 0.5 : 1;
  const ex = cart.find(i => i.pid === pid);
  const newQty = (ex ? ex.qty : 0) + (qty || step);
  if (newQty > p.stock && !confirm(`${p.name} ka stock sirf ${p.stock} ${p.unit} hai. Fir bhi jodein?`)) return;
  if (ex) ex.qty = r2(newQty);
  else cart.push({ pid, name: p.name, qty: qty || step, price: p.sell, buy: p.buy, gst: p.gst, unit: p.unit, cat: p.cat });
  renderCart(pid);
}
function renderCart(bumpId) {
  $('#cart').innerHTML = cart.length ? cart.map((i, idx) => `
    <div class="ci" ${i.pid === bumpId ? 'style="animation:cartIn .35s"' : ''}>
      <div><div class="c-name">${emo(i.cat)} ${esc(i.name)}</div><div class="c-sub">${fmt(i.price)} / ${i.unit}</div></div>
      <div class="qty"><button onclick="chQty(${idx},-1)">−</button><input type="number" step="any" value="${i.qty}" onchange="setQty(${idx},this.value)"><button onclick="chQty(${idx},1)">+</button></div>
      <div class="c-amt">${fmt(i.qty * i.price)}</div>
    </div>`).join('') : emptyBox('🛒', 'Product par click karke bill banayein');
  calcTotals();
}
window.chQty = (idx, d) => { const i = cart[idx]; const step = ['kg', 'ltr'].includes(i.unit) ? 0.5 : 1; i.qty = r2(i.qty + d * step); if (i.qty <= 0) cart.splice(idx, 1); renderCart(); };
window.setQty = (idx, v) => { v = parseFloat(v); if (!v || v <= 0) cart.splice(idx, 1); else cart[idx].qty = r2(v); renderCart(); };
function calcTotals() {
  const sub = cart.reduce((a, i) => a + i.qty * i.price, 0);
  const disc = Math.max(0, parseFloat($('#tDisc').value) || 0);
  const total = Math.max(0, sub - disc), ratio = sub ? total / sub : 0;
  const gst = cart.reduce((a, i) => { const amt = i.qty * i.price * ratio; return a + (amt - amt / (1 + (i.gst || 0) / 100)); }, 0);
  $('#tSub').textContent = fmt(r2(sub)); $('#tGst').textContent = fmt(r2(gst));
  const tt = $('#tTotal'); tt.textContent = fmt(r2(total)); tt.classList.remove('bump'); void tt.offsetWidth; tt.classList.add('bump');
  const given = parseFloat($('#cashGiven').value) || 0;
  $('#changeAmt').textContent = given ? fmt(r2(given - total)) : '₹0';
  $('#changeAmt').style.color = given && given < total ? 'var(--danger)' : '';
  return { sub: r2(sub), disc, total: r2(total) };
}
function setPayMode(m) {
  payMode = m;
  $$('#payModes .pm').forEach(b => b.classList.toggle('active', b.dataset.mode === m));
  $('#cashRow').classList.toggle('hidden', m !== 'Cash'); $('#changeRow').classList.toggle('hidden', m !== 'Cash');
}
function saveBill() {
  if (!cart.length) return toast('Bill khaali hai!', 'warn');
  if (S.demoMeta.billsCreated >= 3) {
    toast('Demo limit poori: sirf 3 naye Bills bana sakte hain', 'warn');
    return;
  }
  const { disc, total } = calcTotals();
  const cid = $('#billCustomer').value || null;
  if (payMode === 'Udhaar') {
    if (!cid) return toast('Udhaar ke liye grahak chunein', 'err');
    const c = S.customers.find(x => x.id === cid), lim = c.limit || S.settings.limit, nb = custBal(cid) + total;
    if (nb > lim && !confirm(`${c.name} ka udhaar limit ${fmt(lim)} se zyada ho jayega (${fmt(nb)}). Fir bhi dein?`)) return;
  }
  if (payMode === 'Cash') { const g = parseFloat($('#cashGiven').value) || 0; if (g && g < total) return toast('Grahak ne kam paise diye hain', 'err'); }
  const sale = makeSale(cart, disc, payMode, cid);
  S.demoMeta.billsCreated++;
  save();
  updateDemoStatus();
  cart = []; $('#tDisc').value = 0; $('#cashGiven').value = '';
  renderCart(); renderProdGrid(); fillCustSelect(); refreshBadges();
  toast(`✔ Bill #${sale.no} save ho gaya – ${fmt(sale.total)}`);
  showInvoice(sale.id);
}
function invoiceHTML(s) {
  const st = S.settings;
  const qr = st.upi && s.mode !== 'Udhaar' ? `<img class="qr" alt="UPI QR" src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(`upi://pay?pa=${st.upi}&pn=${st.name}&am=${s.total}&cu=INR`)}" onerror="this.remove()"><div class="c" style="font-size:11px">Scan karke UPI se bharein</div>` : '';
  return `<div class="invoice">
    <h2>${esc(st.name)}</h2>
    <div class="c">${esc(st.addr)}${st.phone ? '<br>📞 ' + esc(st.phone) : ''}${st.gst ? '<br>GSTIN: ' + esc(st.gst) : ''}</div><hr>
    <div>Bill: <b>#${s.no}</b> <span style="float:right">${tShow(s.date)}</span></div>
    <div>Grahak: ${esc(s.cname)}</div>
    <table><thead><tr><th>Item</th><th class="r">Qty</th><th class="r">Rate</th><th class="r">Amt</th></tr></thead><tbody>
    ${s.items.map(i => `<tr><td>${esc(i.name)}</td><td class="r">${i.qty}</td><td class="r">${i.price}</td><td class="r">${r2(i.qty * i.price)}</td></tr>`).join('')}
    </tbody></table><hr>
    <div>Subtotal <span style="float:right">${fmt(s.sub)}</span></div>
    ${s.disc ? `<div>Discount <span style="float:right">-${fmt(s.disc)}</span></div>` : ''}
    <div style="font-size:15px"><b>TOTAL <span style="float:right">${fmt(s.total)}</span></b></div>
    <div style="font-size:11px">(GST shamil: ${fmt(s.gst)})</div>
    <div>Payment: <b>${s.mode}</b></div>
    ${s.mode === 'Udhaar' && s.cid ? `<div>Kul baaki udhaar: <b>${fmt(custBal(s.cid))}</b></div>` : ''}
    ${s.returned ? '<div class="c"><b>*** RETURNED ***</b></div>' : ''}
    <hr>${qr}<div class="c">🙏 Dhanyavaad, phir padharein!</div></div>`;
}
window.showInvoice = id => {
  const s = S.sales.find(x => x.id === id); if (!s) return;
  const c = S.customers.find(x => x.id === s.cid);
  const text = `🧾 *${S.settings.name}*\nBill #${s.no} | ${tShow(s.date)}\n` + s.items.map(i => `• ${i.name} x${i.qty} = ₹${r2(i.qty * i.price)}`).join('\n') + `\n${s.disc ? 'Discount: -₹' + s.disc + '\n' : ''}*Total: ₹${s.total}* (${s.mode})\nDhanyavaad! 🙏`;
  openModal('Bill #' + s.no, invoiceHTML(s) + `
    <div class="row gap" style="margin-top:14px;flex-wrap:wrap">
      <button class="btn btn-primary grow" onclick="printInvoice('${s.id}')">🖨 Print</button>
      <a class="btn btn-wa grow" target="_blank" href="${waLink(c ? c.phone : '', text)}">📲 WhatsApp</a>
      ${!s.returned ? `<button class="btn btn-ghost" onclick="returnBill('${s.id}')">↩ Return</button>` : ''}
    </div>`);
};
window.printInvoice = id => { const s = S.sales.find(x => x.id === id); $('#printArea').innerHTML = invoiceHTML(s); window.print(); };
window.returnBill = id => {
  const s = S.sales.find(x => x.id === id);
  if (!s || s.returned || !confirm(`Bill #${s.no} return karein? Stock wapas jud jayega.`)) return;
  s.returned = true;
  s.items.forEach(i => { const p = prodById(i.pid); if (p) p.stock = r2(p.stock + i.qty); });
  if (s.mode === 'Udhaar' && s.cid) S.ctx.push({ id: uid(), cid: s.cid, type: 'got', amt: s.total, note: 'Bill #' + s.no + ' return', date: Date.now() });
  save(); closeModal(); toast(`Bill #${s.no} return ho gaya`, 'info'); RENDER[current](); refreshBadges();
};
function holdBill() {
  if (!cart.length) return toast('Hold karne ke liye bill khaali hai', 'warn');
  S.held.push({ id: uid(), cart, cid: $('#billCustomer').value, disc: $('#tDisc').value, date: Date.now() });
  cart = []; $('#tDisc').value = 0; save(); renderCart(); $('#heldCount').textContent = S.held.length;
  toast('Bill hold par rakh diya – agla grahak lijiye', 'info');
}
function showHeld() {
  if (!S.held.length) return toast('Koi held bill nahi', 'info');
  openModal('Hold kiye gaye bills', S.held.map(h => `<div class="list-item"><div>${tShow(h.date)} · ${h.cart.length} items<div class="muted" style="font-size:12px">${esc(h.cart.map(i => i.name).join(', ').slice(0, 60))}</div></div><div class="row gap"><b>${fmt(h.cart.reduce((a, i) => a + i.qty * i.price, 0))}</b><button class="btn btn-primary sm" onclick="resumeHeld('${h.id}')">Kholein</button><button class="btn btn-ghost sm" onclick="dropHeld('${h.id}')">🗑</button></div></div>`).join(''));
}
window.resumeHeld = id => {
  const h = S.held.find(x => x.id === id);
  if (cart.length) holdBill();
  cart = h.cart; S.held = S.held.filter(x => x.id !== id); save();
  fillCustSelect(h.cid); $('#tDisc').value = h.disc || 0; renderCart(); $('#heldCount').textContent = S.held.length; closeModal();
};
window.dropHeld = id => { S.held = S.held.filter(x => x.id !== id); save(); $('#heldCount').textContent = S.held.length; S.held.length ? showHeld() : closeModal(); };

/* ================= INVENTORY ================= */
RENDER.inventory = () => {
  const q = $('#invSearch').value.trim().toLowerCase(), f = $('#invFilter').value;
  let list = S.products.filter(p => !q || p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q) || (p.barcode || '').includes(q));
  if (f === 'low') list = list.filter(p => p.stock <= (p.min ?? S.settings.min));
  if (f === 'out') list = list.filter(p => p.stock <= 0);
  if (f === 'expiring') list = list.filter(p => p.expiry && expDays(p) >= 0 && expDays(p) <= 30);
  if (f === 'expired') list = list.filter(p => p.expiry && expDays(p) < 0);
  const all = S.products;
  $('#invStats').innerHTML = [
    ['Total products', all.length], ['Kam stock', all.filter(isLow).length], ['Khatam', all.filter(p => p.stock <= 0).length],
    ['Expiry 30 din', all.filter(p => p.expiry && expDays(p) >= 0 && expDays(p) <= 30).length], ['Stock value', fmt(all.reduce((a, p) => a + Math.max(0, p.stock) * p.buy, 0))]
  ].map(([l, v], i) => `<div class="ms" style="animation-delay:${i * 60}ms">${l}<b>${v}</b></div>`).join('');
  $('#invBody').innerHTML = list.length ? list.map((p, i) => {
    const m = p.sell ? ((p.sell - p.buy) / p.sell * 100).toFixed(1) : 0, ed = expDays(p);
    const sc = p.stock <= 0 ? '#ef4444' : isLow(p) ? '#f59e0b' : '#16a34a';
    const ec = !p.expiry ? '' : ed < 0 ? `<span class="tag" style="--c:#ef4444">Expired</span>` : ed <= 30 ? `<span class="tag" style="--c:#f97316">${ed} din</span>` : `<span class="muted">${dShow(p.expiry)}</span>`;
    
    return `<tr style="animation-delay:${Math.min(i, 20) * 25}ms"><td>${emo(p.cat)} <b>${esc(p.name)}</b>${p.barcode ? `<div class="muted" style="font-size:11px">${esc(p.barcode)}</div>` : ''}</td><td>${esc(p.cat)}</td><td>${fmt(p.buy)}</td><td>${fmt(p.sell)}</td><td><span class="tag" style="--c:${m < 5 ? '#ef4444' : '#16a34a'}">${m}%</span></td><td><span class="tag" style="--c:${sc}">${p.stock} ${p.unit}</span></td><td>${ec || '—'}</td>
<td><div class="acts">
<button type="button" title="Stock" onclick="stockAdjust('${p.id}')">➕</button>
<button type="button" title="Edit" onclick="productForm('${p.id}')">✏️</button>
<button type="button" title="Delete" onclick="window.delProduct('${p.id}')">🗑</button>
<button type="button" title="Direct Delete" onclick="window.forceDelProduct('${p.id}')">❌</button>
</div></td></tr>`;
  }).join('') : `<tr><td colspan="8">${emptyBox('📦', 'Koi product nahi')}</td></tr>`;
};

window.productForm = id => {
  if (!id && S.demoMeta.productsAdded >= 5) {
    toast('Demo limit poori: sirf 5 naye Products add kar sakte hain', 'warn');
    return;
  }
  const p = id ? prodById(id) : { name: '', cat: '', unit: 'pcs', buy: '', sell: '', mrp: '', stock: '', min: S.settings.min, gst: 5, expiry: '', barcode: '' };
  const cats = [...new Set([...Object.keys(CAT_EMO), ...S.products.map(x => x.cat)])];
  openModal(id ? 'Product edit' : 'Naya product', `
  <form class="form" id="pForm">
    <label>Product ka naam *<input class="input" name="name" required value="${esc(p.name)}"></label>
    <div class="two"><label>Category<input class="input" name="cat" list="catList" value="${esc(p.cat)}" placeholder="Masale, Dairy..."><datalist id="catList">${cats.map(c => `<option>${esc(c)}</option>`).join('')}</datalist></label>
    <label>Unit<select class="input" name="unit">${['pcs', 'kg', 'g', 'mg', 'ltr', 'ml', 'pkt', 'dozen', 'box', 'pair', 'set', 'meter', 'cm', 'feet', 'inch', 'bottle', 'strip', 'roll', 'bag'].map(u => `<option ${u === p.unit ? 'selected' : ''}>${u}</option>`).join('')}</select></label></div>
    <div class="three"><label>Kharid daam *<input class="input" type="number" step="any" name="buy" required value="${p.buy}"></label>
    <label>Bikri daam *<input class="input" type="number" step="any" name="sell" required value="${p.sell}"></label>
    <label>MRP<input class="input" type="number" step="any" name="mrp" value="${p.mrp}"></label></div>
    <div class="three"><label>Stock<input class="input" type="number" step="any" name="stock" value="${p.stock}"></label>
    <label>Min stock alert<input class="input" type="number" step="any" name="min" value="${p.min}"></label>
    <label>GST %<select class="input" name="gst">${[0, 5, 12, 18, 28].map(g => `<option ${g == p.gst ? 'selected' : ''}>${g}</option>`).join('')}</select></label></div>
    <div class="two"><label>Expiry date<input class="input" type="date" name="expiry" value="${p.expiry}"></label>
    <label>Barcode<input class="input" name="barcode" value="${esc(p.barcode)}" placeholder="Scan karein"></label></div>
    <div class="muted" id="marginHint"></div>
    <button class="btn btn-primary">💾 Save</button>
  </form>`);
  const f = $('#pForm');
  const hint = () => { const b = +f.buy.value, s = +f.sell.value; $('#marginHint').innerHTML = b && s ? `Munafa: <b>${fmt(s - b)}</b> (${((s - b) / s * 100).toFixed(1)}%) ${s < b ? '⚠️ Bikri daam kharid se kam hai!' : ''}${f.mrp.value && s > +f.mrp.value ? ' ⚠️ MRP se zyada!' : ''}` : ''; };
  f.oninput = hint; hint();
  f.onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    const obj = { name: d.name.trim(), cat: d.cat.trim() || 'Other', unit: d.unit, buy: +d.buy, sell: +d.sell, mrp: +d.mrp || +d.sell, stock: +d.stock || 0, min: +d.min || 0, gst: +d.gst, expiry: d.expiry, barcode: d.barcode.trim() };
    if (obj.barcode && S.products.some(x => x.barcode === obj.barcode && x.id !== id)) return toast('Yeh barcode pehle se kisi aur product ka hai', 'err');
    if (id) {
      Object.assign(p, obj);
    } else {
      if (S.demoMeta.productsAdded >= 5) {
        toast('Demo limit poori: sirf 5 naye Products add kar sakte hain', 'warn');
        return;
      }
      S.products.push({ id: uid(), ...obj });
      S.demoMeta.productsAdded++;
    }
    save(); closeModal(); toast(id ? 'Product update hua' : 'Naya product juda'); refreshBadges(); updateDemoStatus(); RENDER[current]();
  };
};

window.delProduct = id => {
  const p = prodById(id);
  if (!p) return toast('Product nahi mila', 'err');

  if (confirm(`"${p.name}" delete karein?`)) {
    S.products = S.products.filter(x => x.id !== id);
    save();
    closeModal();
    toast('Product delete hua', 'info');
    refreshBadges();
    RENDER.inventory();
  }
};

window.forceDelProduct = id => {
  const p = S.products.find(x => String(x.id) === String(id));
  if (!p) return alert('Product nahi mila!');

  if (!confirm(`"${p.name}" ko permanently delete karein?`)) return;

  S.products = S.products.filter(x => String(x.id) !== String(id));
  save();
  refreshBadges();
  RENDER.inventory();
  alert('Product delete ho gaya!');
};

window.stockAdjust = id => {
  const p = prodById(id);
  openModal('Stock badlein – ' + p.name, `
  <p class="muted">Abhi stock: <b>${p.stock} ${p.unit}</b></p>
  <form class="form" id="sForm">
    <label>Kya hua?<select class="input" name="type"><option value="add">➕ Maal aaya (jodein)</option><option value="remove">➖ Kharab / tuta / chori (ghatayein)</option><option value="set">🔢 Ginti karke sahi stock set karein</option></select></label>
    <label>Quantity (${p.unit})<input class="input" type="number" step="any" name="qty" required></label>
    <button class="btn btn-primary">Save</button>
  </form>`);
  $('#sForm').onsubmit = e => {
    e.preventDefault(); const t = e.target.type.value, q = +e.target.qty.value;
    p.stock = r2(t === 'add' ? p.stock + q : t === 'remove' ? p.stock - q : q);
    save(); closeModal(); toast(`${p.name}: naya stock ${p.stock} ${p.unit}`); refreshBadges(); RENDER.inventory();
  };
};
function reorderList() {
  const list = S.products.filter(p => p.stock <= (p.min ?? S.settings.min));
  if (!list.length) return toast('Sab products ka stock theek hai 👍', 'info');
  const rows = list.map(p => ({ p, q: Math.max(1, Math.ceil((p.min || S.settings.min) * 3 - p.stock)) }));
  const text = `📝 *Order – ${S.settings.name}*\n` + rows.map(r => `• ${r.p.name} – ${r.q} ${r.p.unit}`).join('\n');
  openModal('📝 Reorder List (kya mangwana hai)', rows.map(r => `<div class="list-item"><div>${emo(r.p.cat)} ${esc(r.p.name)}<div class="muted" style="font-size:11.5px">Abhi ${r.p.stock} ${r.p.unit}</div></div><b>${r.q} ${r.p.unit}</b></div>`).join('') + `
    <div class="row gap" style="margin-top:14px;flex-wrap:wrap">
      <select class="input grow" id="roSup">${S.suppliers.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}<option value="">Bina number ke</option></select>
      <button class="btn btn-wa" id="roSend">📲 WhatsApp par bhejein</button>
      <button class="btn btn-ghost" id="roCopy">📋 Copy</button>
    </div>`);
  $('#roSend').onclick = () => { const s = S.suppliers.find(x => x.id === $('#roSup').value); window.open(waLink(s ? s.phone : '', text), '_blank'); };
  $('#roCopy').onclick = () => navigator.clipboard.writeText(text).then(() => toast('List copy ho gayi'));
}

/* ================= KHATA ================= */
const reminderText = (c, b) => `Namaste ${c.name} ji 🙏\n${S.settings.name} par aapka ${fmt(b)} ka udhaar baaki hai. Kripya jaldi bhugtaan karein.${S.settings.upi ? '\nUPI: ' + S.settings.upi : ''}\nDhanyavaad!`;
RENDER.khata = () => {
  const q = $('#custSearch').value.trim().toLowerCase(), sort = $('#custSort').value;
  let list = S.customers.filter(c => !q || c.name.toLowerCase().includes(q) || (c.phone || '').includes(q)).map(c => ({ c, b: custBal(c.id), d: oldestUnpaidDays(c.id) }));
  list.sort(sort === 'name' ? (a, b) => a.c.name.localeCompare(b.c.name) : sort === 'old' ? (a, b) => (b.b > 0 ? b.d : -1) - (a.b > 0 ? a.d : -1) : (a, b) => b.b - a.b);
  const total = S.customers.reduce((a, c) => a + Math.max(0, custBal(c.id)), 0);
  const t = todayStr();
  const gotToday = S.ctx.filter(x => x.type === 'got' && ymd(x.date) === t).reduce((a, x) => a + x.amt, 0);
  $('#khataStats').innerHTML = [['Kul baaki', fmt(total)], ['Grahak', S.customers.length], ['Baaki wale', S.customers.filter(c => custBal(c.id) > 0).length], ['Aaj wasool', fmt(gotToday)]].map(([l, v], i) => `<div class="ms" style="animation-delay:${i * 60}ms">${l}<b>${v}</b></div>`).join('');
  $('#custGrid').innerHTML = list.length ? list.map(({ c, b, d }, i) => {
    const lim = c.limit || S.settings.limit, pct = Math.min(100, b / lim * 100);
    const lt = lastCtx(c.id);
    return `<div class="cc" style="animation-delay:${i * 50}ms" onclick="openLedger('${c.id}')">
      <div class="cc-top"><div class="avatar" style="background:${colorFor(c.name)}">${esc(c.name[0])}</div><div><div class="cc-name">${esc(c.name)}</div><div class="cc-ph">📞 ${esc(c.phone || '—')}</div></div></div>
      <div class="cc-bal"><div><div class="muted" style="font-size:11.5px">${b > 0 ? 'Lena hai' : b < 0 ? 'Advance' : 'Hisab saaf'}</div><b class="${b > 0 ? 'due' : 'clear'}">${fmt(Math.abs(b))}</b></div><div class="muted" style="font-size:11px;text-align:right">${lt ? 'Aakhri: ' + dShow(lt.date) : ''}${b > 0 && d > 30 ? '<br><span class="due">⚠ ' + d + ' din purana</span>' : ''}</div></div>
      <div class="bar"><i style="width:${pct}%;background:${pct > 90 ? '#ef4444' : pct > 60 ? '#f59e0b' : '#16a34a'}"></i></div>
    </div>`;
  }).join('') : emptyBox('📒', 'Koi grahak nahi. ＋ Naya Grahak jodein');
};
window.customerForm = (id, after) => {
  const c = id ? S.customers.find(x => x.id === id) : { name: '', phone: '', addr: '', limit: S.settings.limit };
  openModal(id ? 'Grahak edit' : 'Naya grahak', `<form class="form" id="cForm">
    <label>Naam *<input class="input" name="name" required value="${esc(c.name)}"></label>
    <label>Mobile (WhatsApp)<input class="input" name="phone" type="tel" value="${esc(c.phone)}"></label>
    <label>Pata<input class="input" name="addr" value="${esc(c.addr || '')}"></label>
    <label>Udhaar limit (₹)<input class="input" name="limit" type="number" value="${c.limit}"></label>
    <button class="btn btn-primary">💾 Save</button></form>`);
  $('#cForm').onsubmit = e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
    if (d.phone && S.customers.some(x => x.phone === d.phone && x.id !== id)) return toast('Is number ka grahak pehle se hai', 'err');
    const o = { name: d.name.trim(), phone: d.phone.trim(), addr: d.addr, limit: +d.limit || S.settings.limit };
    let nid = id;
    if (id) Object.assign(c, o); else { nid = uid(); S.customers.push({ id: nid, created: Date.now(), ...o }); }
    save(); closeModal(); toast('Grahak save hua');
    if (after) after(nid); else RENDER[current]();
  };
};
window.openLedger = cid => {
  const c = S.customers.find(x => x.id === cid); if (!c) return;
  const b = custBal(cid);
  const tx = S.ctx.filter(t => t.cid === cid).sort((a, b) => b.date - a.date);
  openModal('📒 ' + c.name, `
    <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:10px">
      <div><div class="muted">${b >= 0 ? 'Baaki (lena hai)' : 'Advance jama'}</div><div style="font-size:26px;font-weight:700" class="${b > 0 ? 'due' : 'clear'}">${fmt(Math.abs(b))}</div><div class="muted" style="font-size:12px">Limit ${fmt(c.limit || S.settings.limit)} · 📞 ${esc(c.phone || '—')}</div></div>
      <div class="row gap"><a class="btn btn-wa sm" target="_blank" href="${waLink(c.phone, reminderText(c, b))}">🔔 Reminder</a>${c.phone ? `<a class="btn btn-ghost sm" href="tel:${esc(c.phone)}">📞</a>` : ''}<button class="btn btn-ghost sm" onclick="customerForm('${cid}')">✏️</button><button class="btn btn-ghost sm" onclick="delCustomer('${cid}')">🗑</button></div>
    </div>
    <form class="form" id="lForm" style="margin-top:14px">
      <div class="two"><input class="input" name="amt" type="number" step="any" placeholder="Rakam ₹" required><input class="input" name="note" placeholder="Note (saman / UPI / cash)"></div>
      <div class="two"><button class="btn btn-danger" data-t="gave">📤 Udhaar diya</button><button class="btn btn-ok" data-t="got">📥 Paisa mila</button></div>
    </form>
    <div class="ledger">${tx.length ? tx.map(t => `<div class="lg"><div>${dShow(t.date)}<div class="muted" style="font-size:11.5px">${esc(t.note || '')}</div></div><div class="row gap"><span class="${t.type}">${t.type === 'gave' ? '− ' : '+ '}${fmt(t.amt)}</span>${t.billId ? '' : `<button class="btn btn-ghost sm" onclick="delCtx('${t.id}','${cid}')">✕</button>`}</div></div>`).join('') : emptyBox('📄', 'Koi len-den nahi')}</div>
    <button class="btn btn-ghost" style="width:100%" onclick="printStatement('${cid}')">🖨 Statement print</button>`);
  let type = 'gave';
  $$('#lForm button').forEach(bt => bt.onclick = () => type = bt.dataset.t);
  $('#lForm').onsubmit = e => {
    e.preventDefault(); const amt = +e.target.amt.value; if (amt <= 0) return;
    S.ctx.push({ id: uid(), cid, type, amt, note: e.target.note.value, date: Date.now() });
    save(); toast(type === 'gave' ? `Udhaar ${fmt(amt)} likha` : `${fmt(amt)} jama hua ✔`); openLedger(cid); if (current !== 'billing') RENDER[current]();
  };
};
window.delCtx = (id, cid) => { if (confirm('Yeh entry hatayein?')) { S.ctx = S.ctx.filter(t => t.id !== id); save(); openLedger(cid); RENDER[current](); } };
window.delCustomer = cid => {
  const b = custBal(cid);
  if (b > 0 && !confirm(`Is grahak ka ${fmt(b)} baaki hai! Fir bhi delete karein?`)) return;
  if (b <= 0 && !confirm('Grahak delete karein?')) return;
  S.customers = S.customers.filter(c => c.id !== cid); S.ctx = S.ctx.filter(t => t.cid !== cid);
  save(); closeModal(); toast('Grahak delete hua', 'info'); RENDER[current]();
};
window.printStatement = cid => {
  const c = S.customers.find(x => x.id === cid), tx = S.ctx.filter(t => t.cid === cid).sort((a, b) => a.date - b.date);
  let run = 0;
  $('#printArea').innerHTML = `<div class="invoice"><h2>${esc(S.settings.name)}</h2><div class="c">Khata Statement – ${esc(c.name)}</div><hr><table><thead><tr><th>Date</th><th>Note</th><th class="r">Diya</th><th class="r">Mila</th><th class="r">Baaki</th></tr></thead><tbody>${tx.map(t => { run += t.type === 'gave' ? t.amt : -t.amt; return `<tr><td>${dShow(t.date)}</td><td>${esc(t.note || '')}</td><td class="r">${t.type === 'gave' ? t.amt : ''}</td><td class="r">${t.type === 'got' ? t.amt : ''}</td><td class="r">${r2(run)}</td></tr>`; }).join('')}</tbody></table><hr><b>Kul baaki: ${fmt(run)}</b></div>`;
  window.print();
};

/* ================= SUPPLIERS ================= */
RENDER.suppliers = () => {
  const q = $('#supSearch').value.trim().toLowerCase();
  const list = S.suppliers.filter(s => !q || s.name.toLowerCase().includes(q) || (s.items || '').toLowerCase().includes(q));
  const totalDue = S.suppliers.reduce((a, s) => a + Math.max(0, supDue(s.id)), 0);
  const mStart = todayStr().slice(0, 8) + '01';
  const mPur = S.stx.filter(t => t.type === 'purchase' && ymd(t.date) >= mStart).reduce((a, t) => a + t.amt, 0);
  $('#supStats').innerHTML = [['Supplier ko dena', fmt(totalDue)], ['Suppliers', S.suppliers.length], ['Is mahine kharid', fmt(mPur)]].map(([l, v], i) => `<div class="ms" style="animation-delay:${i * 60}ms">${l}<b>${v}</b></div>`).join('');
  $('#supGrid').innerHTML = list.length ? list.map((s, i) => { const d = supDue(s.id); return `<div class="cc" style="animation-delay:${i * 50}ms" onclick="supLedger('${s.id}')">
    <div class="cc-top"><div class="avatar" style="background:${colorFor(s.name)}">🚚</div><div><div class="cc-name">${esc(s.name)}</div><div class="cc-ph">📞 ${esc(s.phone || '—')}</div></div></div>
    <div class="muted" style="font-size:12px;margin-top:8px">${esc(s.items || '')}</div>
    <div class="cc-bal"><div><div class="muted" style="font-size:11.5px">${d > 0 ? 'Dena hai' : 'Hisab saaf'}</div><b class="${d > 0 ? 'due' : 'clear'}">${fmt(Math.abs(d))}</b></div></div></div>`; }).join('') : emptyBox('🚚', 'Koi supplier nahi');
  const pl = [...S.purchases].sort((a, b) => b.date - a.date).slice(0, 10);
  $('#purchaseList').innerHTML = pl.length ? pl.map(p => { const s = S.suppliers.find(x => x.id === p.sid); return `<div class="list-item"><div><b>${esc(s ? s.name : '—')}</b><div class="muted" style="font-size:11.5px">${dShow(p.date)} · ${p.items.length} items · Diya ${fmt(p.paid)}</div></div><b>${fmt(p.total)}</b></div>`; }).join('') : emptyBox('📥', '"Maal Aaya" se kharidari jodein – stock apne aap badhega');
};
window.supplierForm = id => {
  const s = id ? S.suppliers.find(x => x.id === id) : { name: '', phone: '', items: '' };
  openModal(id ? 'Supplier edit' : 'Naya supplier', `<form class="form" id="spForm">
    <label>Naam / Firm *<input class="input" name="name" required value="${esc(s.name)}"></label>
    <label>Mobile<input class="input" name="phone" value="${esc(s.phone)}"></label>
    <label>Kya maal deta hai<input class="input" name="items" value="${esc(s.items)}"></label>
    <button class="btn btn-primary">💾 Save</button></form>`);
  $('#spForm').onsubmit = e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)); if (id) Object.assign(s, d); else S.suppliers.push({ id: uid(), ...d }); save(); closeModal(); toast('Supplier save hua'); RENDER.suppliers(); };
};
window.supLedger = sid => {
  const s = S.suppliers.find(x => x.id === sid), d = supDue(sid);
  const tx = S.stx.filter(t => t.sid === sid).sort((a, b) => b.date - a.date);
  openModal('🚚 ' + s.name, `
    <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:10px"><div><div class="muted">${d > 0 ? 'Dena baaki' : 'Hisab saaf'}</div><div style="font-size:26px;font-weight:700" class="${d > 0 ? 'due' : 'clear'}">${fmt(Math.abs(d))}</div></div>
    <div class="row gap">${s.phone ? `<a class="btn btn-ghost sm" href="tel:${esc(s.phone)}">📞</a>` : ''}<button class="btn btn-ghost sm" onclick="supplierForm('${sid}')">✏️</button><button class="btn btn-ghost sm" onclick="delSupplier('${sid}')">🗑</button></div></div>
    <form class="form" id="spPay" style="margin-top:14px"><div class="two"><input class="input" name="amt" type="number" step="any" placeholder="Bhugtaan ₹" required><input class="input" name="note" placeholder="Cash / UPI / Cheque"></div><button class="btn btn-ok">💸 Supplier ko paisa diya</button></form>
    <div class="ledger">${tx.length ? tx.map(t => `<div class="lg"><div>${dShow(t.date)}<div class="muted" style="font-size:11.5px">${esc(t.note || '')}</div></div><span class="${t.type === 'purchase' ? 'gave' : 'got'}">${t.type === 'purchase' ? 'Maal ' : 'Diya '}${fmt(t.amt)}</span></div>`).join('') : emptyBox('📄', 'Koi entry nahi')}</div>`);
  $('#spPay').onsubmit = e => { e.preventDefault(); S.stx.push({ id: uid(), sid, type: 'paid', amt: +e.target.amt.value, note: e.target.note.value, date: Date.now() }); save(); toast('Bhugtaan likha gaya'); supLedger(sid); RENDER.suppliers(); };
};
window.delSupplier = sid => { if (confirm('Supplier delete karein?')) { S.suppliers = S.suppliers.filter(s => s.id !== sid); S.stx = S.stx.filter(t => t.sid !== sid); save(); closeModal(); RENDER.suppliers(); } };
function purchaseForm() {
  if (!S.suppliers.length) { toast('Pehle supplier jodein', 'warn'); return supplierForm(); }
  const opts = S.products.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('');
  const rowHTML = () => `<div class="three pr"><select class="input" name="pid">${opts}</select><input class="input" name="qty" type="number" step="any" placeholder="Qty" required><input class="input" name="rate" type="number" step="any" placeholder="Rate ₹/unit" required></div>`;
  openModal('📥 Maal Aaya (Purchase entry)', `<form class="form" id="purForm">
    <div class="two"><label>Supplier<select class="input" name="sid">${S.suppliers.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></label><label>Tareekh<input class="input" type="date" name="date" value="${todayStr()}"></label></div>
    <div id="prRows">${rowHTML()}</div>
    <button type="button" class="btn btn-ghost" id="addRow">＋ Aur item</button>
    <div class="trow grand"><span>Total</span><b id="purTotal">₹0</b></div>
    <label>Abhi kitna diya (₹)<input class="input" type="number" step="any" name="paid" value="0"></label>
    <label class="row gap" style="flex-direction:row"><input type="checkbox" name="upd" checked> Kharid daam bhi update karein</label>
    <button class="btn btn-primary">💾 Save – stock badhayein</button></form>`, true);
  const f = $('#purForm');
  const pr = () => $$('#prRows .pr').map(r => ({ pid: r.querySelector('[name=pid]').value, qty: +r.querySelector('[name=qty]').value || 0, rate: +r.querySelector('[name=rate]').value || 0 }));
  const sel = r => { const p = prodById(r.querySelector('[name=pid]').value); if (p) r.querySelector('[name=rate]').value = p.buy; };
  $$('#prRows .pr').forEach(sel);
  f.addEventListener('change', e => { if (e.target.name === 'pid') sel(e.target.closest('.pr')); });
  f.oninput = () => { $('#purTotal').textContent = fmt(pr().reduce((a, x) => a + x.qty * x.rate, 0)); };
  $('#addRow').onclick = () => { $('#prRows').insertAdjacentHTML('beforeend', rowHTML()); sel($$('#prRows .pr').pop()); };
  f.onsubmit = e => {
    e.preventDefault();
    const items = pr().filter(x => x.qty > 0); if (!items.length) return;
    const total = r2(items.reduce((a, x) => a + x.qty * x.rate, 0)), paid = +f.paid.value || 0, sid = f.sid.value;
    const date = new Date(f.date.value + 'T' + new Date().toTimeString().slice(0, 8)).getTime();
    items.forEach(x => { const p = prodById(x.pid); x.name = p.name; p.stock = r2(p.stock + x.qty); if (f.upd.checked) p.buy = x.rate; });
    const id = uid();
    S.purchases.push({ id, sid, items, total, paid, date });
    S.stx.push({ id: uid(), sid, type: 'purchase', amt: total, note: items.length + ' items', date, pid: id });
    if (paid > 0) S.stx.push({ id: uid(), sid, type: 'paid', amt: paid, note: 'Kharid ke samay', date });
    save(); closeModal(); refreshBadges(); toast(`Maal ${fmt(total)} ka juda, stock update ✔`); RENDER.suppliers();
  };
}

/* ================= EXPENSES ================= */
RENDER.expenses = () => {
  $('#expDate').value = $('#expDate').value || todayStr();
  const mStart = todayStr().slice(0, 8) + '01';
  const month = S.expenses.filter(e => e.date >= mStart);
  const tot = month.reduce((a, e) => a + e.amt, 0);
  $('#expMonthTotal').textContent = fmt(tot);
  const by = {}; month.forEach(e => by[e.cat] = (by[e.cat] || 0) + e.amt);
  const ent = Object.entries(by).sort((a, b) => b[1] - a[1]);
  $('#expBreakdown').innerHTML = ent.length ? ent.map(([c, v], i) => `<div style="margin-bottom:12px;animation:slideIn .4s ${i * 60}ms backwards"><div class="trow"><span>${esc(c)}</span><b>${fmt(v)}</b></div><div class="bar"><i style="width:0;background:${COLORS[i % COLORS.length]}" data-w="${v / tot * 100}"></i></div></div>`).join('') : emptyBox('💸', 'Is mahine koi kharcha nahi');
  setTimeout(() => $$('#expBreakdown .bar i').forEach(b => b.style.width = b.dataset.w + '%'), 50);
  const list = [...S.expenses].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 100);
  $('#expBody').innerHTML = list.length ? list.map((e, i) => `<tr style="animation-delay:${Math.min(i, 15) * 25}ms"><td>${dShow(e.date)}</td><td>${esc(e.cat)}</td><td class="muted">${esc(e.note || '')}</td><td><b>${fmt(e.amt)}</b></td><td><div class="acts"><button onclick="delExp('${e.id}')">🗑</button></div></td></tr>`).join('') : `<tr><td colspan="5">${emptyBox('📄', 'Koi kharcha nahi')}</td></tr>`;
};
window.delExp = id => { if (confirm('Kharcha hatayein?')) { S.expenses = S.expenses.filter(e => e.id !== id); save(); RENDER.expenses(); } };

/* ================= REPORTS ================= */
function repRange() {
  const v = $('#repRange').value, t = new Date();
  $('#repFrom').classList.toggle('hidden', v !== 'custom'); $('#repTo').classList.toggle('hidden', v !== 'custom');
  if (v === 'today') return [ymd(t), ymd(t)];
  if (v === 'yesterday') { const y = new Date(Date.now() - 86400000); return [ymd(y), ymd(y)]; }
  if (v === '7') return [ymd(Date.now() - 6 * 86400000), ymd(t)];
  if (v === 'month') return [ymd(t).slice(0, 8) + '01', ymd(t)];
  return [$('#repFrom').value || ymd(t), $('#repTo').value || ymd(t)];
}
RENDER.reports = () => {
  const [from, to] = repRange();
  const sales = salesIn(from, to);
  const tot = r2(sales.reduce((a, s) => a + s.total, 0)), profit = r2(sales.reduce((a, s) => a + s.profit, 0));
  const exp = r2(S.expenses.filter(e => e.date >= from && e.date <= to).reduce((a, e) => a + e.amt, 0));
  const by = m => r2(sales.filter(s => s.mode === m).reduce((a, s) => a + s.total, 0));
  const collected = r2(S.ctx.filter(x => x.type === 'got' && !x.note?.includes('return') && ymd(x.date) >= from && ymd(x.date) <= to).reduce((a, x) => a + x.amt, 0));
  const supPaid = r2(S.stx.filter(x => x.type === 'paid' && ymd(x.date) >= from && ymd(x.date) <= to).reduce((a, x) => a + x.amt, 0));
  statCards($('#repStats'), [
    { ico: '💰', lbl: 'Kul bikri', val: tot, sub: sales.length + ' bills · avg ' + fmt(sales.length ? r2(tot / sales.length) : 0), c: '#0f766e' },
    { ico: '📈', lbl: 'Gross munafa', val: profit, sub: tot ? (profit / tot * 100).toFixed(1) + '% margin' : '', c: '#16a34a' },
    { ico: '💸', lbl: 'Kharcha', val: exp, c: '#f97316' },
    { ico: '🏦', lbl: 'Shuddh munafa (Net)', val: r2(profit - exp), sub: 'Munafa − kharcha', c: profit - exp >= 0 ? '#3b82f6' : '#ef4444' }
  ]);
  const cash = by('Cash');
  const expected = r2(cash + collected - exp - supPaid);
  $('#gallaBox').innerHTML = `<div class="galla">
    <div class="trow"><span>💵 Cash bikri</span><b>${fmt(cash)}</b></div>
    <div class="trow"><span>📱 UPI bikri</span><b>${fmt(by('UPI'))}</b></div>
    <div class="trow"><span>💳 Card bikri</span><b>${fmt(by('Card'))}</b></div>
    <div class="trow"><span>📒 Udhaar par diya</span><b class="due">${fmt(by('Udhaar'))}</b></div>
    <div class="trow"><span>📥 Udhaar wasool</span><b class="clear">+ ${fmt(collected)}</b></div>
    <div class="trow"><span>💸 Kharcha</span><b class="due">− ${fmt(exp)}</b></div>
    <div class="trow"><span>🚚 Supplier ko diya</span><b class="due">− ${fmt(supPaid)}</b></div>
    <div class="trow"><span>Galle mein hona chahiye*</span><b>${fmt(expected)}</b></div></div>
    <div class="row gap" style="margin-top:12px"><input type="number" id="openCash" class="input" placeholder="Subah ka cash ₹"><input type="number" id="countCash" class="input" placeholder="Abhi gina cash ₹"></div>
    <div id="gallaDiff" class="info-box">*Udhaar wasooli / kharcha cash mein maana gaya hai. Cash ginkar daalein – kami/zyada turant pata chalega.</div>`;
  const diff = () => { const o = +$('#openCash').value || 0, c = $('#countCash').value; if (c === '') return; const d = r2(+c - (expected + o)); $('#gallaDiff').innerHTML = d === 0 ? '✅ Hisab bilkul sahi hai!' : d < 0 ? `<b class="due">⚠ ${fmt(-d)} kam hai</b> – bills / udhaar check karein` : `<b class="clear">${fmt(d)} zyada hai</b> – koi entry chhoot gayi hogi`; };
  $('#openCash').oninput = diff; $('#countCash').oninput = diff;
  const pm = {}; sales.forEach(s => s.items.forEach(i => { pm[i.name] = pm[i.name] || { q: 0, a: 0, u: i.unit }; pm[i.name].q += i.qty; pm[i.name].a += i.qty * i.price; }));
  const top = Object.entries(pm).sort((a, b) => b[1].a - a[1].a).slice(0, 8), mx = top[0] ? top[0][1].a : 1;
  $('#topProducts').innerHTML = top.length ? top.map(([n, v], i) => `<div style="margin-bottom:10px;animation:slideIn .4s ${i * 50}ms backwards"><div class="trow"><span>${i + 1}. ${esc(n)} <span class="muted">(${r2(v.q)} ${v.u})</span></span><b>${fmt(r2(v.a))}</b></div><div class="bar"><i style="width:0;background:${COLORS[i % COLORS.length]}" data-w="${v.a / mx * 100}"></i></div></div>`).join('') : emptyBox('📊', 'Is samay koi bikri nahi');
  setTimeout(() => $$('#topProducts .bar i').forEach(b => b.style.width = b.dataset.w + '%'), 50);
  const bills = S.sales.filter(s => ymd(s.date) >= from && ymd(s.date) <= to).sort((a, b) => b.date - a.date);
  const mc = { Cash: '#16a34a', UPI: '#3b82f6', Card: '#8b5cf6', Udhaar: '#ef4444' };
  $('#billsBody').innerHTML = bills.length ? bills.slice(0, 200).map((s, i) => `<tr style="animation-delay:${Math.min(i, 15) * 25}ms;${s.returned ? 'opacity:.5;text-decoration:line-through' : ''}"><td><b>#${s.no}</b></td><td>${tShow(s.date)}</td><td>${esc(s.cname)}</td><td><span class="tag" style="--c:${mc[s.mode]}">${s.mode}</span></td><td><b>${fmt(s.total)}</b></td><td class="clear">${fmt(s.profit)}</td><td><div class="acts"><button onclick="showInvoice('${s.id}')">👁</button></div></td></tr>`).join('') : `<tr><td colspan="7">${emptyBox('🧾', 'Is samay koi bill nahi')}</td></tr>`;
};
function exportCsv() {
  const [from, to] = repRange();
  const rows = [['Bill', 'Date', 'Customer', 'Mode', 'Items', 'Subtotal', 'Discount', 'Total', 'GST', 'Profit', 'Returned']];
  S.sales.filter(s => ymd(s.date) >= from && ymd(s.date) <= to).forEach(s => rows.push([s.no, tShow(s.date), s.cname, s.mode, s.items.map(i => `${i.name} x${i.qty}`).join('; '), s.sub, s.disc, s.total, s.gst, s.profit, s.returned ? 'Yes' : 'No']));
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  download(`sales_${from}_to_${to}.csv`, '\ufeff' + csv, 'text/csv');
  toast('CSV download ho gayi');
}
function download(name, content, type) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([content], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ================= SETTINGS ================= */
RENDER.settings = () => {
  const s = S.settings;
  $('#sName').value = s.name;
$('#sType').value = s.type || 'Kirana';
$('#sOwner').value = s.owner;
$('#sPhone').value = s.phone;
$('#sAddr').value = s.addr;
  $('#sGst').value = s.gst; $('#sUpi').value = s.upi; $('#sLimit').value = s.limit; $('#sMin').value = s.min;
};

/* ================= EVENTS ================= */
function bind() {
  $$('.nav-item, .bottom-nav a').forEach(a => a.onclick = () => go(a.dataset.page));
  $$('[data-goto]').forEach(a => a.onclick = () => go(a.dataset.goto));
  $('#menuBtn').onclick = e => { e.stopPropagation(); $('#sidebar').classList.toggle('open'); };
  document.addEventListener('click', e => { if (!e.target.closest('#sidebar') && !e.target.closest('#menuBtn')) $('#sidebar').classList.remove('open'); });
  $('#quickBill').onclick = () => go('billing');
  $('#themeBtn').onclick = () => {
    document.body.classList.toggle('dark');
    const d = document.body.classList.contains('dark');
    $('#themeBtn').textContent = d ? '☀️' : '🌙';
    try { localStorage.setItem('kp_theme', d ? 'dark' : 'light'); } catch (e) { }
    if (current === 'dashboard') drawChart();
  };
  // modal
  $('#modalClose').onclick = closeModal;
  $('#modalBg').onclick = e => { if (e.target.id === 'modalBg') closeModal(); };
  // billing
  $('#posSearch').oninput = renderProdGrid;
  $('#posSearch').onkeydown = e => {
    if (e.key !== 'Enter') return;
    const q = e.target.value.trim(); if (!q) return;
    const byBc = S.products.find(p => p.barcode && p.barcode === q);
    const cards = $$('#prodGrid .prod');
    if (byBc) addToCart(byBc.id); else if (cards.length === 1) addToCart(cards[0].dataset.id); else return toast('Ek se zyada / koi product nahi mila', 'warn');
    e.target.value = ''; renderProdGrid();
  };
  $('#prodGrid').onclick = e => { const c = e.target.closest('.prod'); if (c) addToCart(c.dataset.id); };
  $('#catChips').onclick = e => { const c = e.target.closest('.chip'); if (!c) return; posCat = c.dataset.cat; $$('.chip').forEach(x => x.classList.toggle('active', x === c)); renderProdGrid(); };
  $('#tDisc').oninput = calcTotals; $('#cashGiven').oninput = calcTotals;
  $('#payModes').onclick = e => { const b = e.target.closest('.pm'); if (b) setPayMode(b.dataset.mode); };
  $('#saveBill').onclick = saveBill;
  $('#clearCart').onclick = () => { if (cart.length && confirm('Bill clear karein?')) { cart = []; renderCart(); } };
  $('#holdBtn').onclick = holdBill; $('#heldBtn').onclick = showHeld;
  $('#addCustQuick').onclick = () => customerForm(null, nid => fillCustSelect(nid));
  // inventory
  $('#invSearch').oninput = RENDER.inventory; $('#invFilter').onchange = RENDER.inventory;
  $('#addProductBtn').onclick = () => productForm(); $('#reorderBtn').onclick = reorderList;
  // khata
  $('#custSearch').oninput = RENDER.khata; $('#custSort').onchange = RENDER.khata;
  $('#addCustBtn').onclick = () => customerForm();
  // suppliers
  $('#supSearch').oninput = RENDER.suppliers; $('#addSupBtn').onclick = () => supplierForm(); $('#addPurchaseBtn').onclick = purchaseForm;
  // expenses
  $('#expForm').onsubmit = e => {
    e.preventDefault();
    S.expenses.push({ id: uid(), cat: $('#expCat').value, amt: +$('#expAmt').value, date: $('#expDate').value, note: $('#expNote').value });
    save(); $('#expAmt').value = ''; $('#expNote').value = ''; toast('Kharcha juda'); RENDER.expenses();
  };
  // reports
  $('#repRange').onchange = RENDER.reports; $('#repFrom').onchange = RENDER.reports; $('#repTo').onchange = RENDER.reports;
  $('#exportCsv').onclick = () => toast('Demo version mein data export band hai', 'warn');
  // settings
  $('#setForm').onsubmit = e => {
    e.preventDefault();
    toast('Demo mein sample shop details locked hain', 'warn');
  };
  // Export, backup, restore and manual data reset are disabled in the public demo.
  if ($('#backupBtn')) $('#backupBtn').onclick = () => toast('Demo version mein Backup band hai', 'warn');
  if ($('#restoreFile')) $('#restoreFile').onchange = e => { e.target.value = ''; toast('Demo version mein Restore band hai', 'warn'); };
  if ($('#demoBtn')) $('#demoBtn').onclick = () => toast('Naya demo shuru karne ke liye Restart Demo dabayein', 'info');
  if ($('#resetBtn')) $('#resetBtn').onclick = () => toast('Manual data reset band hai', 'warn');
  if ($('#restartDemoBtn')) $('#restartDemoBtn').onclick = () => {
    if (confirm('Demo dobara shuru hoga. Aapka test data reset ho jayega.')) {
      sessionStorage.removeItem(KEY);
      location.reload();
    }
  };
  // keyboard
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'F2') { e.preventDefault(); go('billing'); }
    if (e.key === 'F4' && current === 'billing') { e.preventDefault(); saveBill(); }
  });
  window.addEventListener('resize', () => { if (current === 'dashboard') drawChart(); });
}
function tick() { $('#clock').textContent = new Date().toLocaleString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }); }

/* ================= INIT ================= */
(function init() {
  try { if (localStorage.getItem('kp_theme') === 'dark') { document.body.classList.add('dark'); $('#themeBtn').textContent = '☀️'; } } catch (e) { }
  load(); bind(); refreshBadges(); updateDemoStatus(); tick(); setInterval(tick, 30000);
  setPayMode('Cash');
  go('dashboard');
  setTimeout(() => { $('#splash').classList.add('gone'); drawChart(); }, 1200);
})();
