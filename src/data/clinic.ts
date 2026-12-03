// Facts for the homepage. Every value comes from veon/client.json (fact ids in comments)
// or from the alt texts / labels of the client's current homepage (C-017). Nothing invented.
import type { ImageMetadata } from "astro";

import sizon from "../assets/sizon.webp";
import chaplyk from "../assets/chaplyk.webp";
import saparov from "../assets/saparov.webp";
import hrynchuk from "../assets/hrynchuk.webp";
import lopadchak from "../assets/lopadchak.webp";
import lytvynchuk from "../assets/lytvynchuk.webp";
import panasiuk from "../assets/panasiuk.webp";
import yesyp from "../assets/yesyp.webp";
import oppel from "../assets/oppel.webp";
import frax from "../assets/frax.webp";
import candela from "../assets/candela.webp";
import doublo from "../assets/doublo.webp";
import venus from "../assets/venus.webp";
import demeter from "../assets/demeter.webp";
import meister from "../assets/meister.webp";
import patroplus from "../assets/patroplus.webp";
import procedure from "../assets/procedure.webp";
import cabinet from "../assets/cabinet.webp";

export const NOTE_FUTURE = "Розділ у розробці";
export const NOTE_FORM = "Онлайн-заявка з'явиться у повній версії сайту";

// company.contacts, W-F002, W-F001, company.legal_name
export const contacts = {
  phoneMain: { label: "+38 073 500 07 07", href: "tel:+380735000707" },
  phones: [
    { label: "+38 073 500 07 07", href: "tel:+380735000707" },
    { label: "+38 066 500 07 07", href: "tel:+380665000707" },
    { label: "+38 068 500 07 07", href: "tel:+380685000707" },
  ],
  telegram: "https://t.me/panaceya_lviv",
  instagram: "https://www.instagram.com/panaceya_lviv/",
  address: "вул. Квітки-Основ'яненка, 26А",
  city: "79033, Львів",
  map: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Львів, вул. Квітки-Основ'яненка, 26А"),
  schedule: [
    { days: "Пн–Пт", time: "10:00–18:00" },
    { days: "Сб", time: "10:00–15:00" },
    { days: "Нд", time: "вихідний" },
  ],
  license: "Ліцензія МОЗ України №4264/Л-П від 18.09.2020",
  legal: "ТОВ «ЦДЕМ „ПАНАЦЕЯ“»",
  edrpou: "43735008",
};

export interface Price { what: string; price: string }
export interface Complaint {
  id: string;
  title: string;
  step: string;
  prices: Price[];
  image: ImageMetadata;
  caption: string;
}

// start: complaint index (W-F007, W-F008, company.products_services)
export const complaints: Complaint[] = [
  {
    id: "moles",
    title: "Родимки й новоутвори",
    step: "Огляд дерматолога з дерматоскопією, за потреби — видалення радіохвильовим методом",
    prices: [
      { what: "Дерматоскопія, 1–5 новоутворів", price: "600" },
      { what: "Видалення доброякісного новоутворення до 1 см²", price: "1 000" },
    ],
    image: oppel,
    caption: "Радіохвильовий хірургічний апарат Dr.Oppel ST-501",
  },
  {
    id: "acne",
    title: "Акне",
    step: "Лазерне лікування акне (вугрів)",
    prices: [],
    image: frax,
    caption: "Насадка Frax 1550 платформи Candela",
  },
  {
    id: "pigment",
    title: "Пігментні плями",
    step: "Лазерне видалення пігментних плям",
    prices: [],
    image: frax,
    caption: "Насадка Frax 1550 платформи Candela",
  },
  {
    id: "vessels",
    title: "Судини на обличчі",
    step: "Лазерне видалення судин",
    prices: [],
    image: frax,
    caption: "Насадка Frax 1550 платформи Candela",
  },
  {
    id: "sweat",
    title: "Пітливість",
    step: "Лікування гіпергідрозу",
    prices: [],
    image: procedure,
    caption: "Лікар проводить процедуру",
  },
  {
    id: "hair",
    title: "Волосся",
    step: "Консультація трихолога та трихоскопія",
    prices: [],
    image: procedure,
    caption: "Лікар проводить процедуру",
  },
  {
    id: "epilation",
    title: "Небажане волосся",
    step: "Лазерна епіляція на апараті Venus Velocity",
    prices: [
      { what: "Пальці", price: "350" },
      { what: "Все обличчя", price: "1 100" },
      { what: "Глибоке бікіні", price: "1 200" },
    ],
    image: venus,
    caption: "Діодний лазер Venus Velocity",
  },
  {
    id: "unsure",
    title: "Ще не знаю, що мені потрібно",
    step: "Почніть з консультації: лікар огляне шкіру й складе план",
    prices: [
      { what: "Первинна консультація дерматолога", price: "900" },
      { what: "Консультація косметолога", price: "750" },
    ],
    image: cabinet,
    caption: "Кабінет центру «Панацея»",
  },
];

// directions: company.business_lines + company.products_services
export const directions: { title: string; items: string[] }[] = [
  { title: "Дерматологія", items: ["Консультація дерматолога та дерматоскопія", "Видалення новоутворів", "Лікування гіпергідрозу"] },
  { title: "Терапевтична косметологія обличчя", items: ["Чистка обличчя: механічна, ультразвукова, комбінована", "RF ліфтинг обличчя"] },
  { title: "Догляд за обличчям", items: [] },
  { title: "Ін'єкційна косметологія обличчя", items: ["Мезотерапія і біоревіталізація обличчя", "Контурна пластика", "Ботулінотерапія", "Плазмоліфтинг (PRP терапія)"] },
  { title: "Трихологія", items: ["Консультація трихолога та трихоскопія"] },
  { title: "Косметологія тіла", items: ["Апаратна косметологія тіла"] },
  { title: "Лазерна епіляція", items: ["Апарат Venus Velocity"] },
  { title: "Лазерне лікування", items: ["Лазерне омолодження", "Видалення судин, пігментних плям, рубців і стрій", "Лікування акне"] },
  { title: "SMAS ліфтинг", items: ["SMAS ліфтинг обличчя і тіла"] },
  { title: "Мікроголковий RF ліфтинг Morpheus8", items: [] },
];

export interface Doctor {
  name: string;
  role: string;
  marks: string[];
  image: ImageMetadata;
  senior?: boolean;
}

// doctors: W-F005 + alt texts of the current homepage (C-017)
export const doctors: Doctor[] = [
  {
    name: "Орися Сизон",
    role: "Медичний директор, дерматовенеролог, дерматохірург",
    marks: ["Професор, доктор медичних наук", "Дитячий дерматовенеролог"],
    image: sizon,
    senior: true,
  },
  {
    name: "Ірина Чаплик-Чижо",
    role: "Дерматовенеролог вищої категорії, дерматохірург, косметолог",
    marks: ["Доцент, кандидат медичних наук"],
    image: chaplyk,
    senior: true,
  },
  { name: "Раміль Сапаров", role: "Лікар-дерматовенеролог, косметолог, дерматохірург", marks: [], image: saparov },
  { name: "Ольга Гринчук", role: "Лікар-дерматовенеролог, косметолог, ін'єкціоніст, дерматохірург", marks: [], image: hrynchuk },
  { name: "Роксолана Лопадчак", role: "Дерматовенеролог, косметолог, ін'єкціоніст, дерматохірург", marks: [], image: lopadchak },
  { name: "Ярина Литвинчук", role: "Лікар-дерматовенеролог, косметолог, ін'єкціоніст", marks: [], image: lytvynchuk },
  { name: "Оксана Панасюк", role: "Лікар-дерматовенеролог, косметолог, ін'єкціоніст, дерматохірург", marks: [], image: panasiuk },
  { name: "Христина Єсип", role: "Спеціаліст лазерної епіляції, медсестра", marks: [], image: yesyp },
];

export interface Device { name: string; use: string; image: ImageMetadata; alt: string }

// technology: W-F006, purposes from the client's homepage labels and alt texts (C-017)
export const devicesMain: Device[] = [
  { name: "Candela Nordlys", use: "Лазер та IPL", image: candela, alt: "Платформа Candela Nordlys із сенсорним екраном і двома аплікаторами на візку" },
  { name: "Doublo Gold", use: "HIFU, SMAS-ліфтинг", image: doublo, alt: "Апарат Doublo Gold HIFU із сенсорним екраном і ручним датчиком на візку" },
  { name: "Venus Velocity", use: "Діодний лазер для лазерної епіляції", image: venus, alt: "Діодний лазер Venus Velocity на візку з сенсорним екраном і ручним аплікатором" },
];
export const devicesMore: Device[] = [
  { name: "Zemits Demeter", use: "Пресотерапія", image: demeter, alt: "Блок керування апарата пресотерапії Zemits Demeter зі схемою костюма" },
  { name: "Zemits Meister", use: "Мультифункціональна платформа зі змінними насадками", image: meister, alt: "Мультифункціональна платформа Zemits Meister зі змінними насадками на підставці" },
  { name: "Zemits PatroPlus", use: "Кавітація і ліполазер", image: patroplus, alt: "Апарат Zemits PatroPlus з аплікаторами та екраном на візку" },
  { name: "Dr.Oppel ST-501", use: "Радіохвильова хірургія", image: oppel, alt: "Радіохвильовий хірургічний апарат Dr.Oppel ST-501 з регулятором потужності та роз'ємами електродів" },
];

export const heroImage = sizon;
