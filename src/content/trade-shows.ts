import type { Tx } from "@/lib/locale";

/**
 * Food, restaurant and hospitality trade shows in Thailand, 2027.
 * Every date and venue was checked against the organiser's own site (or the organiser's press
 * release) on `checkedOn`. Re-check before each update: organisers move dates.
 */
export const checkedOn = { iso: "2026-12-04", th: "4 ธันวาคม 2569", en: "4 December 2026" };

export type TradeShow = {
  id: string;
  name: string;
  start: string; // ISO date, used for sorting and structured data
  end: string;
  dates: Tx;
  venue: Tx;
  organiser: Tx;
  focus: Tx;
  bestFor: Tx;
  url: string;
  ours?: boolean;
};

export const tradeShows2027: TradeShow[] = [
  {
    id: "thaifex-horec",
    name: "THAIFEX – HOREC Asia 2027",
    start: "2027-03-02",
    end: "2027-03-05",
    dates: { th: "2–5 มี.ค. 2570", en: "2–5 Mar 2027" },
    venue: { th: "อิมแพ็ค เมืองทองธานี (ชาเลนเจอร์ 1–2)", en: "IMPACT Muang Thong Thani (Challenger 1–2)" },
    organiser: { th: "กรมส่งเสริมการค้าระหว่างประเทศ, หอการค้าไทย, Koelnmesse", en: "DITP, Thai Chamber of Commerce, Koelnmesse" },
    focus: { th: "สินค้าและบริการสำหรับโรงแรม ร้านอาหาร คาเฟ่ และจัดเลี้ยง (HORECA)", en: "Products and services for hotels, restaurants, cafés and catering (HORECA)" },
    bestFor: { th: "โรงแรม ร้านอาหาร คาเฟ่ ผู้จัดเลี้ยง", en: "Hotels, restaurants, cafés, caterers" },
    url: "https://thaifex-horec.asia/",
  },
  {
    id: "thaifex-anuga",
    name: "THAIFEX – Anuga Asia 2027",
    start: "2027-05-25",
    end: "2027-05-29",
    dates: { th: "25–29 พ.ค. 2570", en: "25–29 May 2027" },
    venue: { th: "อิมแพ็ค เมืองทองธานี", en: "IMPACT Muang Thong Thani" },
    organiser: { th: "กรมส่งเสริมการค้าระหว่างประเทศ, หอการค้าไทย, Koelnmesse", en: "DITP, Thai Chamber of Commerce, Koelnmesse" },
    focus: { th: "อาหารและเครื่องดื่มจากผู้ผลิตทั่วโลก เน้นการซื้อขายและส่งออก", en: "Food and beverage from producers worldwide, focused on sourcing and export" },
    bestFor: { th: "ผู้นำเข้า ผู้ส่งออก ผู้จัดจำหน่าย ค้าปลีก และฝ่ายจัดซื้อวัตถุดิบ", en: "Importers, exporters, distributors, retailers and ingredient buyers" },
    url: "https://thaifex-anuga.com/",
  },
  {
    id: "propak-asia",
    name: "ProPak Asia 2027",
    start: "2027-06-09",
    end: "2027-06-12",
    dates: { th: "9–12 มิ.ย. 2570", en: "9–12 Jun 2027" },
    venue: { th: "อิมแพ็ค เมืองทองธานี", en: "IMPACT Muang Thong Thani" },
    organiser: { th: "Informa Markets", en: "Informa Markets" },
    focus: { th: "เครื่องจักรแปรรูปและบรรจุภัณฑ์", en: "Processing and packaging technology" },
    bestFor: { th: "โรงงานอาหาร ครัวกลาง และผู้ผลิตบรรจุภัณฑ์", en: "Food factories, central kitchens and packaging makers" },
    url: "https://www.propakasia.com/",
  },
  {
    id: "tfbo",
    name: "TFBO 2027 (Thailand Franchise & Business Opportunities)",
    start: "2027-06-10",
    end: "2027-06-13",
    dates: { th: "10–13 มิ.ย. 2570", en: "10–13 Jun 2027" },
    venue: { th: "ไบเทค บางนา", en: "BITEC, Bang Na" },
    organiser: { th: "Kavin Intertrade", en: "Kavin Intertrade" },
    focus: { th: "แฟรนไชส์และโอกาสทางธุรกิจ", en: "Franchises and business opportunities" },
    bestFor: { th: "คนที่อยากซื้อแฟรนไชส์ และแบรนด์ที่อยากขายแฟรนไชส์", en: "Franchise buyers and brands selling franchises" },
    url: "https://www.thailandfranchising.com/",
  },
  {
    id: "restech",
    name: "Restech 2027 – Restaurant Technology Expo",
    start: "2027-08-26",
    end: "2027-08-28",
    dates: { th: "26–28 ส.ค. 2570", en: "26–28 Aug 2027" },
    venue: { th: "อิมแพ็ค เมืองทองธานี", en: "IMPACT Muang Thong Thani" },
    organiser: { th: "บริษัท เพนกวิน เอ็กซ์ จำกัด", en: "Penguin X Co., Ltd." },
    focus: { th: "สิ่งที่ร้านอาหารใช้ทำธุรกิจ: ระบบ POS หุ่นยนต์ อุปกรณ์ครัว วัตถุดิบ บรรจุภัณฑ์ แฟรนไชส์", en: "What restaurants use to run the business: POS, robotics, kitchen equipment, ingredients, packaging, franchises" },
    bestFor: { th: "เจ้าของร้านอาหาร คาเฟ่ และผู้บริหารเชนร้านอาหาร", en: "Restaurant and café owners, chain managers" },
    url: "https://www.restechexpo.com/",
    ours: true,
  },
  {
    id: "fi-asia-thailand",
    name: "Fi Asia Thailand 2027",
    start: "2027-09-01",
    end: "2027-09-03",
    dates: { th: "1–3 ก.ย. 2570", en: "1–3 Sep 2027" },
    venue: { th: "ศูนย์การประชุมแห่งชาติสิริกิติ์", en: "Queen Sirikit National Convention Center" },
    organiser: { th: "Informa Markets", en: "Informa Markets" },
    focus: { th: "ส่วนผสมอาหาร สารแต่งกลิ่นรส และวัตถุเจือปน", en: "Food ingredients, flavours and additives" },
    bestFor: { th: "ผู้ผลิตอาหารและนักพัฒนาสูตร", en: "Food manufacturers and product developers" },
    url: "https://www.figlobal.com/asia-thailand/",
  },
  {
    id: "fht",
    name: "FHT 2027 (Food & Hospitality Thailand)",
    start: "2027-09-15",
    end: "2027-09-18",
    dates: { th: "15–18 ก.ย. 2570", en: "15–18 Sep 2027" },
    venue: { th: "ศูนย์การประชุมแห่งชาติสิริกิติ์", en: "Queen Sirikit National Convention Center" },
    organiser: { th: "Informa Markets", en: "Informa Markets" },
    focus: { th: "อาหาร เครื่องดื่ม และอุปกรณ์สำหรับธุรกิจโรงแรมและบริการ จัดร่วมกับ HOTELEX Thailand", en: "Food, drink and equipment for hospitality, co-located with HOTELEX Thailand" },
    bestFor: { th: "โรงแรม ร้านอาหาร เบเกอรี่ และบาร์", en: "Hotels, restaurants, bakeries and bars" },
    url: "https://www.fhtevent.com/",
  },
];
