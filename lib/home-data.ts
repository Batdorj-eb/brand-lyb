export type Shop = {
  slug: string;
  name: string;
  mark: string;
  color: string;
};

export const shops: Shop[] = [
  { slug: "nomad", name: "Номад", mark: "Н", color: "#ea580c" },
  { slug: "arva", name: "Арва", mark: "А", color: "#db2777" },
  { slug: "sarnai", name: "Сарнай", mark: "С", color: "#7c3aed" },
  { slug: "tumen", name: "Түмэн", mark: "Т", color: "#2563eb" },
  { slug: "altan", name: "Алтан", mark: "Ал", color: "#ca8a04" },
  { slug: "khoton", name: "Хотон", mark: "Х", color: "#059669" },
  { slug: "gerel", name: "Гэрэл", mark: "Г", color: "#dc2626" },
  { slug: "orgil", name: "Оргил", mark: "О", color: "#0284c7" },
  { slug: "mandal", name: "Мандал", mark: "М", color: "#4f46e5" },
  { slug: "naran", name: "Наран", mark: "На", color: "#d97706" },
  { slug: "dalai", name: "Далай", mark: "Д", color: "#0f766e" },
  { slug: "erdenet", name: "Эрдэнэ", mark: "Э", color: "#b45309" },
  { slug: "soyol", name: "Соёл", mark: "Со", color: "#9333ea" },
  { slug: "khuvsgul", name: "Хөвсгөл", mark: "Хө", color: "#0369a1" },
];

export const categories = [
  "Тоглоом, бэлэг",
  "Электроник",
  "Спорт, аялал",
  "Тоглоом",
  "CD / DVD",
  "Ном",
  "Эмэгтэй хувцас",
  "Эрэгтэй хувцас",
];

export const coupons = [
  {
    value: "15%",
    title: "Шинэ худалдан авагчид",
    detail: "Анхны захиалгад",
  },
  {
    value: "20,000₮",
    title: "Номад дэлгүүр",
    detail: "50,000₮-өөс дээш",
  },
];

export const news = [
  { date: "11.05", fresh: true, title: "Нээлтийн долоо хоног эхэллээ" },
  { date: "11.03", fresh: true, title: "Хүргэлтийн бүсэд Дархан нэмэгдлээ" },
  { date: "10.28", fresh: false, title: "Дэлгүүр нээх хүсэлтийн нөхцөл шинэчлэгдлээ" },
];

export const popularBrands = [
  { name: "Номад", word: "NOMAD", color: "#c2410c" },
  { name: "Арва", word: "ARVA", color: "#be185d" },
  { name: "Сарнай", word: "SARNAI", color: "#6d28d9" },
  { name: "Түмэн", word: "TUMEN", color: "#1d4ed8" },
  { name: "Алтан", word: "ALTAN", color: "#a16207" },
  { name: "Гэрэл", word: "GEREL", color: "#b91c1c" },
  { name: "Наран", word: "NARAN", color: "#c2410c" },
  { name: "Оргил", word: "ORGIL", color: "#0369a1" },
];

export type FeaturedProduct = {
  id: string;
  name: string;
  shop: string;
  price: string;
  tone: string;
};

export const featuredGroups: { id: string; label: string; products: FeaturedProduct[] }[] = [
  {
    id: "clothes",
    label: "Хувцас",
    products: [
      product("c1", "Ноосон цамц", "Номад", "89,000₮", "#c2410c"),
      product("c2", "Өвлийн пальто", "Сарнай", "245,000₮", "#7c3aed"),
      product("c3", "Арьсан гутал", "Алтан", "189,000₮", "#a16207"),
      product("c4", "Маалинган цамц", "Арва", "64,000₮", "#be185d"),
      product("c5", "Спорт өмд", "Оргил", "79,000₮", "#0369a1"),
      product("c6", "Ноолууран ороолт", "Гэрэл", "120,000₮", "#b91c1c"),
    ],
  },
  {
    id: "electronics",
    label: "Электроник",
    products: [
      product("e1", "Утасгүй чихэвч", "Түмэн", "159,000₮", "#1d4ed8"),
      product("e2", "Зөөврийн цэнэглэгч", "Оргил", "45,000₮", "#0369a1"),
      product("e3", "Ухаалаг цаг", "Наран", "210,000₮", "#c2410c"),
      product("e4", "Bluetooth чанга яригч", "Түмэн", "98,000₮", "#2563eb"),
      product("e5", "Гар чийдэн", "Номад", "32,000₮", "#ea580c"),
      product("e6", "Таблет гэр", "Мандал", "28,000₮", "#4f46e5"),
    ],
  },
  {
    id: "home",
    label: "Гэр ахуй",
    products: [
      product("h1", "Шаазан аяганы ком", "Наран", "54,000₮", "#d97706"),
      product("h2", "Маалинган даавуу", "Сарнай", "76,000₮", "#7c3aed"),
      product("h3", "Модон тавиур", "Номад", "135,000₮", "#c2410c"),
      product("h4", "Шилэн ваар", "Гэрэл", "42,000₮", "#dc2626"),
      product("h5", "Гал тогооны иж бүрдэл", "Алтан", "88,000₮", "#a16207"),
      product("h6", "Хөнжил", "Хотон", "96,000₮", "#059669"),
    ],
  },
  {
    id: "beauty",
    label: "Гоо сайхан",
    products: [
      product("b1", "Нүүрний тос", "Арва", "48,000₮", "#db2777"),
      product("b2", "Уруулын будаг", "Сарнай", "36,000₮", "#9333ea"),
      product("b3", "Үнэртэй ус", "Алтан", "165,000₮", "#ca8a04"),
      product("b4", "Нарны тос", "Наран", "39,000₮", "#d97706"),
      product("b5", "Үсний тос", "Гэрэл", "27,000₮", "#be123c"),
      product("b6", "Гар тос", "Арва", "22,000₮", "#e11d48"),
    ],
  },
  {
    id: "toys",
    label: "Тоглоом",
    products: [
      product("t1", "Модон блок", "Хотон", "35,000₮", "#059669"),
      product("t2", "Эвлүүлдэг тоглоом", "Мандал", "58,000₮", "#4f46e5"),
      product("t3", "Зөөлөн тоглоом", "Сарнай", "41,000₮", "#7c3aed"),
      product("t4", "Ширээний тоглоом", "Түмэн", "72,000₮", "#2563eb"),
      product("t5", "Өнгөт харандаа", "Наран", "18,000₮", "#d97706"),
      product("t6", "Машин загвар", "Оргил", "64,000₮", "#0284c7"),
    ],
  },
  {
    id: "books",
    label: "Ном",
    products: [
      product("k1", "Орчин үеийн тууж", "Соёл", "28,000₮", "#9333ea"),
      product("k2", "Хүүхдийн үлгэр", "Хотон", "19,000₮", "#059669"),
      product("k3", "Жорны ном", "Наран", "34,000₮", "#d97706"),
      product("k4", "Аяллын тэмдэглэл", "Далай", "31,000₮", "#0f766e"),
      product("k5", "Зурган цомог", "Гэрэл", "46,000₮", "#dc2626"),
      product("k6", "Яруу найраг", "Соёл", "24,000₮", "#7e22ce"),
    ],
  },
];

function product(id: string, name: string, shop: string, price: string, tone: string): FeaturedProduct {
  return { id, name, shop, price, tone };
}
