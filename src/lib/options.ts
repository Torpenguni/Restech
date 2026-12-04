import { categories } from "./categories";
import type { Lang } from "./locale";

// Form options. `value` is what is stored (English, stable for reporting); `th` is the Thai label.
export type Opt = { value: string; th: string };
export const optLabel = (o: Opt, lang: Lang) => (lang === "th" ? o.th : o.value);

const o = (value: string, th: string): Opt => ({ value, th });

export const businessTypes: Opt[] = [
  o("Restaurant (single outlet)", "ร้านอาหาร (สาขาเดียว)"),
  o("Restaurant chain / group", "เชนร้านอาหาร / กลุ่มธุรกิจ"),
  o("Café / bakery", "คาเฟ่ / เบเกอรี"),
  o("Hotel F&B", "ฝ่ายอาหารและเครื่องดื่มโรงแรม"),
  o("Cloud kitchen", "คลาวด์คิทเช่น"),
  o("Franchise brand", "แบรนด์แฟรนไชส์"),
  o("Planning to open a restaurant", "กำลังจะเปิดร้าน"),
  o("Distributor / supplier", "ผู้จัดจำหน่าย / ซัพพลายเออร์"),
  o("Investor", "นักลงทุน"),
  o("Other", "อื่น ๆ"),
];
export const outletCounts: Opt[] = ["1", "2–5", "6–20", "21–100", "100+"].map((v) => o(v, v));
export const jobFunctions: Opt[] = [
  o("Owner / C-level", "เจ้าของ / ผู้บริหารระดับสูง"),
  o("Operations", "ฝ่ายปฏิบัติการ"),
  o("IT / Technology", "ไอที / เทคโนโลยี"),
  o("Finance", "การเงิน"),
  o("Marketing", "การตลาด"),
  o("Procurement", "จัดซื้อ"),
  o("Chef / Kitchen", "เชฟ / ครัว"),
  o("Other", "อื่น ๆ"),
];
export const categoryOptions: Opt[] = categories.map((c) => o(c.name.en, c.name.th));
export const participation: Opt[] = [o("Stand / Booth", "บูธ"), o("Startup Alley", "Startup Alley"), o("Sponsorship", "สปอนเซอร์"), o("Speaking", "ขึ้นพูดบนเวที"), o("Not sure yet", "ยังไม่แน่ใจ")];
export const standSizes: Opt[] = [o("9 sqm", "9 ตร.ม."), o("18 sqm", "18 ตร.ม."), o("36 sqm", "36 ตร.ม."), o("54 sqm+", "54 ตร.ม. ขึ้นไป"), o("Not sure", "ยังไม่แน่ใจ")];
export const exhibitGoals: Opt[] = [
  o("Find restaurant customers", "หาลูกค้าร้านอาหาร"),
  o("Find distributors / dealers", "หาตัวแทนจำหน่าย"),
  o("Launch a new brand or product", "เปิดตัวแบรนด์หรือสินค้าใหม่"),
  o("Sell franchises", "ขายแฟรนไชส์"),
  o("Find investors", "หานักลงทุน"),
];
