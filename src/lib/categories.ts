import type { Tx } from "./locale";

// Product categories = show zones = exhibitor-directory hubs (one URL per topic: /exhibitors/category/<slug>).
// The old /segments/* pages were merged into these hubs (301s in next.config.ts) so two pages never compete
// for the same search. Hub copy lives in src/content/hubs.ts.

export type Category = { slug: string; name: Tx; short: Tx; intro: Tx; zone: "technology" | "operations" };

export const categories: Category[] = [
  {
    slug: "pos",
    zone: "technology",
    name: { th: "ระบบ POS และโปรแกรมร้านอาหาร", en: "POS & Restaurant Management Systems" },
    short: { th: "ระบบ POS", en: "POS & management" },
    intro: { th: "ระบบขายหน้าร้าน หลังบ้าน สต็อก และระบบบริหารหลายสาขาสำหรับร้านอาหารและคาเฟ่", en: "Point-of-sale, back-office, inventory and multi-branch management systems for restaurants and cafés." },
  },
  {
    slug: "robot",
    zone: "technology",
    name: { th: "หุ่นยนต์เสิร์ฟอาหารและระบบอัตโนมัติ", en: "Robotics & Automation" },
    short: { th: "หุ่นยนต์", en: "Robotics" },
    intro: { th: "หุ่นยนต์เสิร์ฟอาหาร หุ่นยนต์ทำอาหาร และอุปกรณ์ครัวอัตโนมัติสำหรับร้านอาหาร", en: "Service robots, cooking automation and smart kitchen devices." },
  },
  {
    slug: "marketing-technology",
    zone: "technology",
    name: { th: "เทคโนโลยีการตลาดร้านอาหาร", en: "Marketing Technology" },
    short: { th: "การตลาด", en: "Marketing tech" },
    intro: { th: "CRM ระบบสมาชิก ระบบสั่งอาหารออนไลน์ และเครื่องมือการตลาดดิจิทัลที่ทำให้ลูกค้ากลับมาซ้ำ", en: "CRM, loyalty, online ordering, social and digital marketing tools that bring customers back." },
  },
  {
    slug: "fintech-banking",
    zone: "technology",
    name: { th: "ระบบชำระเงินและบริการการเงิน", en: "Payments, Fintech & Banking" },
    short: { th: "การเงิน", en: "Fintech" },
    intro: { th: "ระบบรับชำระเงิน สินเชื่อ บัญชี และบริการการเงินสำหรับธุรกิจอาหาร", en: "Payments, lending, accounting and financial services built for food businesses." },
  },
  {
    slug: "equipment",
    zone: "operations",
    name: { th: "อุปกรณ์ร้านอาหารและอุปกรณ์ครัว", en: "Kitchen Equipment" },
    short: { th: "อุปกรณ์ครัว", en: "Kitchen equipment" },
    intro: { th: "อุปกรณ์ครัวเชิงพาณิชย์ ตู้เย็น เครื่องประกอบอาหาร และระบบล้างจานสำหรับร้านอาหาร", en: "Commercial kitchen equipment, refrigeration, cooking and dishwashing systems." },
  },
  {
    slug: "food-supplier",
    zone: "operations",
    name: { th: "ซัพพลายเออร์วัตถุดิบร้านอาหาร", en: "Food & Ingredient Suppliers" },
    short: { th: "วัตถุดิบ", en: "Ingredients" },
    intro: { th: "วัตถุดิบ ซอส เครื่องดื่ม และผลิตภัณฑ์อาหารสำหรับร้านอาหาร", en: "Ingredients, sauces, beverages and food products supplied to restaurants." },
  },
  {
    slug: "packaging",
    zone: "operations",
    name: { th: "บรรจุภัณฑ์อาหาร", en: "Food Packaging" },
    short: { th: "บรรจุภัณฑ์", en: "Packaging" },
    intro: { th: "บรรจุภัณฑ์อาหารสำหรับทานที่ร้าน ซื้อกลับบ้าน และเดลิเวอรี", en: "Food packaging for dine-in, takeaway and delivery." },
  },
  {
    slug: "franchise",
    zone: "operations",
    name: { th: "แฟรนไชส์ร้านอาหาร", en: "Restaurant Franchises" },
    short: { th: "แฟรนไชส์", en: "Franchise" },
    intro: { th: "แบรนด์แฟรนไชส์ร้านอาหาร คาเฟ่ และเครื่องดื่มที่เปิดรับผู้ลงทุน", en: "Restaurant, café and beverage franchise brands looking for franchisees and investors." },
  },
  {
    slug: "cafe-solution",
    zone: "operations",
    name: { th: "อุปกรณ์และวัตถุดิบร้านกาแฟ", en: "Café Solutions" },
    short: { th: "คาเฟ่", en: "Café" },
    intro: { th: "เครื่องชงกาแฟ วัตถุดิบเครื่องดื่ม และอุปกรณ์สำหรับคาเฟ่และเบเกอรี", en: "Coffee machines, beverage ingredients and equipment for cafés and bakeries." },
  },
  {
    slug: "oem",
    zone: "operations",
    name: { th: "OEM รับผลิตสินค้าแบรนด์ตัวเอง", en: "OEM & Private Label" },
    short: { th: "OEM", en: "OEM" },
    intro: { th: "โรงงานรับผลิตซอส สินค้า และบรรจุภัณฑ์ภายใต้แบรนด์ของร้าน", en: "Manufacturers producing sauces, products and packaging under your own brand." },
  },
  {
    slug: "waste-solution",
    zone: "operations",
    name: { th: "การจัดการขยะอาหาร", en: "Waste Solutions" },
    short: { th: "ขยะอาหาร", en: "Waste" },
    intro: { th: "ระบบติดตามขยะอาหาร รีไซเคิล และโซลูชันที่ลดต้นทุนจากของเสีย", en: "Food-waste tracking, recycling and solutions that cut waste cost." },
  },
  {
    slug: "service",
    zone: "operations",
    name: { th: "บริการสำหรับร้านอาหาร", en: "Services" },
    short: { th: "บริการ", en: "Services" },
    intro: { th: "ที่ปรึกษา ออกแบบร้าน จัดหาพนักงาน อบรม และบริการอื่นสำหรับธุรกิจร้านอาหาร", en: "Consulting, design, staffing, training and other services for restaurant businesses." },
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);

export const zones: { key: Category["zone"]; title: Tx }[] = [
  { key: "technology", title: { th: "เทคโนโลยีร้านอาหาร", en: "Restaurant Technology" } },
  { key: "operations", title: { th: "การดำเนินงานร้านอาหาร", en: "Restaurant Operations" } },
];
