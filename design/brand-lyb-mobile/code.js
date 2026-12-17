/* global figma */
/* Brand Lyb mobile — shared scene model for Figma and the offline preview. */
const W = 390;
const H = 844;
const BODY_FONT = "Inter";
const DISPLAY_FONT = "Cormorant Garamond";
const C = {
  paper: "#F8F4EB", white: "#FFFCF6", ink: "#211A16", muted: "#6A5D52",
  line: "#DED1C1", copper: "#D7976F", rust: "#8C4425", peach: "#F1E2D3",
  mint: "#E3EBE1", green: "#24563D", cocoa: "#271D18",
  champagne: "#EBC4A3", ivory: "#EFE0CF", bronze: "#684B3C",
};

function layer(p, type, name, x, y, w, h, extra = {}) {
  const node = { type, name, x, y, w, h, ...extra };
  p.push(node);
  return node;
}
const box = (p, name, x, y, w, h, fill, r = 0, stroke) =>
  layer(p, "box", name, x, y, w, h, { fill, r, stroke });
const text = (p, value, x, y, w, size, o = {}) =>
  layer(p, "text", value.replace(/\n/g, " "), x, y, w, (o.lh || Math.ceil(size * 1.24)) * value.split("\n").length,
    { value, size, fill: o.color || C.ink, weight: o.weight || 400, align: o.align || "left", tracking: o.tracking || 0, family: o.family || BODY_FONT });
const vector = (p, name, x, y, w, h, view, art) => layer(p, "svg", name, x, y, w, h, { view, art });
const group = (p, name, x, y, w, h, draw, to) => {
  const children = [];
  draw(children);
  return layer(p, "group", name, x, y, w, h, { children, to });
};
const tag = (p, value, x, y, w, color = C.rust) => text(p, value, x, y, w, 10, { weight: 600, tracking: 1.75, color });
const display = (p, value, x, y, w, size, { color = C.ink, align = "left" } = {}) =>
  text(p, value, x, y, w, size, { family: DISPLAY_FONT, weight: 600, tracking: size >= 34 ? -0.5 : 0, color, align, lh: Math.ceil(size * 1.1) });
const title = (p, value, x, y, w, size = 32, color = C.ink) =>
  display(p, value, x, y, w, size, { color });
const rule = (p, x, y, w) => box(p, "Divider", x, y, w, 1, C.line);

const icons = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',
  home: '<path d="m3 10 9-7 9 7v10H3zM9 20v-6h6v6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  shop: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6M3 10c0 3 6 3 6 0 0 3 6 3 6 0 0 3 6 3 6 0M10 20v-5h4v5"/>',
  phone: '<path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2c-3-1-6-4-7-7l2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  shield: '<path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5z"/><path d="m8 11 3 3 5-5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m3 17 5-4 4 3 4-5 5 5"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m10 3-1 3-3 1-3 3v4l3 3 3 1 1 3h4l1-3 3-1 3-3v-4l-3-3-3-1-1-3z"/>',
  signal: '<path d="M4 17v-2m4 2v-5m4 5V9m4 8V6m4 11V3"/>',
  battery: '<rect x="2" y="6" width="18" height="12" rx="3"/><path d="M22 10v4M5 12h11" stroke-width="3"/>',
};
function icon(p, key, x, y, size = 20, color = C.ink) {
  vector(p, `Icon / ${key}`, x, y, size, size, "0 0 24 24",
    `<g fill="none" stroke="${color}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</g>`);
}
function logo(p, x, y, w, color) {
  vector(p, "LYB / existing wordmark", x, y, w, w * 72 / 176, "0 0 176 72",
    `<path fill="${color}" d="M4 4h22v42h28v22H4zM66 4h36L84 68z"/><path fill="${color}" fill-rule="evenodd" d="M114 4h26c20 0 28 8 28 18 0 10-10 16-22 18 14 2 24 8 24 18 0 10-10 10-24 10h-32V4zm16 12h12c8 0 12 3 12 7s-4 7-12 7h-12V16zm0 30h16c9 0 13 3 13 8s-4 8-13 8h-16V46z"/>`);
}
function status(p, dark = false) {
  const color = dark ? C.white : C.ink;
  text(p, "9:41", 27, 16, 55, 13, { color, weight: 700 });
  icon(p, "signal", 322, 15, 15, color);
  icon(p, "battery", 344, 14, 19, color);
}
function header(p, label, back, brand = false) {
  status(p);
  if (back) group(p, "Буцах", 20, 42, 44, 44, p => {
    box(p, "Button", 0, 0, 44, 44, C.white, 8, C.line);
    icon(p, "back", 12, 12);
  }, back);
  if (brand) logo(p, 22, 53, 65, C.ink);
  else text(p, label, 72, 55, 246, 15, { align: "center", weight: 700 });
  if (brand) tag(p, label, 176, 58, 194, C.muted);
  rule(p, 0, 97, W);
}
function button(p, label, x, y, w, to, { mode = "copper", symbol, h = 52 } = {}) {
  const fill = mode === "dark" ? C.ink : mode === "outline" ? C.white : C.copper;
  const color = mode === "dark" ? C.white : C.ink;
  return group(p, label, x, y, w, h, p => {
    box(p, "Button surface", 0, 0, w, h, fill, 8, mode === "outline" ? C.line : undefined);
    text(p, label, symbol ? 13 : 3, (h - 18) / 2, w - (symbol ? 49 : 6), 14, { weight: 600, align: "center", color });
    if (symbol) icon(p, symbol, w - 35, (h - 19) / 2, 19, color);
  }, to);
}
function chip(p, label, x, y, w, { kind = "plain", to, symbol, h = 32 } = {}) {
  const fill = kind === "green" ? C.mint : kind === "orange" ? C.peach : C.white;
  const color = kind === "green" ? C.green : kind === "orange" ? C.rust : C.ink;
  group(p, label, x, y, w, h, p => {
    box(p, "Pill", 0, 0, w, h, fill, h / 2, kind === "plain" ? C.line : undefined);
    if (symbol) icon(p, symbol, 8, (h - 14) / 2, 14, color);
    text(p, label, symbol ? 25 : 4, (h - 14) / 2, w - (symbol ? 30 : 8), 11, { weight: 700, align: "center", color });
  }, to);
}
function dock(p, active) {
  box(p, "Navigation surface", 0, 762, W, 82, C.white);
  rule(p, 0, 762, W);
  [["Нүүр", "home", "home"], ["Хайлт", "search", "search"], ["Зарах", "plus", "login"]].forEach(([name, glyph, to], i) => {
    group(p, name, 13 + i * 122, 770, 120, 55, p => {
      const current = name === active;
      if (current) box(p, "Selected tab", 36, 0, 48, 30, C.peach, 15);
      icon(p, glyph, 50, 5, 20, current ? C.rust : C.muted);
      text(p, name, 0, 34, 120, 11, { weight: current ? 700 : 500, align: "center", color: current ? C.rust : C.muted });
    }, name !== active ? to : undefined);
  });
  box(p, "Home indicator", 140, 833, 110, 4, C.ink, 2);
}
function contact(p, leftW = 212) {
  box(p, "Contact dock", 0, 762, W, 82, C.white);
  rule(p, 0, 762, W);
  button(p, "Дэлгүүр рүү залгах", 20, 772, leftW, undefined, { mode: "dark", symbol: "phone", h: 48 });
  button(p, "И-мэйл", 30 + leftW, 772, 340 - leftW, undefined, { mode: "outline", symbol: "mail", h: 48 });
  box(p, "Home indicator", 140, 833, 110, 4, C.ink, 2);
}
function search(p, y, query, to) {
  group(p, query || "Хайлт эхлүүлэх", 20, y, 350, 50, p => {
    box(p, "Search field", 0, 0, 350, 50, C.white, 8, C.line);
    icon(p, "search", 14, 15);
    text(p, query || "Бараа, брэнд, дэлгүүр хайх", 43, 16, 275, 14, { color: query ? C.ink : C.muted, weight: query ? 600 : 400 });
  }, to);
}
function field(p, label, value, y, { x = 20, w = 350, h = 44, select = false, filled = false } = {}) {
  group(p, `Field / ${label}`, x, y, w, h + 22, p => {
    text(p, label, 0, 0, w, 12, { weight: 700 });
    box(p, "Input surface", 0, 22, w, h, C.white, 8, C.line);
    text(p, value, 12, 35, w - (select ? 48 : 25), 13, { color: filled ? C.ink : C.muted });
    if (select) icon(p, "down", w - 31, 35, 18, C.muted);
  });
}
function heading(p, label, y, trailing, to) {
  title(p, label, 20, y, trailing ? 250 : 350, 22);
  if (trailing) group(p, trailing, 242, y - 10, 128, 44, p =>
    text(p, trailing, 0, 14, 128, 11, { color: C.rust, weight: 700, align: "right" }), to);
}
function intro(p, kicker, headline, subtitle, y = 122) {
  tag(p, kicker, 20, y, 350);
  title(p, headline, 20, y + 19, 350, 37);
  text(p, subtitle, 20, y + 66, 350, 13, { color: C.muted, lh: 19 });
}

function art(p, kind, x, y, w, h) {
  if (kind === "palais") {
    group(p, "Барааны зураг / Palais PM", x, y, w, h, p => {
      box(p, "Photo backdrop", 0, 0, w, h, "#E9DBCA", 8);
      const side = Math.min(w - 18, h - 16);
      layer(p, "photo", "Louis Vuitton Palais PM", (w - side) / 2, (h - side) / 2, side, side);
    });
    return;
  }
  const [bg, accent] = { shoe: ["#E9DBCA", "#B88A5E"], bag: ["#DCE5DB", "#8DA693"], head: ["#E7E1EC", "#A297B6"], bottle: ["#F0E0D7", "#B97D6D"], campaign: ["#754530", "#D29565"] }[kind];
  group(p, `Illustration / ${kind}`, x, y, w, h, p => {
    box(p, "Backdrop", 0, 0, w, h, bg, 8);
    if (kind === "campaign") box(p, "Copper keyline", 6, 6, w - 12, h - 12, bg, 5, "#AD7655");
    const pieces = {
      shoe: `<path d="M40 104c23-2 38-15 58-43l14 7 9 19 24 13 23 3q18 5 18 20v12H35q-13-2-12-14 0-11 17-17Z" fill="#282521"/><path d="m43 112 27-9 24-29 12 3 10 19 25 14 26 4 8 8H34Z" fill="#F5E9D3"/><path d="m72 106 21-7 21-5 12 8-30 6-17 10H61Z" fill="#C86A39"/><path d="M25 124h162v8q0 8-12 8H38q-13-2-13-10Z" fill="#FFF8EC"/><path d="m101 83 11 4m-18 4 13 4m-22 3 13 4" stroke="#282521" stroke-width="3" stroke-linecap="round"/><path d="M39 135h131" stroke="#282521" stroke-width="2" stroke-linecap="round"/>`,
      bag: `<path d="M78 64V54a22 22 0 0 1 44 0v10" fill="none" stroke="#233D35" stroke-width="7"/><path d="M62 65q38-19 76 0l11 59q2 15-12 16H63q-14-1-12-16Z" fill="#28463C"/><rect x="64" y="97" width="72" height="31" rx="8" fill="#587765"/><path d="M70 101h60M65 76h70" stroke="#C3D0A7" stroke-width="3"/><rect x="93" y="82" width="14" height="10" rx="2" fill="#D9DEB9"/>`,
      head: `<path d="M54 108V91a46 46 0 0 1 92 0v17" fill="none" stroke="#302740" stroke-width="12"/><path d="M61 91a39 39 0 0 1 78 0" fill="none" stroke="#77678D" stroke-width="4"/><rect x="43" y="96" width="28" height="44" rx="13" fill="#302740"/><rect x="129" y="96" width="28" height="44" rx="13" fill="#302740"/><path d="M65 103v30m70-30v30" stroke="#A498B7" stroke-width="4"/>`,
      bottle: `<rect x="82" y="43" width="36" height="20" rx="4" fill="#362723"/><path d="M89 63h22v11l10 10v44q0 11-11 11H90q-11 0-11-11V84l10-10Z" fill="#973F32"/><rect x="79" y="91" width="42" height="25" fill="#F8C0A2"/><path d="M90 101h20m-16 5h12" stroke="#552A22" stroke-width="2"/>`,
      campaign: `<g transform="rotate(13 108 93)"><path d="M59 57h98l16 86H45Z" fill="#231C19"/><path d="M50 54h96l-5 83H34Z" fill="#FFEBCC"/><path d="M76 58V42a18 18 0 0 1 36 0v16" fill="none" stroke="#231C19" stroke-width="7" stroke-linecap="round"/><path d="M62 78h12v23h14v11H62zm31 0h18l-9 34zm24 0h11q9 0 9 8 0 5-6 7 7 1 7 8 0 11-10 11h-11z" fill="#231C19"/><path d="M124 84h4q4 0 4 3t-4 3h-4zm0 13h5q4 0 4 4t-4 4h-5z" fill="#FFEBCC"/></g>`,
    };
    const sw = Math.min(w, h * 1.25);
    const sh = Math.min(h, w * 0.8);
    vector(p, "Editable product vector", (w - sw) / 2, (h - sh) / 2, sw, sh, "0 0 200 160",
      `<circle cx="100" cy="82" r="64" fill="${accent}" opacity=".22"/><circle cx="100" cy="82" r="67" fill="none" stroke="${accent}" opacity=".65"/><ellipse cx="100" cy="139" rx="64" ry="7" fill="#201B17" opacity=".12"/>${pieces[kind]}`);
  });
}
const demoShop = { name: "Urban Step", owner: "Б. Номин", bankName: "ХААН Банк", accountNumber: "0000000000" };
const item = {
  palais: { name: "Palais PM цүнх", brand: "LOUIS VUITTON", shop: demoShop.name, price: "4,850,000₮", kind: "palais", to: "product" },
  bag: { name: "Daypack 14 цүнх", brand: "FIELD GOODS", shop: "Field Supply", price: "129,000₮", kind: "bag" },
  head: { name: "Sound 02 чихэвч", brand: "TONE LAB", shop: "Tone Market", price: "159,000₮", kind: "head" },
  bottle: { name: "Amber үнэртэн", brand: "AMBER HOUSE", shop: "Urban Step", price: "89,000₮", kind: "bottle" },
};
function card(p, i, x, y) {
  group(p, `Product / ${i.name}`, x, y, 169, 190, p => {
    box(p, "Card surface", 0, 0, 169, 190, C.white, 9, C.line);
    art(p, i.kind, 5, 5, 159, 102);
    if (i.verified) chip(p, "Authentic", 10, 76, 86, { kind: "green", symbol: "shield", h: 24 });
    tag(p, i.brand, 11, 115, 150, C.rust);
    title(p, i.name, 11, 129, 147, 16);
    text(p, i.price, 11, 149, 147, 14, { weight: 600 });
    text(p, i.shop, 11, 170, 147, 11, { color: C.muted });
  }, i.to);
}
function tile(p, label, meta, x, y, w, symbol, to) {
  group(p, label, x, y, w, 66, p => {
    box(p, "Row surface", 0, 0, w, 66, C.white, 8, C.line);
    box(p, "Icon well", 11, 12, 42, 42, C.peach, 7);
    icon(p, symbol, 22, 23, 20, C.rust);
    text(p, label, 64, 13, w - 106, 14, { weight: 700 });
    text(p, meta, 64, 34, w - 106, 11, { color: C.muted });
    if (to) icon(p, "arrow", w - 35, 23, 20);
  }, to);
}

const sections = [
  { name: "01   /   КАТАЛОГ", rows: ["welcome", "home", "search", "product", "payment", "shop", "brand", "empty"], note: "Зочлох → хайх → бараа үзэх → дэлгүүрийн данс харах" },
  { name: "02   /   ДЭЛГҮҮРИЙН АДМИН", rows: ["register", "login", "seller", "settings", "new", "published"], note: "Бүртгүүлэх эсвэл нэвтрэх → дэлгүүрээ тохируулах → бараа нэмэх" },
  { name: "03   /   СИСТЕМИЙН АДМИН", rows: ["system", "verify", "verified"], note: "Authentic хүснэгт → барааг баталгаажуулах" },
];
const screens = {};
function screen(id, name, route, draw, fill = C.paper) {
  const layers = [];
  draw(layers);
  screens[id] = { id, name, route, fill, layers };
}
screen("welcome", "Эхлэх", "/", p => {
  status(p, true);
  logo(p, 22, 59, 92, C.white);
  box(p, "Copper hairline", 24, 117, 36, 1, C.copper);
  tag(p, "ОЛОН ДЭЛГҮҮР · НЭГ ХАЯГ", 24, 136, 342, C.champagne);
  title(p, "Lyb-д тавтай\nморил.", 23, 155, 344, 60, C.white);
  text(p, "Дэлгүүрүүдийн барааг нэг дороос үз.\nЭсвэл өөрийн дэлгүүрээ нээгээрэй.", 24, 298, 342, 15, { color: C.ivory, lh: 22 });
  art(p, "campaign", 22, 365, 346, 218);
  button(p, "Дэлгүүрээр зочлох", 22, 617, 346, "home", { symbol: "arrow", h: 55 });
  button(p, "Дэлгүүр бүртгүүлэх", 22, 685, 346, "register", { mode: "outline", h: 55 });
  text(p, "BRAND LYB  /  МОНГОЛ ХУДАЛДАА", 22, 785, 346, 10, { color: C.ivory, tracking: 1.5, align: "center" });
}, C.cocoa);
screen("home", "Каталогийн нүүр", "/home", p => {
  header(p, "ОЛОН ДЭЛГҮҮР · НЭГ ХАЯГ", undefined, true);
  search(p, 112, "", "search");
  chip(p, "Бүх ангилал", 20, 174, 98, { kind: "orange", to: "search", h: 44 });
  chip(p, "Эрэгтэй хувцас", 125, 174, 120, { to: "search", h: 44 });
  chip(p, "Гоо сайхан", 252, 174, 96, { h: 44 });
  group(p, "Долоо хоногийн онцлох брэнд", 20, 231, 350, 174, p => {
    box(p, "Campaign surface", 0, 0, 350, 174, C.cocoa, 10, C.bronze);
    art(p, "campaign", 211, 10, 129, 154);
    tag(p, "ТӨЛБӨРТЭЙ БАЙРШИЛ", 16, 20, 185, C.champagne);
    title(p, "Долоо хоногийн\nонцлох брэнд", 16, 43, 191, 25, C.white);
    text(p, "Louis Vuitton", 16, 108, 180, 13, { color: C.ivory, weight: 600 });
    text(p, "Брэнд үзэх  →", 16, 139, 180, 12, { color: C.champagne, weight: 600 });
  }, "brand");
  heading(p, "Дэлгүүрүүд", 426);
  tile(p, "Urban Step", "Хотын өдөр тутмын загвар", 20, 454, 350, "shop", "shop");
  heading(p, "Зарах бараа", 541);
  card(p, item.palais, 20, 569); card(p, item.bag, 201, 569);
  dock(p, "Нүүр");
});
screen("search", "Хайлтын үр дүн", "/home?q=palais&category=…", p => {
  header(p, "Хайлт", "home");
  intro(p, "КАТАЛОГ", "Бараа хайх", "Нэр, брэнд, дэлгүүрээр хайгаарай.");
  search(p, 218, "palais");
  chip(p, "Бүх ангилал", 20, 280, 98, { to: "home", h: 44 });
  chip(p, "Эмэгтэй хувцас", 125, 280, 120, { kind: "orange", h: 44 });
  chip(p, "Гоо сайхан", 252, 280, 96, { to: "empty", h: 44 });
  heading(p, "1 бараа олдлоо", 350);
  card(p, item.palais, 20, 384);
  dock(p, "Хайлт");
});
screen("empty", "Хайлт · үр дүнгүй", "/home?q=palais&category=…", p => {
  header(p, "Хайлт", "search");
  intro(p, "КАТАЛОГ", "Бараа хайх", "Нэр, брэнд, дэлгүүрээр хайгаарай.");
  search(p, 218, "palais", "search");
  chip(p, "Гоо сайхан", 20, 280, 96, { kind: "orange", h: 44 });
  box(p, "Empty state", 20, 350, 350, 242, C.white, 18, C.line);
  box(p, "Icon well", 167, 376, 56, 56, C.peach, 16);
  icon(p, "search", 181, 390, 28, C.rust);
  display(p, "Тохирох бараа алга", 28, 448, 334, 25, { align: "center" });
  text(p, "Хайлтын үг эсвэл ангиллаа өөрчилнө үү.", 28, 489, 334, 13, { color: C.muted, align: "center" });
  button(p, "Шүүлтүүр арилгах", 58, 526, 274, "home", { mode: "outline", h: 45 });
  dock(p, "Хайлт");
});
function productDetail(p, dimmed = false) {
  const to = id => dimmed ? undefined : id;
  header(p, "Барааны мэдээлэл", to("search"));
  art(p, item.palais.kind, 20, 112, 350, 276);
  group(p, "Louis Vuitton · брэнд үзэх", 20, 393, 160, 44, p => tag(p, "LOUIS VUITTON  ↗", 0, 14, 160), to("brand"));
  title(p, item.palais.name, 20, 436, 350, 43);
  text(p, item.palais.price, 20, 487, 350, 23, { weight: 600, tracking: -0.5 });
  text(p, "Monogram хээ, цайвар бариул,\nалтлаг цоожтой гар цүнх.", 20, 527, 350, 14, { lh: 21, color: C.muted });
  rule(p, 20, 585, 350);
  text(p, "Ангилал", 20, 600, 92, 12, { color: C.muted });
  text(p, "Эмэгтэй хувцас", 174, 600, 196, 12, { align: "right", weight: 600 });
  tile(p, demoShop.name, "Дэлгүүрийн хуудас, холбоо барих", 20, 652, 350, "shop", to("shop"));
  box(p, "Purchase dock", 0, 751, W, 93, C.white);
  rule(p, 0, 751, W);
  button(p, "Худалдан авах", 20, 766, 350, to("payment"), { mode: "dark", symbol: "arrow", h: 52 });
  box(p, "Home indicator", 140, 833, 110, 4, C.ink, 2);
}
screen("product", "Барааны дэлгэрэнгүй", "/products/[id]", p => productDetail(p));
screen("payment", "Худалдан авах · банкны данс", "/products/[id] · шилжүүлэг", p => {
  productDetail(p, true);
  group(p, "Шилжүүлгийн мэдээллийг хаах", 0, 0, W, 425, p => {
    const veil = box(p, "Scrim", 0, 0, W, 425, C.ink);
    veil.opacity = 0.62;
  }, "product");
  box(p, "Payment sheet", 0, 425, W, 419, C.white, 18);
  box(p, "Square-off sheet base", 0, 824, W, 20, C.white);
  box(p, "Sheet handle", 174, 437, 42, 4, C.line, 2);
  tag(p, "БАНКНЫ ШИЛЖҮҮЛЭГ", 20, 467, 270);
  group(p, "Хаах", 326, 450, 44, 44, p => {
    box(p, "Close button", 0, 0, 44, 44, C.paper, 8, C.line);
    icon(p, "close", 12, 12);
  }, "product");
  title(p, "Дэлгүүрийн данс", 20, 493, 350, 36);
  text(p, `${demoShop.name} · ${item.palais.name}`, 20, 540, 350, 13, { color: C.muted });
  box(p, "Bank details", 20, 568, 350, 150, C.paper, 9, C.line);
  text(p, demoShop.bankName, 34, 580, 320, 13, { weight: 600 });
  text(p, demoShop.accountNumber.replace(/(\d{4})(?=\d)/g, "$1 "), 34, 600, 320, 25, { weight: 600 });
  text(p, `Хүлээн авагч: ${demoShop.owner}`, 34, 636, 320, 12, { color: C.muted });
  rule(p, 34, 660, 322);
  text(p, "Шилжүүлэх дүн", 34, 680, 150, 12, { color: C.muted });
  text(p, item.palais.price, 189, 674, 166, 18, { weight: 600, align: "right" });
  tag(p, "ЖИШЭЭ МЭДЭЭЛЭЛ · БОДИТ ДАНС БИШ", 20, 736, 350);
  button(p, "Бараа руу буцах", 20, 764, 350, "product", { mode: "outline", h: 48 });
  box(p, "Home indicator", 140, 833, 110, 4, C.ink, 2);
});
screen("shop", "Дэлгүүрийн хуудас", "/shops/[slug]", p => {
  header(p, "Дэлгүүр", "home");
  box(p, "Shop masthead", 20, 112, 350, 177, C.cocoa, 10, C.bronze);
  box(p, "Shop monogram", 34, 132, 48, 48, C.cocoa, 6, C.copper);
  display(p, "U", 34, 139, 48, 30, { color: C.champagne, align: "center" });
  tag(p, "БҮРТГЭЛТЭЙ ДЭЛГҮҮР", 95, 143, 254, C.champagne);
  title(p, "Urban Step", 34, 190, 320, 43, C.white);
  text(p, "Хотын өдөр тутмын гутал, аксессуар.", 34, 245, 318, 13, { color: C.ivory });
  text(p, "Эзэмшигч: Б. Номин", 20, 307, 350, 12, { color: C.muted });
  heading(p, "Дэлгүүрийн бараа", 349);
  card(p, item.palais, 20, 385); card(p, item.bottle, 201, 385);
  contact(p);
});
screen("brand", "Брэндийн хуудас", "/brands/[slug]", p => {
  header(p, "Брэнд", "home");
  box(p, "Brand masthead", 20, 112, 350, 204, C.peach, 10, C.line);
  tag(p, "БРЭНД", 36, 133, 315);
  title(p, "Louis\nVuitton", 33, 161, 314, 42);
  chip(p, "Энэ 7 хоногт онцолсон · төлбөртэй", 35, 264, 246, { kind: "plain" });
  heading(p, "Энэ брэндийн бараа", 346);
  card(p, item.palais, 20, 383);
  dock(p, "");
});

screen("register", "Дэлгүүр бүртгүүлэх", "/register", p => {
  header(p, "Шинэ дэлгүүр", "welcome");
  intro(p, "БҮРТГЭЛ", "Дэлгүүр нээх", "Бүртгүүлээд дэлгүүрийн админ эрх аваарай.");
  field(p, "Дэлгүүрийн нэр", "Жишээ: Urban Step", 225);
  field(p, "Эзэмшигчийн нэр", "Овог, нэр", 302);
  field(p, "Утас", "8 оронтой дугаар", 379, { w: 166 });
  field(p, "И-мэйл", "name@example.com", 379, { x: 196, w: 174 });
  field(p, "Нууц үг", "Хамгийн багадаа 6 тэмдэгт", 456);
  field(p, "Банкны нэр", "ХААН Банк", 533, { w: 166 });
  field(p, "Дансны дугаар", "6–22 оронтой тоо", 533, { x: 196, w: 174 });
  field(p, "Товч тайлбар", "Дэлгүүр юу зардаг вэ?", 610, { h: 56 });
  button(p, "Бүртгээд админ руу орох", 20, 710, 350, "seller", { symbol: "arrow" });
  group(p, "Нэвтрэх", 20, 774, 350, 44, p => text(p, "Бүртгэлтэй юу?  Нэвтрэх →", 0, 14, 350, 12, { color: C.rust, align: "center", weight: 700 }), "login");
});
screen("login", "Админ нэвтрэх", "/admin/login", p => {
  header(p, "Админ нэвтрэх", "home");
  box(p, "Seller login masthead", 20, 121, 350, 171, C.cocoa, 10, C.bronze);
  logo(p, 36, 142, 58, C.white);
  title(p, "Эргээд тавтай\nморил.", 36, 181, 315, 33, C.white);
  tag(p, "АДМИН ЭРХЭЭРЭЭ НЭВТРЭХ", 20, 320, 350);
  field(p, "И-мэйл", "name@example.com", 355);
  field(p, "Нууц үг", "Нууц үгээ оруулна уу", 437);
  button(p, "Нэвтрэх", 20, 533, 350, "seller", { symbol: "arrow" });
  button(p, "Шинэ дэлгүүр бүртгүүлэх", 20, 598, 350, "register", { mode: "outline" });
});
function seller(p, published = false) {
  header(p, "Дэлгүүрийн админ", "home");
  intro(p, "ДЭЛГҮҮРИЙН АДМИН", "Urban Step", "Бараа болон дэлгүүрийн мэдээллээ удирдах.");
  button(p, "Бараа нэмэх", 20, 220, 350, "new", { symbol: "plus" });
  tile(p, "Дэлгүүрийн тохиргоо", "Нэр, зураг, холбогдох мэдээлэл", 20, 285, 350, "settings", "settings");
  let base = 390;
  if (published) {
    chip(p, "Бараа нэмэгдлээ", 20, 365, 145, { kind: "green", symbol: "check" });
    base += 40;
  }
  heading(p, "Миний бараа", base, "Дэлгүүр үзэх →", "shop");
  let listY = base + 36;
  if (published) {
    tile(p, "Step 02 пүүз", "Nomad Studio · 199,000₮", 20, listY, 350, "image");
    listY += 76;
  }
  tile(p, item.palais.name, `Louis Vuitton · ${item.palais.price}`, 20, listY, 350, "image", "product");
  tile(p, "Amber үнэртэн", "Amber House · 89,000₮", 20, listY + 76, 350, "image");
  button(p, "Гарах", 20, 741, 350, "login", { mode: "outline", h: 48 });
}
screen("seller", "Дэлгүүрийн удирдлага", "/admin · store_admin", p => seller(p));
screen("published", "Бараа нэмэгдсэн", "/admin · store_admin", p => seller(p, true));
screen("settings", "Дэлгүүрийн тохиргоо", "/admin · store_admin", p => {
  header(p, "Дэлгүүрийн тохиргоо", "seller");
  intro(p, "ДЭЛГҮҮР", "Мэдээлэл засах", "Каталогт харагдах мэдээллээ шинэчилнэ.");
  field(p, "Дэлгүүрийн нэр", demoShop.name, 225, { filled: true });
  field(p, "Эзэмшигчийн нэр", demoShop.owner, 299, { filled: true });
  field(p, "Утас", "Жишээ утас", 373, { w: 166, filled: true });
  field(p, "И-мэйл · зөвхөн харах", "urban@example.com", 373, { x: 196, w: 174 });
  field(p, "Банкны нэр", demoShop.bankName, 447, { w: 166, filled: true });
  field(p, "Дансны дугаар", demoShop.accountNumber, 447, { x: 196, w: 174, filled: true });
  field(p, "Товч тайлбар", "Хотын өдөр тутмын загвар, аксессуар.", 521, { h: 57, filled: true });
  tile(p, "Дэлгүүрийн зураг", "Зураг солих", 20, 617, 350, "image");
  button(p, "Хадгалах", 20, 720, 350, "seller", { symbol: "check" });
});
screen("new", "Шинэ бараа", "/admin · store_admin", p => {
  header(p, "Шинэ бараа", "seller");
  intro(p, "URBAN STEP", "Бараа нэмэх", "Үндсэн мэдээллээ оруулаад нийтлээрэй.");
  field(p, "Барааны нэр", "Step 02 пүүз", 221, { filled: true });
  field(p, "Үнэ", "199,000₮", 294, { w: 138, filled: true });
  field(p, "Ангилал", "Эрэгтэй хувцас", 294, { x: 169, w: 201, select: true });
  field(p, "Брэнд", "Nomad Studio", 367, { select: true });
  tile(p, "Барааны зураг", "Зураг байршуулах", 20, 451, 350, "image");
  field(p, "Тайлбар", "Бараагаа товч тайлбарлана уу", 533, { h: 62 });
  box(p, "Featured option", 20, 635, 350, 71, C.peach, 13);
  box(p, "Checkbox", 32, 650, 18, 18, C.white, 4, C.rust);
  text(p, "Брэндээ энэ 7 хоногт онцлох", 61, 647, 297, 13, { weight: 700 });
  text(p, "Төлбөрийн гарц одоогоор холбогдоогүй.", 61, 671, 297, 11, { color: C.rust });
  button(p, "Бараа нийтлэх", 20, 738, 350, "published", { symbol: "arrow" });
});

screen("system", "Системийн удирдлага", "/admin · system_admin", p => {
  header(p, "Системийн админ", "home");
  intro(p, "СИСТЕМИЙН АДМИН", "Удирдлага", "Каталог болон бүртгэлийг нэг дор удирдана.");
  tile(p, "Authentic баталгаа", "Барааг хянаж баталгаажуулах", 20, 222, 350, "shield", "verify");
  [["Дэлгүүр", "Бүртгэлтэй дэлгүүрүүд", "shop"], ["Хэрэглэгч", "Админ эрх ба хэрэглэгчид", "settings"],
    ["Бараа", "Каталогийн барааны жагсаалт", "image"], ["Брэнд", "Брэндийн жагсаалт", "image"],
    ["Онцлох", "Долоо хоногийн байршуулалт", "check"], ["Үйлдлийн түүх", "Админы үйлдлийн бүртгэл", "settings"]]
    .forEach(([label, hint, glyph], i) => tile(p, label, hint, 20, 299 + i * 73, 350, glyph));
  button(p, "Гарах", 20, 753, 350, "login", { mode: "outline", h: 48 });
});
function authentic(p, done) {
  header(p, "Authentic баталгаа", "system");
  intro(p, "СИСТЕМИЙН АДМИН", "Бараа батлах", "Барааг хянаад Authentic тэмдэг онооно.");
  art(p, "head", 20, 222, 350, 240);
  tag(p, "TONE LAB", 20, 486, 350);
  title(p, item.head.name, 20, 506, 350, 24);
  text(p, `${item.head.shop} · ${item.head.price}`, 20, 548, 350, 13, { color: C.muted });
  chip(p, done ? "Authentic" : "Баталгаажаагүй", 20, 584, done ? 96 : 129, { kind: done ? "green" : "plain", symbol: done ? "shield" : undefined });
  if (done) {
    text(p, "Authentic тэмдэг бараанд нэмэгдлээ.", 20, 645, 350, 14, { color: C.green, weight: 600 });
    button(p, "Удирдлага руу буцах", 20, 730, 350, "system", { mode: "outline" });
  } else {
    button(p, "Authentic болгох", 20, 730, 350, "verified", { symbol: "shield" });
  }
}
screen("verify", "Authentic · хянах", "/admin · system_admin", p => authentic(p, false));
screen("verified", "Authentic · баталсан", "/admin · system_admin", p => authentic(p, true));

function rgb(hex) {
  const n = Number.parseInt(hex.slice(1), 16);
  return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
}
const paint = color => [{ type: "SOLID", color: rgb(color) }];
const fonts = { 400: "Regular", 500: "Medium", 600: "Semi Bold", 700: "Bold" };
const font = weight => ({ family: BODY_FONT, style: fonts[weight] });
async function loadDisplayFont(api) {
  const available = await api.listAvailableFontsAsync();
  const choice = available.find(({ fontName }) =>
    fontName.family === DISPLAY_FONT && fontName.style.toLowerCase().replace(/[\s-]/g, "") === "semibold");
  if (!choice) return font(600);
  try {
    await api.loadFontAsync(choice.fontName);
    return choice.fontName;
  } catch {
    return font(600);
  }
}
async function buildFigma(api) {
  const [displayFont] = await Promise.all([
    loadDisplayFont(api),
    ...Object.keys(fonts).map(weight => api.loadFontAsync(font(weight))),
  ]);
  const original = api.currentPage;
  const page = api.createPage();
  page.name = "Brand Lyb / Mobile";
  const nodes = {};
  const links = [];
  let photoHash;
  try {
    await api.setCurrentPageAsync(page);
    function render(parent, description) {
      const d = description;
      let n;
      if (d.type === "text") {
        n = api.createText();
        n.fontName = d.family === DISPLAY_FONT ? displayFont : font(d.weight);
        n.fontSize = d.size;
        n.lineHeight = { unit: "PIXELS", value: d.h / d.value.split("\n").length };
        n.letterSpacing = { unit: "PIXELS", value: d.tracking };
        n.fills = paint(d.fill);
        n.textAlignHorizontal = d.align.toUpperCase();
        n.textAutoResize = "NONE";
        n.resize(d.w, d.h);
        n.characters = d.value;
        n.textAutoResize = "HEIGHT";
      } else if (d.type === "box") {
        n = api.createRectangle();
        n.resize(d.w, d.h);
        n.fills = paint(d.fill);
        n.cornerRadius = d.r;
        if (d.stroke) { n.strokes = paint(d.stroke); n.strokeAlign = "INSIDE"; }
      } else if (d.type === "photo") {
        if (!photoHash) photoHash = api.createImage(api.base64Decode(palaisPhoto())).hash;
        n = api.createRectangle();
        n.resize(d.w, d.h);
        n.fills = [{ type: "IMAGE", imageHash: photoHash, scaleMode: "FIT" }];
      } else if (d.type === "svg") {
        n = api.createNodeFromSvg(`<svg xmlns="http://www.w3.org/2000/svg" width="${d.w}" height="${d.h}" viewBox="${d.view}">${d.art}</svg>`);
      } else {
        n = api.createFrame();
        n.resize(d.w, d.h);
        n.fills = [];
        n.clipsContent = false;
        d.children.forEach(child => render(n, child));
        if (d.to) links.push([n, d.to]);
      }
      n.name = d.name;
      if (d.opacity !== undefined) n.opacity = d.opacity;
      parent.appendChild(n);
      n.x = d.x;
      n.y = d.y;
      return n;
    }
    const boardTitle = [];
    title(boardTitle, "Brand Lyb / Mobile", 0, 0, 1200, 48);
    text(boardTitle, "390 × 844   /   MN   /   MOBILE WEB   /   CORMORANT GARAMOND + INTER", 0, 65, 1200, 16, { color: C.muted, weight: 600, tracking: 1 });
    Object.values(C).forEach((value, i) => box(boardTitle, value, i * 48, 107, 40, 26, value, 6, C.line));
    boardTitle.forEach(d => render(page, d));
    let order = 0;
    sections.forEach((section, row) => {
      const y = 202 + row * 1000;
      const notes = [];
      title(notes, section.name, 0, y, 800, 24);
      text(notes, section.note, 0, y + 33, 940, 14, { color: C.muted });
      notes.forEach(d => render(page, d));
      section.rows.forEach((id, i) => {
        const s = screens[id];
        const frame = api.createFrame();
        page.appendChild(frame);
        frame.name = `${String(++order).padStart(2, "0")} · ${s.name}`;
        frame.resize(W, H);
        frame.x = i * (W + 36);
        frame.y = y + 68;
        frame.clipsContent = true;
        frame.fills = paint(s.fill);
        frame.setPluginData("route", s.route);
        nodes[id] = frame;
        s.layers.forEach(d => render(frame, d));
      });
    });
    for (const [node, destination] of links) {
      await node.setReactionsAsync([{ trigger: { type: "ON_CLICK" },
        actions: [{ type: "NODE", navigation: "NAVIGATE", destinationId: nodes[destination].id, transition: null }] }]);
    }
    page.flowStartingPoints = [
      { nodeId: nodes.welcome.id, name: "Каталог" },
      { nodeId: nodes.register.id, name: "Дэлгүүрийн админ" },
      { nodeId: nodes.system.id, name: "Системийн админ" },
    ];
    page.selection = [nodes.welcome, nodes.home, nodes.search];
    api.viewport.scrollAndZoomIntoView(page.selection);
    return { page, count: Object.keys(nodes).length, links: links.length, displayFont: displayFont.family };
  } catch (error) {
    await api.setCurrentPageAsync(original);
    page.remove();
    throw error;
  }
}

// Generated by embed-palais.cjs from the supplied product photograph.
function palaisPhoto() { return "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"; }

if (typeof module !== "undefined" && module.exports) module.exports = { W, H, C, BODY_FONT, DISPLAY_FONT, sections, screens, buildFigma };
if (typeof figma !== "undefined") {
  buildFigma(figma)
    .then(({ count, displayFont }) => figma.closePlugin(`Brand Lyb · ${count} mobile screens created.${displayFont !== DISPLAY_FONT ? " Cormorant Garamond unavailable; using Inter." : ""}`))
    .catch(error => figma.closePlugin(`Brand Lyb: ${error.message}`));
}
