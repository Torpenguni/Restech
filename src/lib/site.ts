import { localePath, type Lang, type Tx } from "./locale";

// Central event configuration. Thai is the primary language (root URLs); English lives under /en.
// Site structure mirrors the foodnhotelasia.com (FHA) information architecture. Items marked TODO are placeholders.

export const event = {
  name: "Restech",
  edition: "Restech 2027",
  fullName: { th: "Restech 2027 งานแสดงสินค้าเทคโนโลยีร้านอาหาร", en: "Restech – Restaurant Technology Expo 2027" } as Tx,
  tagline: {
    th: "งานแสดงสินค้าเทคโนโลยี อุปกรณ์ครัว วัตถุดิบ และบริการสำหรับธุรกิจร้านอาหาร",
    en: "Thailand's trade exhibition for restaurant technology, kitchen equipment, ingredients and food-service suppliers",
  } as Tx,
  startDate: "2027-08-26T09:30:00+07:00", // confirmed: 26–28 Aug 2027 (opening time TBC)
  endDate: "2027-08-28T19:00:00+07:00", // TODO: confirm closing time
  dateLabel: { th: "26–28 สิงหาคม 2570", en: "26–28 August 2027" } as Tx,
  hours: { th: "ประกาศเร็ว ๆ นี้", en: "To be announced" } as Tx, // TODO: confirm 2027 opening hours (2026 ran 09:30–19:30)
  venue: { th: "อิมแพ็ค เมืองทองธานี", en: "IMPACT Exhibition Center, Muang Thong Thani" } as Tx, // TODO: add hall number when confirmed
  venueEn: "IMPACT Exhibition Center, Muang Thong Thani",
  venueAddress: { street: "47/569-576 Popular 3 Rd, Ban Mai", locality: "Pak Kret", region: "Nonthaburi", postalCode: "11120", country: "TH" },
  city: { th: "กรุงเทพฯ", en: "Bangkok" } as Tx,
  organiser: "Penguin X Co., Ltd.",
  organiserTh: "บริษัท เพนกวิน เอ็กซ์ จำกัด",
  address: "8/299, 8/300 Room 205, L1 (Tops side), The Lighthouse Building, Charoen Nakhon Rd, Khlong Ton Sai, Khlong San, Bangkok 10600",
  hashtags: ["#Restech2027", "#Restech"],
  email: "info@penguinx.co",
  phone: "", // TODO: not published on current site
};

// Photography — real Restech event photos, stored in /public/images/real (from restechexpo.com gallery).
const real = (name: string) => `/images/real/${name}.webp`;
export const photos = {
  hallOverview: real("hall-overview"),
  showFloor: real("future-zone"),
  boothCrowd: real("booth-crowd"),
  exhibitorDemo: real("exhibitor-demo"),
  robotDemo: real("robot-demo"),
  mainStage: real("main-stage-audience"),
  stageCrowd: real("stage-crowd"),
  talkStage: real("talk-stage-speakers"),
  seminar: real("seminar-area"),
  networking: real("networking"),
  vipWalk: real("vip-walk"),
  photoWall: real("photo-wall"),
};

export const ticker: Tx[] = [
  { th: "อุปกรณ์ครัว", en: "Kitchen Equipment" },
  { th: "ระบบ POS และการชำระเงิน", en: "POS & Payments" },
  { th: "วัตถุดิบและซัพพลายเออร์", en: "Food & Ingredient Supply" },
  { th: "แฟรนไชส์", en: "Franchise" },
  { th: "เดลิเวอรีและการสั่งอาหาร", en: "Delivery & Ordering" },
  { th: "CRM และระบบสมาชิก", en: "CRM & Loyalty" },
  { th: "บรรจุภัณฑ์", en: "Packaging" },
  { th: "หุ่นยนต์และ AI", en: "Robotics & AI" },
  { th: "Business Matching", en: "Business Matching" },
];

// Visitors figure from restechexpo.com; exhibitor count = sum of zone counts on the old homepage.
// TODO: confirm both with the sales team before launch.
export const stats: { value: string; label: Tx }[] = [
  { value: "10,000+", label: { th: "ผู้เข้าชม", en: "Visitors" } },
  { value: "150+", label: { th: "ผู้ออกบูธ", en: "Exhibitors" } },
  { value: "12", label: { th: "หมวดสินค้า", en: "Product categories" } },
  { value: "3", label: { th: "วัน", en: "Days" } },
];

export type NavLink = { label: Tx; href: string };

export const cta = {
  register: { label: { th: "ลงทะเบียนเข้าชมฟรี", en: "Register Now" }, href: "/visitor-registration" },
  exhibit: { label: { th: "สนใจออกบูธ", en: "Be an Exhibitor" }, href: "/book-a-stand" },
  bookStand: { label: { th: "จองบูธ", en: "Book a Stand" }, href: "/book-a-stand" },
  brochure: { label: { th: "ดาวน์โหลดโบรชัวร์", en: "Download Brochure" }, href: "/join-mailing-list" },
  mailingList: { label: { th: "รับข่าวสาร", en: "Join Mailing List" }, href: "/join-mailing-list" },
  sponsor: { label: { th: "สปอนเซอร์และโฆษณา", en: "Advertising & Sponsorship" }, href: "/advertising-sponsorship" },
  speaker: { label: { th: "สมัครเป็นวิทยากร", en: "Be a Speaker" }, href: "/be-a-speaker" },
  exhibitorList: { label: { th: "รายชื่อผู้ออกบูธ", en: "Exhibitor List" }, href: "/exhibitors" },
  businessMatching: { label: { th: "สมัคร Business Matching", en: "Apply for Business Matching" }, href: "/business-matching" },
} satisfies Record<string, NavLink>;

export type NavGroup = { title: Tx; href?: string; links: NavLink[] };
export type NavItem = { label: Tx; groups: NavGroup[]; actions: NavLink[] };

const L = (th: string, en: string, href: string): NavLink => ({ label: { th, en }, href });

const travel: NavGroup = {
  title: { th: "การเดินทาง", en: "Travel" },
  links: [L("ผู้เข้าชมจากต่างประเทศ", "International Visitors", "/international-visitors"), L("วีซ่า", "Visa Support", "/visa-support"), L("เที่ยวกรุงเทพฯ", "Visiting Bangkok", "/visiting-bangkok")],
};

export const nav: NavItem[] = [
  {
    label: { th: "เกี่ยวกับงาน", en: "The Event" },
    groups: [
      { title: { th: "ภาพรวม", en: "Overview" }, links: [L("เกี่ยวกับ Restech", "About Restech", "/about-restech"), L("ความปลอดภัย", "Safe Events", "/safe-events"), L("ความยั่งยืน", "Sustainability", "/sustainability")] },
      {
        title: { th: "ข้อมูลงาน", en: "Show Information" },
        links: [
          L("รายชื่อผู้ออกบูธ", "Exhibitor List", "/exhibitors"),
          L("หมวดสินค้าในงาน", "Show Sectors", "/show-segments"),
          L("สปอนเซอร์", "Sponsors", "/sponsors"),
          L("หน่วยงานสนับสนุน", "Supporting Organisations", "/supporting-organisations"),
          L("พันธมิตรสื่อ", "Media & Knowledge Partners", "/media-and-knowledge-partners"),
        ],
      },
      { title: { th: "มีคำถาม?", en: "Have a question?" }, links: [L("คำถามที่พบบ่อย", "FAQs", "/faqs"), L("ติดต่อเรา", "Contact Us", "/contact-us")] },
    ],
    actions: [cta.register, cta.bookStand, cta.mailingList],
  },
  {
    label: { th: "ไฮไลต์", en: "Event Highlights" },
    groups: [
      {
        title: { th: "ไฮไลต์ในงาน", en: "Spotlight" },
        links: [
          L("ร้านอาหารแห่งอนาคต", "Restaurant of the Future", "/restaurant-of-the-future"),
          L("Business Matching", "Business Matching", "/business-matching"),
          L("โซนแฟรนไชส์", "Franchise Zone", "/franchise-zone"),
          L("ไฮไลต์งาน", "Event Highlight", "/event-highlight"),
        ],
      },
      { title: { th: "งานสัมมนา", en: "Conferences" }, href: "/conferences", links: [L("เวทีหลัก", "Main Stage Sessions", "/main-stage"), L("เวที Talk", "Talk Stage Sessions", "/talk-stage")] },
      { title: { th: "การแข่งขัน", en: "Competitions" }, href: "/competitions", links: [L("Restech Startup Pitch", "Restech Startup Pitch", "/startup-pitch"), L("Restech Innovation Awards", "Restech Innovation Awards", "/innovation-awards")] },
    ],
    actions: [cta.register, cta.speaker, cta.mailingList],
  },
  {
    label: { th: "ผู้เข้าชม", en: "Visitor" },
    groups: [
      {
        title: { th: "เข้าชมงาน", en: "Become a Visitor" },
        links: [
          L("เงื่อนไขการเข้างาน", "Admission Policy", "/admission-policy"),
          L("Hosted Buyer", "Hosted Buyer Programme", "/hosted-buyer-programme"),
          L("ผู้เข้าชมจากต่างประเทศ", "International Visitors", "/international-visitors"),
          L("ทำไมต้องมางาน", "Why Visit", "/why-visit"),
          L("ปฏิทินงานแสดงสินค้า 2570", "Trade Show Calendar 2027", "/food-trade-shows-thailand-2027"),
          L("THAIFEX กับ Restech", "THAIFEX vs Restech", "/thaifex-vs-restech"),
          L("ลงทะเบียนเข้าชม", "Visitor Registration", "/visitor-registration"),
        ],
      },
      { title: { th: "ข้อมูลสำคัญ", en: "Event Essentials" }, links: [L("แผนผังงาน", "Venue Map", "/venue-map"), L("เที่ยวกรุงเทพฯ", "Visiting Bangkok", "/visiting-bangkok")] },
      travel,
    ],
    actions: [cta.register, cta.exhibitorList, cta.mailingList],
  },
  {
    label: { th: "ผู้ออกบูธ", en: "Exhibitor" },
    groups: [
      { title: { th: "ออกบูธกับเรา", en: "Become an Exhibitor" }, links: [L("ทำไมต้องออกบูธ", "Exhibit with Us", "/exhibit-with-us"), L("จองบูธ", "Book a Stand", "/book-a-stand"), L("Japan Pavilion", "Japan Pavilion", "/japan-pavilion")] },
      { title: { th: "สำหรับผู้ออกบูธ", en: "For our Exhibitors" }, links: [L("สปอนเซอร์และโฆษณา", "Advertising & Sponsorship", "/advertising-sponsorship"), L("คู่มือผู้ออกบูธ", "Online Exhibitor Manual", "/exhibitor-manual")] },
      travel,
    ],
    actions: [cta.bookStand, cta.sponsor, cta.brochure],
  },
  {
    label: { th: "ข่าวสารและบทความ", en: "Media Centre" },
    groups: [
      {
        title: { th: "Restech Insights", en: "Restech Insights" },
        href: "/insights",
        links: [
          L("ข่าว", "News", "/insights/news"),
          L("คู่มือเลือกซื้อ", "Buyer's Guides", "/insights/guides"),
          L("เคสร้านอาหาร", "Case Studies", "/insights/case-studies"),
          L("รายงานตลาด", "Market Reports", "/insights/reports"),
          L("อภิธานศัพท์", "Glossary", "/glossary"),
        ],
      },
      { title: { th: "แหล่งข้อมูล", en: "Resources" }, links: [L("ดาวน์โหลดโบรชัวร์", "Download Brochure", "/join-mailing-list"), L("แกลเลอรี", "Media Gallery", "/media-gallery"), L("ข่าวประชาสัมพันธ์", "Press Releases", "/press-release")] },
    ],
    actions: [cta.register, cta.bookStand, cta.mailingList],
  },
];

/** Nav with labels and hrefs resolved for one language — passed to the client Header. */
export type ResolvedLink = { label: string; href: string };
export type ResolvedNav = { label: string; groups: { title: string; href?: string; links: ResolvedLink[] }[]; actions: ResolvedLink[] }[];
export const resolveLink = (l: NavLink, lang: Lang): ResolvedLink => ({ label: l.label[lang], href: localePath(lang, l.href) });
export function resolveNav(lang: Lang): ResolvedNav {
  return nav.map((item) => ({
    label: item.label[lang],
    groups: item.groups.map((g) => ({ title: g.title[lang], href: g.href && localePath(lang, g.href), links: g.links.map((l) => resolveLink(l, lang)) })),
    actions: item.actions.map((l) => resolveLink(l, lang)),
  }));
}

export type Card = { title: Tx; desc: Tx; href: string; image?: string };

export const whatsNew: Card[] = [
  { title: { th: "ร้านอาหารแห่งอนาคต", en: "Restaurant of the Future" }, desc: { th: "ต้นแบบร้านอาหารที่รวมอุปกรณ์ ระบบ และประสบการณ์ลูกค้าแบบใหม่", en: "Future restaurant concepts showing where the industry is heading." }, href: "/restaurant-of-the-future", image: photos.robotDemo },
  { title: { th: "เวทีหลัก", en: "Main Stage Sessions" }, desc: { th: "คีย์โน้ตและเสวนาจากผู้นำธุรกิจร้านอาหาร", en: "Keynotes and panels from restaurant industry leaders." }, href: "/main-stage", image: photos.mainStage },
  { title: { th: "เวที Talk", en: "Talk Stage Sessions" }, desc: { th: "หัวข้อใช้งานได้จริงเรื่องเทคโนโลยี การตลาด และการบริหารร้าน", en: "Practical talks on technology, marketing and management." }, href: "/talk-stage", image: photos.talkStage },
  { title: { th: "Business Matching", en: "Business Matching" }, desc: { th: "นัดเจรจาล่วงหน้าระหว่างเจ้าของร้านกับซัพพลายเออร์", en: "Pre-arranged meetings between restaurant owners and suppliers." }, href: "/business-matching", image: photos.vipWalk },
];

export const newAt: Card[] = [
  { title: { th: "โซนแฟรนไชส์", en: "Franchise Zone" }, desc: { th: "แบรนด์แฟรนไชส์ที่เปิดรับนักลงทุนและผู้ประกอบการ", en: "Franchise brands and expansion opportunities for investors and operators." }, href: "/franchise-zone" },
  { title: { th: "ความยั่งยืน", en: "Focus on Sustainability" }, desc: { th: "โซลูชันลดขยะอาหารและค่าพลังงาน", en: "Solutions that cut food waste and energy cost." }, href: "/sustainability" },
  { title: { th: "กิจกรรมคอมมูนิตี้", en: "Community Engagement" }, desc: { th: "กิจกรรมที่เชื่อมเจ้าของร้าน ซัพพลายเออร์ และคนในวงการ", en: "Activities that connect restaurant owners, suppliers and the wider community." }, href: "/event-highlight" },
];

export const whyExhibit: { title: Tx; desc: Tx }[] = [
  { title: { th: "เจอคนตัดสินใจซื้อตัวจริง", en: "Unmatched Industry Reach" }, desc: { th: "เจ้าของร้าน ผู้บริหารเชน และหัวหน้าฝ่ายปฏิบัติการ ไอที และจัดซื้อ ที่เป็นคนอนุมัติงบ", en: "Owners, CFOs, COOs and IT heads of restaurant chains and groups — the people who sign tech budgets." } },
  { title: { th: "ประตูสู่ตลาดอาเซียน", en: "Gateway to Southeast Asia" }, desc: { th: "เข้าถึงผู้ประกอบการร้านอาหารหลายสาขาในไทยและภูมิภาค", en: "Reach Thailand and the region's fastest-growing multi-branch operators." } },
  { title: { th: "เปิดตัวสินค้าต่อหน้าตลาด", en: "Brand Exposure" }, desc: { th: "เวที ครัวสาธิต และสื่อที่ช่วยเปิดตัวสินค้าใหม่", en: "Stages, demo kitchen and media coverage to launch products to the market." } },
  { title: { th: "Business Matching", en: "Business Matching" }, desc: { th: "นัดหมายผู้ซื้อล่วงหน้า ให้ตารางนัดเต็มตั้งแต่วันแรก", en: "Pre-scheduled buyer–supplier meetings so your calendar is full on day one." } },
  { title: { th: "โซนตามหมวดสินค้า", en: "Dedicated Sectors" }, desc: { th: "ผู้ซื้อเดินตรงมาที่โซนของสินค้าที่ต้องการ", en: "Dedicated zones put you in front of buyers looking for exactly what you sell." } },
  { title: { th: "วัดผลได้", en: "Measurable Leads" }, desc: { th: "สแกนรายชื่อผู้สนใจและรายงานหลังงานเพื่อวัดผลตอบแทน", en: "Lead scanning and post-show reports to prove ROI to your board." } },
];

export const whyVisit: { title: Tx; desc: Tx }[] = [
  { title: { th: "ครบทั้งระบบในที่เดียว", en: "A Complete Ecosystem" }, desc: { th: "ทุกระบบที่ร้านอาหารใช้ ตั้งแต่หน้าร้านถึงหลังบ้าน", en: "Every system a restaurant runs on, from front counter to back office, under one roof." } },
  { title: { th: "ผู้ให้บริการชั้นนำ", en: "Industry Leaders" }, desc: { th: "พบผู้ให้บริการ POS เดลิเวอรี CRM และระบบอัตโนมัติ", en: "Meet the region's leading POS, delivery, CRM and automation providers." } },
  { title: { th: "เห็นของจริง", en: "Innovation First" }, desc: { th: "ดูหุ่นยนต์ AI และระบบอัตโนมัติทำงานจริงในครัวสาธิต", en: "See robotics, AI and automation working live in the Tech Demo Kitchen." } },
  { title: { th: "เทียบซัพพลายเออร์ได้ง่าย", en: "Dedicated Sectors" }, desc: { th: "จัดโซนตามหมวดสินค้า เดินเทียบหลายเจ้าในโซนเดียว", en: "Front-of-house and back-of-house zones make it easy to compare vendors." } },
  { title: { th: "นัดเจรจาล่วงหน้า", en: "Partnerships" }, desc: { th: "Hosted Buyer และการนัดพบซัพพลายเออร์ก่อนวันงาน", en: "Hosted buyer programme and pre-booked meetings with suppliers." } },
  { title: { th: "คอมมูนิตี้", en: "Community" }, desc: { th: "พบปะเจ้าของร้าน ผู้บริหาร และกลุ่มแฟรนไชส์", en: "Network with fellow owners, operators and franchise groups." } },
];

export const testimonials: { quote: string; name: string; role: string; type: string }[] = []; // TODO: real quotes only

export const sponsorTiers = ["Headline", "Platinum", "Gold", "Silver", "Bronze"];

export const credibility: { label: Tx; name: Tx }[] = [
  { label: { th: "ผู้จัดงาน", en: "Organised By" }, name: { th: "Penguin X Co., Ltd.", en: "Penguin X Co., Ltd." } },
  { label: { th: "สถานที่จัดงาน", en: "Held In" }, name: { th: "อิมแพ็ค เมืองทองธานี", en: "IMPACT Muang Thong Thani" } },
  { label: { th: "หน่วยงานสนับสนุน", en: "Official Supported By" }, name: { th: "ดูโลโก้ด้านบน", en: "see logo strip" } },
];

export const faqs: { q: Tx; a: Tx }[] = [
  {
    q: { th: "Restech 2027 คืองานอะไร จัดที่ไหน เมื่อไร", en: "What is Restech 2027?" },
    a: {
      th: "Restech 2027 คืองานแสดงสินค้าเทคโนโลยี อุปกรณ์ครัว วัตถุดิบ และบริการสำหรับธุรกิจร้านอาหาร จัดวันที่ 26–28 สิงหาคม 2570 ที่อิมแพ็ค เมืองทองธานี จัดโดยบริษัท เพนกวิน เอ็กซ์ จำกัด",
      en: "Restech – Restaurant Technology Expo 2027 is a trade exhibition for restaurant technology, kitchen equipment, ingredients and food-service suppliers, held 26–28 August 2027 at IMPACT Exhibition Center, Muang Thong Thani.",
    },
  },
  {
    q: { th: "เข้างานฟรีไหม ต้องลงทะเบียนอย่างไร", en: "Is entry free?" },
    a: {
      th: "เข้าชมฟรีสำหรับผู้ประกอบการและบุคคลในธุรกิจร้านอาหาร ลงทะเบียนออนไลน์ล่วงหน้าที่หน้าลงทะเบียนเข้าชม แล้วรับ QR สำหรับเข้างานทางอีเมล",
      en: "Yes, entry is free for trade visitors. Register online in advance and your QR badge is emailed to you.",
    },
  },
  {
    q: { th: "ใครควรมางานนี้", en: "Who attends Restech?" },
    a: {
      th: "เจ้าของร้านอาหารและคาเฟ่ ผู้บริหารเชนร้านอาหาร ธุรกิจโรงแรมฝ่ายอาหารและเครื่องดื่ม ผู้ที่กำลังจะเปิดร้าน ผู้สนใจลงทุนแฟรนไชส์ และฝ่ายปฏิบัติการ ไอที การเงิน การตลาด และจัดซื้อ",
      en: "Restaurant and café owners, chain operators, hotel F&B leaders, people about to open a restaurant, franchise investors, and heads of operations, IT, finance, marketing and procurement.",
    },
  },
  {
    q: { th: "ในงานมีสินค้าและบริการอะไรบ้าง", en: "What types of suppliers can visitors meet?" },
    a: {
      th: "ระบบ POS และโปรแกรมร้านอาหาร หุ่นยนต์เสิร์ฟอาหาร อุปกรณ์ครัว วัตถุดิบ บรรจุภัณฑ์อาหาร แฟรนไชส์ ระบบชำระเงิน เทคโนโลยีการตลาด อุปกรณ์ร้านกาแฟ OEM และบริการสำหรับร้านอาหาร",
      en: "POS and restaurant software, service robots, kitchen equipment, ingredients, food packaging, franchise brands, payments, marketing technology, café equipment, OEM manufacturers and restaurant services.",
    },
  },
  {
    q: { th: "บริษัทหรือสตาร์ทอัพสามารถออกบูธได้ไหม", en: "Can local companies and startups exhibit?" },
    a: {
      th: "ได้ ทั้งบริษัทไทยและต่างประเทศจองบูธได้ที่หน้าจองบูธ ทีมงานจะติดต่อกลับภายใน 2 วันทำการพร้อมแผนผังและแพ็กเกจ",
      en: "Yes. Local and international companies can book a stand; our team replies within 2 working days with the floor plan and packages.",
    },
  },
  {
    q: { th: "Restech ต่างจากงานแสดงสินค้าอาหารทั่วไปอย่างไร", en: "How is Restech different from other food trade shows?" },
    a: {
      th: "Restech เน้นเรื่องการทำธุรกิจร้านอาหาร ไม่ใช่งานส่งออกอาหาร สินค้าในงานคือสิ่งที่ร้านใช้ในการทำงานจริง ตั้งแต่ระบบ POS หุ่นยนต์ อุปกรณ์ครัว วัตถุดิบ บรรจุภัณฑ์ จนถึงแฟรนไชส์ ผู้เข้าชมหลักคือเจ้าของร้านและผู้บริหารเชนที่กำลังเลือกซัพพลายเออร์ ผู้จัดงานคือบริษัท เพนกวิน เอ็กซ์ จำกัด ซึ่งทำสื่อ คอมมูนิตี้ และหลักสูตรสำหรับคนทำร้านอาหาร",
      en: "Restech is about running a restaurant business, not food export. Exhibitors sell what restaurants use day to day — POS, robotics, kitchen equipment, ingredients, packaging and franchises — and most visitors are owners and chain managers choosing suppliers. It is organised by Penguin X Co., Ltd., which runs media, community and training for restaurant operators.",
    },
  },
  {
    q: { th: "ผู้เข้าชมจากต่างประเทศมางานได้ไหม ขอหนังสือเชิญสำหรับวีซ่าได้อย่างไร", en: "Can international visitors attend, and how do I get a visa invitation letter?" },
    a: {
      th: "ได้ ลงทะเบียนเข้าชมออนไลน์ซึ่งมีหน้าภาษาอังกฤษ แล้วส่งอีเมลที่ใช้ลงทะเบียน ชื่อตามหนังสือเดินทาง และชื่อบริษัทมาที่ info@penguinx.co เพื่อขอหนังสือเชิญ ดูรายละเอียดทั้งหมดได้ที่หน้าผู้เข้าชมและผู้ออกบูธจากต่างประเทศ",
      en: "Yes. Register online (an English version is available), then email info@penguinx.co with your registration email, your name as in your passport and your company name to request an invitation letter. See the International Visitors page for full details.",
    },
  },
  {
    q: { th: "Business Matching คืออะไร สมัครอย่างไร", en: "What is Business Matching?" },
    a: {
      th: "Business Matching คือบริการนัดเจรจาล่วงหน้า ผู้เข้าชมบอกว่ากำลังมองหาสินค้าหรือบริการอะไร ทีมงานจะจับคู่และนัดหมายกับผู้ออกบูธที่เกี่ยวข้องก่อนวันงาน สมัครได้ที่หน้า Business Matching",
      en: "Business Matching is a pre-arranged meeting service: tell us what you are looking for and our team books meetings with relevant exhibitors before the show. Apply on the Business Matching page.",
    },
  },
  {
    q: { th: "ผู้ออกบูธจะเพิ่มการมองเห็นได้อย่างไร", en: "How can exhibitors increase their visibility?" },
    a: {
      th: "ผ่านแพ็กเกจสปอนเซอร์ การขึ้นพูดบนเวที ครัวสาธิต และ Business Matching ก่อนวันงาน",
      en: "Through sponsorship, speaking slots, the demo kitchen and pre-show business matching.",
    },
  },
];

export const quickLinks: NavLink[] = [
  L("จองบูธ", "Book a Stand", "/book-a-stand"),
  L("สปอนเซอร์และโฆษณา", "Advertising & Sponsorship", "/advertising-sponsorship"),
  L("ดาวน์โหลดโบรชัวร์", "Download Brochure", "/join-mailing-list"),
  L("ติดต่อเรา", "Contact Us", "/contact-us"),
  L("แผนผังเว็บไซต์", "Site Map", "/site-map"),
];

// TODO: add Restech's own Facebook page and YouTube channel URLs. The old links went through Odoo's
// /en/website/social/* redirector, which stops working when the Odoo site is switched off.
export const social = [
  { label: "LINE OA", href: "https://lin.ee/log48Df" },
  { label: "Email", href: "mailto:info@penguinx.co" },
];
