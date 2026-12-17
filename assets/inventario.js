/* Propuestas KuantisDev – Moto Partes Montería
   Inventario SIMULADO: precios y existencias de ejemplo.
   Cambia WHATSAPP por el número real (código de país + número, solo dígitos). */
const WHATSAPP = '57XXXXXXXXXX';

const MARCAS = [
  { n: 'AKT', m: ['NKD 125', 'CR4 125', 'Special 110'] },
  { n: 'Bajaj', m: ['Boxer CT 100', 'Pulsar NS 200', 'Discover 125'] },
  { n: 'Yamaha', m: ['FZ 2.0', 'XTZ 125', 'YBR 125'] },
  { n: 'Honda', m: ['CB 125F', 'XR 150L', 'CB 190R'] },
  { n: 'Suzuki', m: ['GN 125', 'AX4', 'Gixxer 150'] },
  { n: 'TVS', m: ['Apache RTR 160', 'Sport 100', 'Raider 125'] },
  { n: 'Hero', m: ['Eco Deluxe', 'Hunk 160R', 'Splendor Plus'] }
];
const PARTES = [
  ['past', 'Pastillas de freno delanteras', 'Frenos', 28000, 'Juego de 2 pastillas para freno de disco delantero.'],
  ['kit', 'Kit de arrastre', 'Transmisión', 145000, 'Cadena, piñón y corona con la relación de fábrica.'],
  ['filt', 'Filtro de aceite', 'Motor', 14000, 'Cambio recomendado con cada cambio de aceite.'],
  ['buj', 'Bujía', 'Eléctrico', 16000, 'Bujía de rango térmico original para tu motor.'],
  ['guaya', 'Guaya de clutch', 'Transmisión', 18000, 'Con terminales listos para instalar.'],
  ['bat', 'Batería 12 V', 'Eléctrico', 120000, 'Batería sellada, libre de mantenimiento.'],
  ['ace', 'Aceite 4T 20W-50 (1 L)', 'Lubricantes', 32000, 'Aceite para motor de 4 tiempos, clima cálido.'],
  ['led', 'Bombillo LED farola', 'Eléctrico', 25000, 'Luz blanca, mayor alcance y bajo consumo.']
];
const CATS = ['Todo', 'Frenos', 'Transmisión', 'Motor', 'Eléctrico', 'Lubricantes'];

const cop = (v) => '$' + Math.round(v).toLocaleString('es-CO');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function inventario(bi, mi) {
  const b = MARCAS[bi];
  return PARTES.map((p, pi) => {
    const precio = p[0] === 'ace' ? p[3] : Math.round((p[3] + mi * 1500 + bi * 1000) / 500) * 500;
    return { id: bi + '-' + mi + '-' + p[0], n: p[1], c: p[2], p: precio, d: p[4], stock: (bi * 7 + mi * 3 + pi * 5) % 9, moto: b.n + ' ' + b.m[mi] };
  });
}
function buscarId(id) {
  const [a, b] = id.split('-').map(Number);
  return inventario(a, b).find((x) => x.id === id);
}

const S = { menu: false, bi: 2, mi: 0, q: '', cat: 0, quick: null, cart: [], cartOpen: false };

function setQty(id, d) {
  const item = buscarId(id); if (!item) return;
  const i = S.cart.findIndex((x) => x.id === id);
  if (i < 0 && d > 0) S.cart.push({ id, n: item.n, moto: item.moto, p: item.p, q: 1 });
  else if (i >= 0) { S.cart[i].q += d; if (S.cart[i].q <= 0) S.cart.splice(i, 1); }
}

function vista() {
  const num = WHATSAPP.replace(/\D/g, '');
  const todos = [];
  MARCAS.forEach((b, bi) => b.m.forEach((m, mi) => {
    if ((S.bi < 0 || S.bi === bi) && (S.mi < 0 || S.mi === mi)) inventario(bi, mi).forEach((p) => todos.push(p));
  }));
  const f = S.q.trim().toLowerCase();
  const hall = todos.filter((p) => (S.cat === 0 || p.c === CATS[S.cat]) && (!f || (p.n + ' ' + p.c + ' ' + p.d).toLowerCase().includes(f)));
  const qty = (id) => { const x = S.cart.find((c) => c.id === id); return x ? x.q : 0; };
  const deco = (p) => ({ ...p, precio: cop(p.p), q: qty(p.id),
    st: p.stock === 0 ? 'Agotado · por encargo' : p.stock + (p.stock === 1 ? ' disponible' : ' disponibles'),
    stCls: p.stock === 0 ? 'st no' : 'st si', canAdd: p.stock > 0 });
  const total = S.cart.reduce((a, x) => a + x.p * x.q, 0);
  const und = S.cart.reduce((a, x) => a + x.q, 0);
  const lineas = S.cart.map((x) => '- ' + x.q + ' x ' + x.n + ' (' + x.moto + ') ' + cop(x.p * x.q));
  const msg = 'Hola Moto Partes Montería, quiero cotizar estos repuestos:\n' + lineas.join('\n') + '\nTotal estimado: ' + cop(total) + '\n¿Los tienen disponibles?';
  const wa = (t) => 'https://wa.me/' + num + '?text=' + encodeURIComponent(t);
  const moto = S.bi < 0 ? 'todas las motos' : MARCAS[S.bi].n + (S.mi < 0 ? '' : ' ' + MARCAS[S.bi].m[S.mi]);
  const quick = S.quick ? deco(buscarId(S.quick)) : null;
  return {
    marcas: MARCAS.map((b, i) => ({ n: b.n, on: i === S.bi, i })),
    modelos: S.bi < 0 ? [] : MARCAS[S.bi].m.map((m, i) => ({ n: m, on: i === S.mi, i })),
    cats: CATS.map((c, i) => ({ n: c, on: i === S.cat, i })),
    res: hall.slice(0, 12).map(deco), sinRes: hall.length === 0,
    resumen: hall.length + (hall.length === 1 ? ' repuesto para ' : ' repuestos para ') + moto + (hall.length > 12 ? ' · elige el modelo para afinar' : ''),
    quick, waQuick: quick ? wa('Hola, ¿tienen ' + quick.n + ' para ' + quick.moto + '? Precio de referencia ' + quick.precio + '.') : '#',
    cart: S.cart.map((x) => ({ ...x, sub: cop(x.p * x.q) })),
    total: cop(total), und: und + (und === 1 ? ' unidad' : ' unidades'),
    waPedido: wa(msg), waBase: 'https://wa.me/' + num
  };
}

/* Acciones: los botones llevan data-act="nombre" y data-arg="valor" */
const ACC = {
  abrir: () => { S.menu = true; },
  cerrar: () => { S.menu = false; S.quick = null; },
  marca: (i) => { i = +i; S.bi = i === S.bi ? -1 : i; S.mi = -1; },
  modelo: (i) => { i = +i; S.mi = i === S.mi ? -1 : i; },
  cat: (i) => { S.cat = +i; },
  linea: (c) => { S.menu = true; S.cat = CATS.indexOf(c); },
  ver: (id) => { S.quick = id; },
  cerrarQuick: () => { S.quick = null; },
  inc: (id) => setQty(id, 1),
  dec: (id) => setQty(id, -1),
  carrito: () => { S.cartOpen = !S.cartOpen; }
};

function chips(list, act) {
  return list.map((c) => '<button type="button" class="chip' + (c.on ? ' on' : '') + '" aria-pressed="' + c.on + '" data-act="' + act + '" data-arg="' + c.i + '">' + esc(c.n) + '</button>').join('');
}

function iniciar(render) {
  const tema = new URLSearchParams(location.search).get('tema');
  document.documentElement.classList.add('t-' + (tema === 'claro' || tema === 'oscuro' ? tema : 'auto'));
  const pintar = () => {
    const a = document.activeElement;
    const foco = a && a.id ? { id: a.id, s: a.selectionStart, e: a.selectionEnd } : null;
    render(vista());
    document.body.style.overflow = S.menu || S.quick ? 'hidden' : '';
    if (foco) { const el = document.getElementById(foco.id); if (el) { el.focus(); if (el.setSelectionRange && foco.s != null) el.setSelectionRange(foco.s, foco.e); } }
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const f = ACC[b.dataset.act]; if (!f) return;
    e.preventDefault(); f(b.dataset.arg); pintar();
  });
  document.addEventListener('input', (e) => { if (e.target.matches('[data-q]')) { S.q = e.target.value; pintar(); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && (S.menu || S.quick)) { if (S.quick) S.quick = null; else S.menu = false; pintar(); } });
  document.querySelectorAll('[data-wa]').forEach((a) => { a.href = 'https://wa.me/' + WHATSAPP.replace(/\D/g, ''); });
  pintar();
}
