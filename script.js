/* Sandra Empanadas · menú, carrito y pedido por WhatsApp */

"use strict";

/* ---------- Configuración del negocio ----------
   whatsapp: número que recibe TODOS los pedidos y consultas del sitio.
   Formato internacional sin "+", espacios ni guiones:
   1 + código de área (809/829/849) + 7 dígitos.
   Es el único lugar donde hay que cambiarlo: los enlaces del HTML
   marcados con data-wa se actualizan desde aquí al cargar la página.

   hours: horario por día de la semana (0 = domingo … 6 = sábado),
   [hora de apertura, hora de cierre] en formato 24 h.                 */

const CONFIG = {
  business: "Sandra Empanadas",
  whatsapp: "18098132962",
  timeZone: "America/Santo_Domingo",
  invoiceWidth: 32,          /* columnas del resumen (cabe en un móvil) */
  hours: {
    0: [8, 15],
    1: [8, 18],
    2: [8, 18],
    3: [8, 18],
    4: [8, 18],
    5: [8, 18],
    6: [8, 18]
  }
};

const WA = CONFIG.whatsapp;

if (!/^1(809|829|849)\d{7}$/.test(WA)) {
  console.error("CONFIG.whatsapp no tiene formato internacional válido para RD:", WA);
}

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------- Menú ----------
   Cada producto: id, nombre, categoría, emoji, tono de la tarjeta
   (terra | sage | sand | olive), descripción y variantes.
   img (opcional): foto del producto en la carpeta img/. Si falta o no
   carga, la tarjeta muestra el emoji.
   Variantes: [etiqueta, tipo, precio en RD$, foto propia opcional].
   prefix (opcional): se antepone a la variante en el resumen del pedido. */

const CATEGORIES = ["Todos", "Frituras", "Hojuelas / Cativias", "Picaderas"];

const PRODUCTS = [

  /* ----- Frituras ----- */

  {
    id: "empanada-yuca",
    img: "img/empanada-picadera.webp",
    name: "Empanadas de yuca",
    cat: "Frituras",
    emoji: "🥟",
    tone: "terra",
    badge: "La favorita",
    sub: "Masa de yuca dorada y crujiente con relleno casero.",
    prefix: "Empanada de yuca",
    v: [
      ["Frita", "Por unidad", 25],
      ["Cruda para freír", "Por unidad", 23]
    ]
  },

  {
    id: "pastelitos",
    name: "Pastelitos",
    cat: "Frituras",
    emoji: "🥟",
    tone: "sand",
    sub: "Masa de harina con relleno, cerrados a mano.",
    prefix: "Pastelito",
    v: [
      ["Frito", "Por unidad", 25],
      ["Crudo para freír", "Por unidad", 23]
    ]
  },

  {
    id: "kipes",
    img: "img/kipe-grande.webp",
    name: "Kipes",
    cat: "Frituras",
    emoji: "🧆",
    tone: "olive",
    sub: "Trigo y carne sazonada, al estilo dominicano.",
    prefix: "Kipe",
    v: [
      ["Frito", "Por unidad", 25],
      ["Crudo para freír", "Por unidad", 23]
    ]
  },

  {
    id: "croquetas",
    name: "Croquetas",
    cat: "Frituras",
    emoji: "🍗",
    tone: "sage",
    sub: "Cremosas por dentro, empanizadas por fuera.",
    prefix: "Croqueta",
    v: [
      ["Frita", "Por unidad", 25],
      ["Cruda para freír", "Por unidad", 23]
    ]
  },

  {
    id: "bollitos",
    img: "img/bollito-grande.webp",
    name: "Bollitos de yuca",
    cat: "Frituras",
    emoji: "🧀",
    tone: "terra",
    sub: "Yuca rallada con queso, fritos hasta dorar.",
    prefix: "Bollito de yuca",
    v: [
      ["Frito", "Por unidad", 25],
      ["Crudo para freír", "Por unidad", 23]
    ]
  },

  {
    id: "empanadas-grandes",
    img: "img/empanada-grande.webp",
    name: "Empanadas grandes",
    cat: "Frituras",
    emoji: "🥟",
    tone: "sand",
    sub: "De pollo o de res, a precio de consumo y de negocio.",
    prefix: "Empanada",
    v: [
      ["Grande (Pollo)", "Precio consumo", 45],
      ["Grande (Res)", "Precio consumo", 45],
      ["Grande (Pollo)", "Precio negocio", 40],
      ["Grande (Res)", "Precio negocio", 40]
    ]
  },

  /* ----- Hojuelas / Cativias ----- */

  {
    id: "cativias",
    img: "img/hojuela-grande.webp",
    name: "Cativias (hojuelas de yuca)",
    cat: "Hojuelas / Cativias",
    emoji: "🥐",
    tone: "olive",
    badge: "De la casa",
    sub: "Hojuelas de yuca tradicionales en varios tamaños.",
    prefix: "Cativia",
    v: [
      ["Viaje", "Presentación especial", 20, "img/hojuela-grande.webp"],
      ["Grande", "Consumo", 16, "img/hojuela-grande.webp"],
      ["Mediana", "Consumo", 8, "img/hojuela-mediana.webp"],
      ["Pequeña", "Consumo", 7, "img/hojuela-pequena.webp"]
    ]
  },

  {
    id: "hojuelas-harina",
    name: "Hojuelas de harina",
    cat: "Hojuelas / Cativias",
    emoji: "🫓",
    tone: "sand",
    sub: "Hojuelas de masa de harina, crujientes y rellenas.",
    prefix: "Hojuela de harina",
    v: [
      ["Viaje", "Presentación especial", 20],
      ["Grande", "Consumo", 16],
      ["Mediana", "Consumo", 8],
      ["Pequeña", "Consumo", 7]
    ]
  },

  {
    id: "hojuelas-mayor",
    img: "img/hojuela-mediana.webp",
    name: "Hojuelas de yuca al por mayor",
    cat: "Hojuelas / Cativias",
    emoji: "📦",
    tone: "sage",
    sub: "Para colmados, cafeterías y revendedores.",
    prefix: "Hojuela de yuca",
    v: [
      ["Negocio", "Al por mayor / por unidad", 15]
    ]
  },

  /* ----- Picaderas ----- */

  {
    id: "picadera-frita",
    img: "img/picadera-mixta.webp",
    name: "Picadera frita por encargo",
    cat: "Picaderas",
    emoji: "🍽️",
    tone: "terra",
    badge: "Eventos",
    sub: "Mezcla de frituras recién hechas para reuniones y celebraciones (RD$ 25 c/u).",
    prefix: "Picadera frita",
    v: [
      ["Mixta 25 unidades", "Por encargo", 625],
      ["Mixta 50 unidades", "Por encargo", 1250],
      ["Mixta 100 unidades", "Por encargo", 2500]
    ]
  },

  {
    id: "picadera-cruda",
    img: "img/picadera-mixta.webp",
    name: "Picadera cruda para entregar",
    cat: "Picaderas",
    emoji: "🧺",
    tone: "olive",
    sub: "Lista para freír en casa o en tu negocio (RD$ 23 c/u).",
    prefix: "Picadera cruda",
    v: [
      ["Mixta 25 unidades", "Lista para freír", 575],
      ["Mixta 50 unidades", "Lista para freír", 1150],
      ["Mixta 100 unidades", "Lista para freír", 2300]
    ]
  }

];


/* ---------- Utilidades ---------- */

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

const amount = n =>
  Number(n).toLocaleString("es-DO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

const money = n => "RD$ " + amount(n);

/* Sin decimales cuando el precio es entero (para tarjetas) */
const moneyShort = n =>
  "RD$ " + Number(n).toLocaleString("es-DO", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2
  });

const wa = (text = "") =>
  `https://wa.me/${WA}` + (text ? `?text=${encodeURIComponent(text)}` : "");

/* 18098132962 / 8098132962 → 809-813-2962 */
const fmtPhone = digits => {
  const d = String(digits).replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
  return d.length === 10
    ? `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`
    : "+" + d;
};

/* Almacenamiento local tolerante a errores (modo privado, cuota, etc.) */
const store = {
  get(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }
};

const norm = s =>
  String(s)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();

const h = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
};

/* Foto del producto (o de la variante) con el emoji como respaldo */
function photo(p, vi = 0, { eager = false } = {}) {

  const src = (p.v[vi] && p.v[vi][3]) || p.img;
  const box = h("span", { className: "ph" });
  const emoji = () => h("span", { className: "ph-emoji", textContent: p.emoji, ariaHidden: "true" });

  if (!src) {
    box.append(emoji());
    return box;
  }

  const img = h("img", {
    src,
    alt: p.name + (p.v[vi] && p.v[vi][3] ? " · " + p.v[vi][0] : ""),
    width: 960,
    height: 720,
    loading: eager ? "eager" : "lazy",
    decoding: "async"
  });

  img.onerror = () => box.replaceChildren(emoji());
  img.onload = () => box.classList.add("is-loaded");

  box.append(img);
  return box;

}

const clampQty = n => Math.max(1, Math.min(999, parseInt(n, 10) || 1));


/* ---------- Notificaciones ---------- */

function toast(msg) {

  const t = $("#toast");

  t.textContent = msg;
  t.classList.add("show");

  clearTimeout(toast.t);

  toast.t = setTimeout(() => {
    t.classList.remove("show");
  }, 2000);

}


/* ---------- Diálogos con animación de entrada y salida ---------- */

function openDlg(d) {

  if (d.open) return;

  clearTimeout(d._closeT);
  d.showModal();

  /* Dos frames: el navegador pinta el estado inicial antes de animar */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => d.classList.add("is-open"));
  });

}

function closeDlg(d) {

  if (!d.open || d.classList.contains("is-closing")) return;

  d.classList.remove("is-open");
  d.classList.add("is-closing");

  d._closeT = setTimeout(() => {
    d.classList.remove("is-closing");
    d.close();
  }, REDUCED_MOTION ? 0 : 320);

}

$$("dialog").forEach(d => {

  /* Clic fuera del panel o en el botón de cerrar */
  d.addEventListener("click", e => {
    if (e.target === d || e.target.closest("[data-close]")) closeDlg(d);
  });

  /* Tecla Escape: cerrar con animación */
  d.addEventListener("cancel", e => {
    e.preventDefault();
    closeDlg(d);
  });

});


/* ---------- Pedido (se guarda en el navegador) ---------- */

let cart = store.get("se-cart", {});

const save = () => store.set("se-cart", cart);


/* Devuelve las líneas válidas con los precios actuales del menú */

function cartLines() {

  return Object.entries(cart).map(([key, qty]) => {

    const [pid, vi] = key.split(":");

    const p = PRODUCTS.find(x => x.id === pid);
    const v = p && p.v[vi];

    return v
      ? { key, p, v, qty: clampQty(qty), sub: v[2] * clampQty(qty) }
      : null;

  }).filter(Boolean);

}

function addToCart(p, vi, qty) {

  const key = p.id + ":" + vi;

  cart[key] = Math.min(999, (cart[key] || 0) + qty);

  save();
  renderCart(true);

}


/* ---------- Renderizar carrito ---------- */

function renderCart(bump = false) {

  const lines = cartLines();

  const units = lines.reduce((a, l) => a + l.qty, 0);
  const total = lines.reduce((a, l) => a + l.sub, 0);

  $$(".cc").forEach(e => {

    e.textContent = units;
    e.classList.toggle("has", units > 0);

    if (bump && !REDUCED_MOTION) {
      e.classList.remove("bump");
      void e.offsetWidth;            /* reinicia la animación */
      e.classList.add("bump");
    }

  });

  $("#total").textContent = money(total);
  $("#mbarTotal").textContent = money(total);

  $("#send").disabled = $("#clear").hidden = $("#client").hidden = !lines.length;

  const box = $("#items");

  if (!lines.length) {

    const go = h("a", {
      className: "btn btn-ghost",
      href: "#menu",
      textContent: "Ver el menú"
    });

    go.onclick = () => closeDlg($("#cDlg"));

    box.replaceChildren(
      h("div", { className: "cart-empty" },
        h("p", { className: "empty-emoji", textContent: "🥟", ariaHidden: "true" }),
        h("p", {
          className: "muted",
          textContent: "Tu pedido está vacío. Agrega productos del menú o escríbenos directamente."
        }),
        go
      )
    );

    return;

  }

  box.replaceChildren(...lines.map(l => {

    const minus = h("button", {
      type: "button",
      textContent: l.qty === 1 ? "🗑" : "−",
      ariaLabel: l.qty === 1 ? "Quitar " + l.v[0] : "Restar uno"
    });

    const input = h("input", {
      type: "number",
      min: 1,
      max: 999,
      value: l.qty,
      inputMode: "numeric",
      ariaLabel: `Cantidad de ${l.p.name}, ${l.v[0]}`
    });

    const plus = h("button", {
      type: "button",
      textContent: "+",
      ariaLabel: "Sumar uno"
    });

    minus.onclick = () => {
      if (l.qty <= 1) {
        delete cart[l.key];
        toast("Quitado del pedido");
      } else {
        cart[l.key] = l.qty - 1;
      }
      save();
      renderCart();
    };

    plus.onclick = () => {
      cart[l.key] = Math.min(999, l.qty + 1);
      save();
      renderCart();
    };

    input.onchange = () => {
      cart[l.key] = clampQty(input.value);
      save();
      renderCart();
    };

    const rm = h("button", {
      type: "button",
      className: "rm",
      textContent: "Quitar"
    });

    rm.onclick = () => {
      delete cart[l.key];
      save();
      renderCart();
    };

    return h(
      "div",
      { className: "item" },

      h("span", {
        className: "item-thumb tone-" + l.p.tone,
        ariaHidden: "true"
      }, photo(l.p, +l.key.split(":")[1])),

      h(
        "div",
        { className: "item-main" },
        h("b", { textContent: l.p.name }),
        h("small", { textContent: `${l.v[0]} · ${l.v[1]} · ${money(l.v[2])} c/u` }),
        h("div", { className: "item-row" },
          h("div", { className: "stepper stepper-sm" }, minus, input, plus),
          rm
        )
      ),

      h("strong", { className: "item-sub", textContent: money(l.sub) })

    );

  }));

}


/* ---------- Datos del cliente ---------- */

const CLIENT_KEY = "se-client";

/* Texto seguro para el bloque monoespaciado: sin acentos combinados
   sueltos, sin emojis (rompen la alineación) ni comillas invertidas
   (cerrarían el bloque ``` de WhatsApp). */
const cleanText = s =>
  String(s)
    .normalize("NFC")
    .replace(/\p{Extended_Pictographic}|️|‍/gu, "")
    .replace(/`/g, "'")
    .replace(/\s+/g, " ")
    .trim();

/* Devuelve "" si no hay teléfono, null si es inválido, o el número formateado */
function parsePhone(raw) {

  const value = String(raw).trim();

  if (!value) return "";

  if (/[^\d\s()+.-]/.test(value)) return null;

  let d = value.replace(/\D/g, "");

  if (d.length === 11 && d[0] === "1") d = d.slice(1);

  if (d.length === 10) return fmtPhone(d);

  if (value.startsWith("+") && d.length >= 8 && d.length <= 15) return "+" + d;

  return null;

}

function setFieldError(input, msg) {

  const err = $("#" + input.getAttribute("aria-describedby").split(" ")[0]);

  input.setAttribute("aria-invalid", msg ? "true" : "false");
  err.textContent = msg;
  err.hidden = !msg;

}

/* Valida el formulario; devuelve { name, phone, note } o null */
function readClient() {

  const nameIn = $("#cName");
  const phoneIn = $("#cPhone");

  const name = cleanText(nameIn.value);
  const phone = parsePhone(phoneIn.value);
  const note = cleanText($("#cNote").value);

  setFieldError(
    nameIn,
    name.length >= 2 ? "" : "Escribe tu nombre o el de tu negocio para continuar."
  );

  setFieldError(
    phoneIn,
    phone === null ? "Revisa el teléfono. Ejemplo: 809-555-1234." : ""
  );

  if (name.length < 2) {
    nameIn.focus();
    return null;
  }

  if (phone === null) {
    phoneIn.focus();
    return null;
  }

  return { name, phone, note };

}

function initClientForm() {

  const saved = store.get(CLIENT_KEY, {});

  $("#cName").value = saved.name || "";
  $("#cPhone").value = saved.phone || "";

  ["#cName", "#cPhone"].forEach(sel => {

    $(sel).addEventListener("input", e => {

      if (e.target.getAttribute("aria-invalid") === "true") {
        setFieldError(e.target, "");
      }

      store.set(CLIENT_KEY, {
        name: $("#cName").value,
        phone: $("#cPhone").value
      });

    });

  });

}


/* ---------- Resumen del pedido (formato factura) ----------
   WhatsApp no muestra tablas HTML: se genera texto alineado por
   columnas dentro de un bloque ``` (monoespaciado en WhatsApp). */

/* Parte un texto en renglones de como máximo `width` caracteres */
function wrapText(text, width) {

  const out = [];
  let line = "";

  for (let word of cleanText(text).split(" ")) {

    while (word.length > width) {
      if (line) { out.push(line); line = ""; }
      out.push(word.slice(0, width));
      word = word.slice(width);
    }

    if (!word) continue;

    if (!line) line = word;
    else if (line.length + 1 + word.length <= width) line += " " + word;
    else { out.push(line); line = word; }

  }

  if (line) out.push(line);

  return out.length ? out : [""];

}

function buildInvoice(lines, client, date = new Date()) {

  const W = CONFIG.invoiceWidth;
  const QTY = 4;                    /* "Cant" */
  const AMT = 10;                   /* hasta 999,999.99 */
  const NAME = W - QTY - AMT - 2;   /* columna Producto */
  const INDENT = " ".repeat(QTY + 1);

  const rule = "-".repeat(W);
  const center = s => " ".repeat(Math.max(0, Math.floor((W - s.length) / 2))) + s;

  /* "Etiqueta: valor"; si no cabe, el valor pasa debajo con sangría */
  const labeled = (label, value) => {
    const one = label + " " + cleanText(value);
    return one.length <= W
      ? [one]
      : [label, ...wrapText(value, W - 2).map(t => "  " + t)];
  };

  const when = new Intl.DateTimeFormat("es-DO", {
    timeZone: CONFIG.timeZone,
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  }).format(date);

  const rows = lines.flatMap(l => {

    const sub = Math.round(l.v[2] * l.qty * 100) / 100;
    const name = wrapText((l.p.prefix ? l.p.prefix + " " : l.p.name + " ") + l.v[0], NAME);
    const detail = wrapText(`c/u ${amount(l.v[2])} - ${l.v[1]}`, W - INDENT.length);

    return [
      String(l.qty).padStart(QTY - 1) + "  " +
        name[0].padEnd(NAME) + " " + amount(sub).padStart(AMT),
      ...name.slice(1).map(t => INDENT + t),
      ...detail.map(t => INDENT + t)
    ];

  });

  const total = lines.reduce((a, l) => a + Math.round(l.v[2] * l.qty * 100) / 100, 0);
  const totalTxt = "RD$ " + amount(total);

  /* El bloque empieza y termina con un carácter visible: WhatsApp no
     aplica el formato ``` si junto a las comillas hay un espacio. */
  return [
    "=".repeat(W),
    center(cleanText(CONFIG.business).toUpperCase()),
    center("RESUMEN DEL PEDIDO"),
    "=".repeat(W),
    ...labeled("Fecha:", when),
    ...labeled("Cliente / Negocio:", client.name),
    ...labeled("Teléfono:", client.phone || "el de este WhatsApp"),
    ...(client.note ? labeled("Nota:", client.note) : []),
    "",
    rule,
    "Cant".padEnd(QTY) + " " + "Producto".padEnd(NAME) + " " + "Importe".padStart(AMT),
    rule,
    ...rows,
    rule,
    "TOTAL:" + totalTxt.padStart(W - 6),
    rule
  ].join("\n");

}

function buildOrderMessage(lines, client, date) {

  return [
    `¡Hola, ${CONFIG.business}! Quiero hacer este pedido:`,
    "",
    "```" + buildInvoice(lines, client, date) + "```",
    "",
    "Total estimado, sujeto a confirmación.",
    "¿Me confirman disponibilidad, entrega y forma de pago? ¡Gracias!"
  ].join("\n");

}


/* ---------- Enviar pedido por WhatsApp ---------- */

function sendOrder(e) {

  if (e) e.preventDefault();

  const lines = cartLines();

  if (!lines.length) return;

  const client = readClient();

  if (!client) {
    toast("Falta tu nombre o el de tu negocio");
    return;
  }

  window.open(
    wa(buildOrderMessage(lines, client)),
    "_blank",
    "noopener"
  );

}


/* ---------- Enlaces de contacto del HTML ----------
   <a data-wa="mensaje"> → enlace al WhatsApp configurado.            */

function applyContactLinks() {

  $$("a[data-wa]").forEach(a => {
    a.href = wa(a.dataset.wa);
  });

}


/* ---------- Horario y estado "Abierto ahora" ---------- */

const fmtHour = h24 => {
  const suf = h24 < 12 ? "a.m." : "p.m.";
  const h12 = h24 % 12 || 12;
  return `${h12}:00 ${suf}`;
};

/* Día y hora actuales en La Romana, sin importar la zona del visitante */
function nowInRD(date = new Date()) {

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: CONFIG.timeZone,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23"
  }).formatToParts(date);

  const get = t => parts.find(p => p.type === t).value;

  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));

  return { day, mins: parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10) };

}

function renderStatus() {

  const { day, mins } = nowInRD();
  const today = CONFIG.hours[day];

  let open = false;
  let txt;

  if (today && mins >= today[0] * 60 && mins < today[1] * 60) {

    open = true;
    txt = `Abierto ahora · cierra a las ${fmtHour(today[1])}`;

  } else if (today && mins < today[0] * 60) {

    txt = `Cerrado · abre hoy a las ${fmtHour(today[0])}`;

  } else {

    /* Busca el próximo día con horario */
    let n = 1;
    while (n < 8 && !CONFIG.hours[(day + n) % 7]) n++;

    const next = CONFIG.hours[(day + n) % 7];
    const names = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

    txt = next
      ? `Cerrado · abre ${n === 1 ? "mañana" : "el " + names[(day + n) % 7]} a las ${fmtHour(next[0])}`
      : "Cerrado";

  }

  $("#status").classList.toggle("is-open", open);
  $("#statusTxt").textContent = txt;

  /* Resalta el día de hoy en la tabla de horario */
  $$("#hours li").forEach(li => {
    const days = li.dataset.days.split(",").map(Number);
    li.classList.toggle("today", days.includes(day));
  });

}


/* ---------- Menú ---------- */

let category = "Todos";


function card(p, i) {

  const prices = p.v.map(v => v[2]);
  const min = Math.min(...prices);
  const max = Math.max(...prices);

  const media = h("div", { className: "card-media tone-" + p.tone }, photo(p, 0, { eager: i < 4 }));

  if (p.badge) {
    media.append(h("span", { className: "badge", textContent: p.badge }));
  }

  const more = h("button", {
    type: "button",
    className: "btn btn-ghost btn-sm",
    textContent: p.v.length > 1 ? "Opciones" : "Detalles"
  });

  more.onclick = () => openProduct(p);

  const quick = h("button", {
    type: "button",
    className: "add",
    ariaLabel: `Agregar ${p.name}, ${p.v[0][0]}`,
    title: `Agregar 1 · ${p.v[0][0]}`,
    textContent: "+"
  });

  quick.onclick = () => {
    addToCart(p, 0, 1);
    toast(`Agregado: ${p.name} · ${p.v[0][0]}`);
    if (!REDUCED_MOTION) {
      quick.classList.remove("pop");
      void quick.offsetWidth;
      quick.classList.add("pop");
    }
  };

  const el = h(
    "article",
    { className: "card" },

    media,

    h(
      "div",
      { className: "card-body" },

      h("span", { className: "tag", textContent: p.cat }),

      h("h3", { textContent: p.name }),

      h("p", { className: "card-sub", textContent: p.sub }),

      h(
        "div",
        { className: "card-foot" },

        h("p", { className: "price" },
          min === max
            ? moneyShort(min)
            : h("span", {}, h("small", { textContent: "desde " }), moneyShort(min))
        ),

        h("div", { className: "card-actions" }, more, quick)
      )

    )

  );

  el.style.setProperty("--i", i);

  return el;

}


/* ---------- Filtrar menú ---------- */

function renderCatalog() {

  const q = norm($("#q").value);

  const list = PRODUCTS.filter(p =>

    (category === "Todos" || p.cat === category) &&

    norm([
      p.name,
      p.cat,
      p.sub,
      ...p.v.map(v => v[0] + " " + v[1])
    ].join(" ")).includes(q)

  );

  $("#grid").replaceChildren(...list.map(card));

  $("#count").textContent =
    list.length + (list.length === 1 ? " producto" : " productos") +
    (category !== "Todos" ? ` en ${category}` : "");

  $("#empty").hidden = list.length > 0;

}


/* ---------- Categorías ---------- */

function setCategory(c) {

  category = c;

  renderChips();
  renderCatalog();

}

function renderChips() {

  $("#chips").replaceChildren(...CATEGORIES.map(c => {

    const b = h("button", {
      type: "button",
      className: "chip",
      textContent: c
    });

    b.setAttribute("aria-pressed", c === category);

    b.onclick = () => setCategory(c);

    return b;

  }));

}

/* Enlaces externos al menú que ya traen un filtro (sección Encargos) */
$$("[data-filter]").forEach(a => {

  a.addEventListener("click", () => {
    $("#q").value = "";
    setCategory(a.dataset.filter);
  });

});


/* ---------- Detalle de producto ---------- */

let cur = null;
let sel = 0;

const qtyVal = () => clampQty($("#qty").value);


function updateDetail() {

  const v = cur.v[sel];
  const n = qtyVal();

  $("#pSubtotal").textContent = money(v[2] * n);

  $("#pWa").href = wa(
    `Hola, quiero ${n} de: ${cur.name} – ${v[0]} (${v[1]}), ${money(v[2])} c/u. ¿Está disponible?`
  );

}


function openProduct(p) {

  cur = p;
  sel = 0;

  $("#qty").value = 1;

  $("#pPhoto").className = "p-photo tone-" + p.tone;
  $("#pPhoto").replaceChildren(photo(p, 0, { eager: true }));
  $("#pCat").textContent = p.cat;
  $("#pName").textContent = p.name;
  $("#pSub").textContent = p.sub;

  $("#variants").replaceChildren(...p.v.map((v, i) => {

    const r = h("input", {
      type: "radio",
      name: "variant",
      checked: i === 0
    });

    r.onchange = () => {
      sel = i;
      if (v[3]) $("#pPhoto").replaceChildren(photo(p, i, { eager: true }));
      updateDetail();
    };

    return h(
      "label",
      { className: "opt" },
      r,
      h("span", {},
        h("b", { textContent: v[0] }),
        h("small", { textContent: v[1] })
      ),
      h("strong", { textContent: money(v[2]) })
    );

  }));

  updateDetail();

  openDlg($("#pDlg"));

}


/* ---------- Controles de cantidad ---------- */

$("#minus").onclick = () => {
  $("#qty").value = Math.max(1, qtyVal() - 1);
  updateDetail();
};

$("#plus").onclick = () => {
  $("#qty").value = Math.min(999, qtyVal() + 1);
  updateDetail();
};

$("#qty").oninput = updateDetail;

$("#qty").onblur = () => {
  $("#qty").value = qtyVal();
  updateDetail();
};


/* ---------- Agregar al pedido ---------- */

$("#add").onclick = () => {

  const n = qtyVal();

  addToCart(cur, sel, n);

  closeDlg($("#pDlg"));

  toast(`Agregado: ${n} × ${cur.name} ✓`);

};


/* ---------- Eventos generales ---------- */

$$("[data-cart]").forEach(b => {
  b.onclick = () => openDlg($("#cDlg"));
});

$("#orderForm").addEventListener("submit", sendOrder);

$("#clear").onclick = () => {

  if (confirm("¿Vaciar tu pedido?")) {

    cart = {};

    save();
    renderCart();

  }

};

$("#q").addEventListener("input", renderCatalog);


/* ---------- Micro-interacciones al hacer scroll ---------- */

/* Header: se compacta y gana sombra al bajar */
function onScroll() {
  $("#hdr").classList.toggle("is-scrolled", window.scrollY > 8);
}

window.addEventListener("scroll", onScroll, { passive: true });

/* Entrada suave de secciones al aparecer en pantalla */
function initReveal() {

  const els = $$("[data-reveal]");

  if (REDUCED_MOTION || !("IntersectionObserver" in window)) {
    els.forEach(e => e.classList.add("is-in"));
    return;
  }

  const io = new IntersectionObserver(entries => {

    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      }
    });

  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  els.forEach(e => io.observe(e));

}


/* ---------- Inicio ---------- */

$("#year").textContent = new Date().getFullYear();

applyContactLinks();

initClientForm();

renderChips();

renderCatalog();

renderCart();

renderStatus();

setInterval(renderStatus, 60 * 1000);

onScroll();

initReveal();
