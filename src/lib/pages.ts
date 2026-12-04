import type { Lang, Tx } from "./locale";

// Content for secondary pages, rendered by app/[lang]/[slug]/page.tsx. Thai is the primary language.
// Sections whose body starts with "TODO" are hidden from the public page.

type S = { heading: Tx; body: Tx };
type Child = { title: Tx; desc: Tx; href: string };
type Def = { eyebrow: Tx; title: Tx; intro: Tx; sections: S[]; children?: Child[]; cta?: "register" | "exhibit" | "both" };

export type InfoPage = {
  eyebrow: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
  children?: { title: string; desc: string; href: string }[];
  cta?: "register" | "exhibit" | "both";
};

const x = (th: string, en: string): Tx => ({ th, en });
const s = (hTh: string, hEn: string, bTh: string, bEn: string): S => ({ heading: x(hTh, hEn), body: x(bTh, bEn) });
const TODO = (note: string) => x(`TODO: ${note}`, `TODO: ${note}`);
const todo = (hTh: string, hEn: string, note: string): S => ({ heading: x(hTh, hEn), body: TODO(note) });

const theEvent = x("เกี่ยวกับงาน", "The Event");
const showInfo = x("ข้อมูลงาน", "Show Information");
const spotlight = x("ไฮไลต์ในงาน", "Spotlight");
const conf = x("งานสัมมนา", "Conferences");
const comp = x("การแข่งขัน", "Competitions");
const visitor = x("เข้าชมงาน", "Become a Visitor");
const essentials = x("ข้อมูลสำคัญ", "Event Essentials");
const travel = x("การเดินทาง", "Travel");
const forEx = x("สำหรับผู้ออกบูธ", "For our Exhibitors");
const res = x("แหล่งข้อมูล", "Resources");

const defs: Record<string, Def> = {
  "about-restech": {
    eyebrow: theEvent,
    title: x("เกี่ยวกับ Restech", "About Restech"),
    intro: x(
      "Restech 2027 คืองานแสดงสินค้าสำหรับธุรกิจร้านอาหาร รวมเทคโนโลยี อุปกรณ์ครัว วัตถุดิบ บรรจุภัณฑ์ แฟรนไชส์ และบริการที่ร้านอาหารต้องใช้ไว้ในงานเดียว",
      "Restech – Restaurant Technology Expo 2027 is a trade exhibition for restaurant businesses: technology, kitchen equipment, ingredients, packaging, franchises and services in one place.",
    ),
    sections: [
      s("วันและสถานที่", "Date & venue", "26–28 สิงหาคม 2570 ที่อิมแพ็ค เมืองทองธานี จะแจ้งฮอลล์และเวลาเปิดงานเมื่อยืนยันแล้ว", "26–28 August 2027 at IMPACT Exhibition Center, Muang Thong Thani. Hall and opening hours will be announced."),
      s(
        "ในงานมีอะไร",
        "Who exhibits",
        "ระบบ POS และโปรแกรมร้านอาหาร หุ่นยนต์และระบบอัตโนมัติ เทคโนโลยีการตลาด ระบบชำระเงิน อุปกรณ์ครัว วัตถุดิบ บรรจุภัณฑ์อาหาร แฟรนไชส์ อุปกรณ์ร้านกาแฟ OEM การจัดการขยะอาหาร และบริการสำหรับร้านอาหาร แบ่งเป็นโซนตามหมวดสินค้าเพื่อให้เดินเทียบหลายเจ้าได้ในที่เดียว",
        "POS and restaurant software, robotics and automation, marketing technology, payments, kitchen equipment, ingredients, food packaging, franchise brands, café equipment, OEM manufacturers, waste solutions and restaurant services — grouped into zones so visitors can compare suppliers side by side.",
      ),
      s(
        "ใครมางาน",
        "Who visits",
        "เจ้าของร้านอาหารและคาเฟ่ ผู้บริหารเชนร้านอาหาร ธุรกิจโรงแรมฝ่ายอาหารและเครื่องดื่ม ผู้ที่กำลังจะเปิดร้าน และผู้สนใจลงทุนแฟรนไชส์ รวมถึงฝ่ายปฏิบัติการ ไอที การเงิน การตลาด และจัดซื้อที่มีส่วนในการเลือกซัพพลายเออร์",
        "Restaurant and café owners, restaurant chains and hotel F&B teams, people about to open a restaurant and franchise investors — plus the operations, IT, finance, marketing and procurement teams who choose suppliers.",
      ),
      s(
        "ผู้จัดงาน",
        "Organiser",
        "บริษัท เพนกวิน เอ็กซ์ จำกัด ผู้สร้างคอมมูนิตี้ สื่อ หลักสูตร และอีเวนต์สำหรับคนทำธุรกิจร้านอาหาร ที่อยู่: 8/299, 8/300 ห้อง 205 ชั้น L1 อาคาร The Lighthouse ถนนเจริญนคร แขวงคลองต้นไทร เขตคลองสาน กรุงเทพฯ 10600",
        "Penguin X Co., Ltd. — media, community, education and events for restaurant businesses. 8/299, 8/300 Room 205, L1 (Tops side), The Lighthouse Building, Charoen Nakhon Rd, Khlong Ton Sai, Khlong San, Bangkok 10600.",
      ),
    ],
    cta: "both",
  },
  "safe-events": {
    eyebrow: theEvent,
    title: x("ความปลอดภัยในงาน", "Safe Events"),
    intro: x("แนวทางดูแลความปลอดภัยของผู้เข้าร่วมงานทุกคน", "Our commitment to a safe and secure show for every participant."),
    sections: [todo("สุขภาพและความปลอดภัย", "Health & safety", "venue safety, first aid and emergency procedures."), todo("ข้อปฏิบัติ", "Code of conduct", "participant code of conduct.")],
  },
  sustainability: {
    eyebrow: theEvent,
    title: x("ความยั่งยืน", "Sustainability"),
    intro: x("จัดงานอย่างรับผิดชอบ และนำเสนอเทคโนโลยีที่ลดขยะอาหารและพลังงาน", "Running a responsible event — and showcasing technology that reduces food waste and energy use."),
    sections: [
      todo("ภายในงาน", "On the show floor", "waste, materials and energy commitments."),
      s("โซลูชันที่นำเสนอ", "Featured solutions", "ระบบติดตามขยะอาหาร ระบบติดตามการใช้พลังงาน และบรรจุภัณฑ์ที่เป็นมิตรต่อสิ่งแวดล้อม", "Food-waste tracking, energy monitoring and sustainable packaging technologies."),
    ],
  },
  sponsors: {
    eyebrow: showInfo,
    title: x("สปอนเซอร์", "Sponsors"),
    intro: x("พันธมิตรที่ทำให้ Restech เกิดขึ้น", "The partners making Restech possible."),
    sections: [s("รายชื่อสปอนเซอร์", "Sponsor line-up", "จะประกาศรายชื่อเร็ว ๆ นี้ เปิดรับแพ็กเกจสปอนเซอร์แล้ว", "Sponsors will be announced soon. Packages are available now.")],
    cta: "exhibit",
  },
  "supporting-organisations": {
    eyebrow: showInfo,
    title: x("หน่วยงานสนับสนุน", "Supporting Organisations"),
    intro: x("สมาคมและหน่วยงานที่สนับสนุน Restech", "Associations and government bodies supporting Restech."),
    sections: [todo("รายชื่อ", "Partners", "list associations and agencies.")],
  },
  "media-and-knowledge-partners": {
    eyebrow: showInfo,
    title: x("พันธมิตรสื่อ", "Media & Knowledge Partners"),
    intro: x("พันธมิตรสื่อและองค์ความรู้ที่ช่วยกระจายข่าว Restech", "Media and knowledge partners amplifying Restech across the region."),
    sections: [s("ร่วมเป็นพันธมิตร", "Become a partner", "ติดต่อทีมการตลาดเพื่อหารือการเป็นพันธมิตรสื่อหรือองค์ความรู้", "Contact our marketing team to discuss media or knowledge partnership.")],
  },
  "restaurant-of-the-future": {
    eyebrow: spotlight,
    title: x("ร้านอาหารแห่งอนาคต", "Restaurant of the Future"),
    intro: x("ต้นแบบร้านอาหารที่บอกว่าธุรกิจกำลังไปทางไหน", "Future restaurant concepts that show where the industry is heading."),
    sections: [s("สิ่งที่จะได้เห็น", "What you'll see", "ร้านต้นแบบที่รวมอุปกรณ์ครัว ระบบบริหาร และประสบการณ์ลูกค้าแบบใหม่ ให้เห็นการทำงานจริงตั้งแต่สั่งอาหารถึงเสิร์ฟ", "Future restaurant concepts integrating the latest kitchen equipment, management technology and customer experience.")],
    cta: "both",
  },
  "business-matching": {
    eyebrow: spotlight,
    title: x("Business Matching", "Business Matching"),
    intro: x("นัดเจรจาล่วงหน้าระหว่างเจ้าของร้านกับซัพพลายเออร์ที่ตรงความต้องการ", "Pre-arranged meetings between restaurant owners and the right suppliers."),
    sections: [
      s("ทำงานอย่างไร", "How it works", "ลงทะเบียนเข้าชม บอกเราว่ากำลังมองหาสินค้าหรือบริการอะไร ทีมงานจะจับคู่และนัดหมายกับผู้ออกบูธที่เกี่ยวข้องก่อนวันงาน", "Register as a visitor, tell us what you are looking for, and we match you with relevant exhibitors before the show."),
    ],
    cta: "both",
  },
  "franchise-zone": {
    eyebrow: spotlight,
    title: x("โซนแฟรนไชส์", "Franchise Zone"),
    intro: x("แบรนด์แฟรนไชส์ร้านอาหารและเครื่องดื่มที่เปิดรับผู้ลงทุน", "Franchise brands and expansion opportunities for investors and operators."),
    sections: [
      s("ใครควรมา", "Who should visit", "ผู้ที่กำลังมองหาแฟรนไชส์ร้านอาหาร คาเฟ่ หรือเครื่องดื่ม และแบรนด์ที่ต้องการหาผู้ลงทุนแฟรนไชส์", "Investors and entrepreneurs looking for a restaurant franchise, and brands looking for franchisees."),
      s("ดูรายชื่อแบรนด์", "See the brands", "ดูแบรนด์แฟรนไชส์ที่ออกบูธ และวิธีเลือกแฟรนไชส์ ได้ที่หน้าแฟรนไชส์ร้านอาหารในรายชื่อผู้ออกบูธ", "See franchise brands exhibiting and how to choose one on the Restaurant Franchises page of the exhibitor directory."),
    ],
    cta: "both",
  },
  "event-highlight": {
    eyebrow: spotlight,
    title: x("ไฮไลต์งาน Restech 2027", "Restech 2027 Event Highlight"),
    intro: x("สิ่งที่ผู้เข้าชมจะได้เห็นในงาน Restech 2027", "What visitors will see at Restech 2027."),
    sections: [
      s(
        "ไฮไลต์หลัก",
        "Key milestones",
        "ร้านอาหารแห่งอนาคต · ผู้นำธุรกิจร้านอาหารบนเวที · เทคโนโลยีใหม่สำหรับร้านอาหาร · Business Matching · โซลูชันด้านความยั่งยืน · กิจกรรมคอมมูนิตี้",
        "Future restaurant concepts · Industry leaders on stage · New restaurant technologies · Business matching · Sustainability solutions · Community activities.",
      ),
    ],
    cta: "both",
  },
  conferences: {
    eyebrow: x("ไฮไลต์", "Event Highlights"),
    title: x("งานสัมมนา", "Conferences"),
    intro: x("สองเวทีเรื่องเทคโนโลยี การตลาด และการบริหารร้านอาหาร", "Two stages of sessions on restaurant technology, marketing and management."),
    sections: [],
    children: [
      { title: x("เวทีหลัก", "Main Stage Sessions"), desc: x("คีย์โน้ตและเสวนาจากผู้นำธุรกิจร้านอาหาร", "Keynotes and panels from restaurant industry leaders."), href: "/main-stage" },
      { title: x("เวที Talk", "Talk Stage Sessions"), desc: x("หัวข้อใช้งานได้จริงเรื่องเทคโนโลยี การตลาด และการบริหาร", "Practical talks on technology, marketing and management."), href: "/talk-stage" },
    ],
    cta: "register",
  },
  "main-stage": {
    eyebrow: conf,
    title: x("เวทีหลัก", "Main Stage Sessions"),
    intro: x("คีย์โน้ตและเสวนาจากผู้นำธุรกิจร้านอาหาร", "Keynotes and panels from restaurant industry leaders."),
    sections: [todo("กำหนดการ", "Programme", "main stage agenda and speakers.")],
    cta: "register",
  },
  "talk-stage": {
    eyebrow: conf,
    title: x("เวที Talk", "Talk Stage Sessions"),
    intro: x("หัวข้อใช้งานได้จริงเรื่องเทคโนโลยี การตลาด และการบริหาร", "Practical talks on technology, marketing and management."),
    sections: [todo("กำหนดการ", "Programme", "talk stage agenda and speakers.")],
    cta: "register",
  },
  "be-a-speaker": {
    eyebrow: x("ไฮไลต์", "Event Highlights"),
    title: x("สมัครเป็นวิทยากร", "Be a Speaker"),
    intro: x("แชร์ประสบการณ์กับเจ้าของร้านอาหารหลายพันคน", "Share your experience with thousands of restaurant owners."),
    sections: [s("เปิดรับวิทยากร", "Call for speakers", "เราให้ความสำคัญกับกรณีศึกษาที่ใช้ได้จริงจากเจ้าของร้านและผู้ให้บริการ ส่งหัวข้อที่สนใจมาที่ info@penguinx.co", "We prioritise practical case studies from operators and technology providers. Email info@penguinx.co with your proposed topic.")],
  },
  competitions: {
    eyebrow: x("ไฮไลต์", "Event Highlights"),
    title: x("การแข่งขัน", "Competitions"),
    intro: x("เวทีสำหรับไอเดียที่ดีที่สุดด้านเทคโนโลยีร้านอาหาร", "Recognising the best ideas in restaurant technology."),
    sections: [],
    children: [
      { title: x("Restech Startup Pitch", "Restech Startup Pitch"), desc: x("สตาร์ทอัพเทคโนโลยีร้านอาหารพิตช์ต่อหน้านักลงทุนและกลุ่มร้านอาหาร", "Restaurant tech startups pitch to investors and restaurant groups."), href: "/startup-pitch" },
      { title: x("Restech Innovation Awards", "Restech Innovation Awards"), desc: x("รางวัลสำหรับร้านและซัพพลายเออร์ที่สร้างผลลัพธ์วัดได้", "Awards for operators and suppliers creating measurable impact."), href: "/innovation-awards" },
    ],
  },
  "startup-pitch": {
    eyebrow: comp,
    title: x("Restech Startup Pitch", "Restech Startup Pitch"),
    intro: x("สตาร์ทอัพเทคโนโลยีร้านอาหารพิตช์ต่อหน้านักลงทุนและกลุ่มร้านอาหาร", "Restaurant tech startups pitch to investors and restaurant groups."),
    sections: [todo("วิธีสมัคร", "How to apply", "application details.")],
    cta: "exhibit",
  },
  "innovation-awards": {
    eyebrow: comp,
    title: x("Restech Innovation Awards", "Restech Innovation Awards"),
    intro: x("รางวัลสำหรับร้านและซัพพลายเออร์ที่ใช้เทคโนโลยีสร้างผลลัพธ์วัดได้", "Recognising operators and suppliers creating measurable impact with technology."),
    sections: [todo("ประเภทรางวัล", "Categories", "award categories and judging criteria.")],
  },
  "admission-policy": {
    eyebrow: visitor,
    title: x("เงื่อนไขการเข้างาน", "Admission Policy"),
    intro: x("Restech เป็นงานแสดงสินค้าสำหรับผู้ประกอบการและบุคคลในธุรกิจ", "Restech is a trade-only event."),
    sections: [
      s("ใครเข้างานได้", "Who may enter", "ผู้ประกอบการและบุคคลในธุรกิจอาหาร อายุ 18 ปีขึ้นไป อาจขอดูหลักฐานทางธุรกิจ", "Industry professionals aged 18 and above. Proof of business may be requested."),
      s("บัตรเข้างาน", "Badges", "QR สำหรับเข้างานเป็นของบุคคล ห้ามโอนให้ผู้อื่น", "Your QR badge is personal and non-transferable."),
    ],
    cta: "register",
  },
  "hosted-buyer-programme": {
    eyebrow: visitor,
    title: x("Hosted Buyer", "Hosted Buyer Programme"),
    intro: x("สำหรับผู้บริหารที่มีแผนจัดซื้อชัดเจน", "For senior decision-makers with active purchasing plans."),
    sections: [
      s("สิทธิประโยชน์", "Benefits", "นัดเจรจาล่วงหน้า เลานจ์ VIP และการสนับสนุนการเดินทางบางส่วน", "Pre-arranged meetings, VIP lounge access and selected travel support."),
      s("คุณสมบัติ", "Eligibility", "เจ้าของหรือผู้บริหารธุรกิจร้านอาหารหลายสาขาที่มีงบประมาณจัดซื้อชัดเจน", "Owners and senior managers of multi-branch operations with a confirmed technology budget."),
    ],
    cta: "register",
  },
  "international-visitors": {
    eyebrow: visitor,
    title: x("ผู้เข้าชมและผู้ออกบูธจากต่างประเทศ", "International Visitors & Exhibitors"),
    intro: x(
      "Restech 2027 เปิดรับผู้ซื้อและผู้ออกบูธจากต่างประเทศ หน้านี้รวมสิ่งที่ต้องรู้ก่อนเดินทางมาประเทศไทย ตั้งแต่การลงทะเบียน หนังสือเชิญสำหรับขอวีซ่า การนัดเจรจาธุรกิจ จนถึงการเดินทางไปอิมแพ็ค เมืองทองธานี",
      "Restech 2027 welcomes buyers and exhibitors from outside Thailand. This page brings together what you need before you travel: registration, visa invitation letters, business meetings and getting to IMPACT Muang Thong Thani.",
    ),
    sections: [
      s(
        "ทำไมผู้ซื้อต่างชาติควรมา Restech",
        "Why international buyers come to Restech",
        "ประเทศไทยเป็นหนึ่งในตลาดร้านอาหารที่มีความหลากหลายที่สุดในเอเชียตะวันออกเฉียงใต้ ทั้งเชนร้านอาหาร คาเฟ่ ร้านอิสระ และแบรนด์แฟรนไชส์ Restech รวมผู้ให้บริการระบบ POS หุ่นยนต์ อุปกรณ์ครัว วัตถุดิบ บรรจุภัณฑ์ และแฟรนไชส์ไว้ในงานเดียว ผู้ซื้อจากต่างประเทศจึงเทียบซัพพลายเออร์ ดูสินค้าจริง และพบผู้ประกอบการร้านอาหารไทยได้ในทริปเดียว",
        "Thailand is one of Southeast Asia's most varied restaurant markets, from national chains and cafés to independent restaurants and franchise brands. Restech puts POS, robotics, kitchen equipment, ingredient, packaging and franchise suppliers in one hall, so buyers from abroad can compare suppliers, see products working and meet Thai operators in a single trip.",
      ),
      s(
        "ลงทะเบียนเข้าชม",
        "Register to visit",
        "ผู้เข้าชมจากต่างประเทศลงทะเบียนออนไลน์ได้ที่หน้าลงทะเบียนเข้าชม หน้าเว็บมีทั้งภาษาไทยและภาษาอังกฤษ หลังลงทะเบียนจะได้รับ QR สำหรับเข้างานทางอีเมล งานนี้เป็นงานสำหรับผู้ประกอบการและบุคคลในธุรกิจ อายุ 18 ปีขึ้นไป",
        "International visitors register online on the Visitor Registration page, available in Thai and English. Your QR entry badge is emailed after registration. Restech is a trade event for industry professionals aged 18 and above.",
      ),
      s(
        "หนังสือเชิญสำหรับขอวีซ่า",
        "Visa invitation letters",
        "หากต้องใช้หนังสือเชิญประกอบการขอวีซ่า ให้ลงทะเบียนเข้าชมหรือจองบูธก่อน แล้วติดต่อทีมงานที่ info@penguinx.co พร้อมอีเมลที่ใช้ลงทะเบียน ชื่อตามหนังสือเดินทาง และชื่อบริษัท โปรดตรวจสอบเงื่อนไขวีซ่าของประเทศคุณกับสถานทูตหรือสถานกงสุลไทย เพราะหนังสือเชิญไม่ใช่การรับรองว่าจะได้รับวีซ่า",
        "If you need an invitation letter for a visa application, register as a visitor or book a stand first, then email info@penguinx.co with your registration email, your name as it appears in your passport and your company name. Check the visa rules for your nationality with the Thai embassy or consulate; an invitation letter does not guarantee a visa.",
      ),
      s(
        "นัดเจรจาธุรกิจล่วงหน้า",
        "Pre-arranged business meetings",
        "ผู้ซื้อที่มีแผนจัดซื้อชัดเจนสมัคร Business Matching เพื่อให้ทีมงานจับคู่และนัดหมายกับผู้ออกบูธที่ตรงความต้องการก่อนวันงาน ผู้บริหารธุรกิจร้านอาหารหลายสาขาสมัครโปรแกรม Hosted Buyer ได้ ทีมงานจะพิจารณาใบสมัครและแจ้งรายละเอียดกลับไป",
        "Buyers with active purchasing plans can apply for Business Matching, and our team will arrange meetings with relevant exhibitors before the show. Owners and senior managers of multi-branch operations can apply for the Hosted Buyer Programme; our team reviews each application and replies with details.",
      ),
      s(
        "สำหรับผู้ออกบูธจากต่างประเทศ",
        "For international exhibitors",
        "บริษัทจากต่างประเทศจองบูธได้ที่หน้าจองบูธ ทีมงานจะติดต่อกลับภายใน 2 วันทำการพร้อมแผนผังและแพ็กเกจ ผู้ออกบูธจากญี่ปุ่นดูข้อมูล Japan Pavilion ซึ่งมีส่วนภาษาญี่ปุ่น หากต้องการออกบูธเป็นกลุ่มในนามประเทศหรือสมาคม ติดต่อทีมงานเพื่อหารือการจัดพาวิลเลียน",
        "Companies from outside Thailand can book a stand on the Book a Stand page; our team replies within 2 working days with the floor plan and packages. Japanese companies can see the Japan Pavilion page, which includes a Japanese-language section. To exhibit as a national or association group, contact us to discuss a pavilion.",
      ),
      s(
        "การเดินทางไปงาน",
        "Getting to the venue",
        "งานจัดที่อิมแพ็ค เมืองทองธานี จังหวัดนนทบุรี ทางตอนเหนือของกรุงเทพฯ สนามบินดอนเมืองอยู่ใกล้งานกว่าสนามบินสุวรรณภูมิ ผู้เข้าชมส่วนใหญ่เดินทางด้วยแท็กซี่หรือแอปเรียกรถ ดูข้อมูลการเดินทางและที่พักเพิ่มเติมได้ที่หน้าเที่ยวกรุงเทพฯ",
        "The show is at IMPACT Exhibition Center, Muang Thong Thani, Nonthaburi, in the north of Greater Bangkok. Don Mueang Airport (DMK) is closer to the venue than Suvarnabhumi (BKK). Most visitors arrive by taxi or ride-hailing app. See Visiting Bangkok for travel and accommodation information.",
      ),
    ],
    children: [
      { title: x("ลงทะเบียนเข้าชม", "Visitor Registration"), desc: x("ลงทะเบียนออนไลน์และรับ QR เข้างาน", "Register online and receive your QR badge."), href: "/visitor-registration" },
      { title: x("Business Matching", "Business Matching"), desc: x("นัดเจรจากับผู้ออกบูธก่อนวันงาน", "Book meetings with exhibitors before the show."), href: "/business-matching" },
      { title: x("Japan Pavilion", "Japan Pavilion"), desc: x("ผู้ออกบูธจากญี่ปุ่น มีส่วนภาษาญี่ปุ่น", "Japanese exhibitors, with a Japanese-language section."), href: "/japan-pavilion" },
    ],
    cta: "both",
  },
  "venue-map": {
    eyebrow: essentials,
    title: x("แผนผังงาน", "Venue Map"),
    intro: x("แผนผังภายในงาน Restech", "Find your way around Restech."),
    sections: [s("แผนผัง", "Floor plan", "จะเผยแพร่แผนผังเมื่อยืนยันโซนแล้ว", "The floor plan will be published once zones are confirmed.")],
  },
  "visiting-bangkok": {
    eyebrow: essentials,
    title: x("เที่ยวกรุงเทพฯ", "Visiting Bangkok"),
    intro: x("ข้อมูลสำหรับผู้เข้าชมจากต่างจังหวัดและต่างประเทศ", "Make the most of your trip to Bangkok."),
    sections: [todo("การเดินทาง", "Getting around", "airport transfer, BTS/MRT, taxis and ride-hailing."), todo("ที่พัก", "Where to stay", "partner hotels and rates.")],
  },
  "plan-your-visit": {
    eyebrow: travel,
    title: x("วางแผนการเข้าชม", "Plan Your Visit"),
    intro: x("ทุกอย่างที่ต้องรู้ก่อนมางาน", "Everything you need to get the most out of the show."),
    sections: [todo("เวลาเปิดงาน", "Opening hours", "daily opening hours."), todo("การเดินทาง", "Getting there", "transport, parking and accommodation.")],
    cta: "register",
  },
  "visa-support": {
    eyebrow: travel,
    title: x("วีซ่า", "Visa Support"),
    intro: x("ผู้เข้าชมและผู้ออกบูธจากต่างประเทศขอหนังสือเชิญได้", "International visitors and exhibitors can request an invitation letter."),
    sections: [s("วิธีขอ", "How to request", "ลงทะเบียนก่อน แล้วติดต่อเราพร้อมอีเมลที่ใช้ลงทะเบียนเพื่อขอหนังสือเชิญ", "Register first, then contact us with your registration email to request a letter.")],
  },
  "advertising-sponsorship": {
    eyebrow: forEx,
    title: x("สปอนเซอร์และโฆษณา", "Advertising & Sponsorship"),
    intro: x("โดดเด่นก่อน ระหว่าง และหลังงาน", "Stand out before, during and after the show."),
    sections: [
      s("แพ็กเกจ", "Packages", "Headline เวที สายคล้องบัตร จุดลงทะเบียน กิจกรรม Networking และสื่อดิจิทัล", "Headline, stage, lanyard, registration, networking and digital packages."),
      s("ขอเรตการ์ด", "Get the rate card", "กรอกแบบฟอร์มจองบูธและเลือก 'Sponsorship' เพื่อรับเรตการ์ดฉบับเต็ม", "Submit the Book a Stand form and select 'Sponsorship' to receive the full rate card."),
    ],
    cta: "exhibit",
  },
  "exhibitor-manual": {
    eyebrow: forEx,
    title: x("คู่มือผู้ออกบูธ", "Online Exhibitor Manual"),
    intro: x("กำหนดการ ข้อกำหนด และแบบฟอร์มสำหรับผู้ออกบูธ", "Deadlines, rules and forms for confirmed exhibitors."),
    sections: [s("การเข้าถึง", "Access", "จะส่งคู่มือออนไลน์ให้ผู้ออกบูธที่ยืนยันแล้ว", "The online manual will be shared with confirmed exhibitors.")],
  },
  glossary: {
    eyebrow: x("บทความ", "Editorials"),
    title: x("อภิธานศัพท์ธุรกิจร้านอาหาร", "Glossary"),
    intro: x("คำศัพท์เทคโนโลยีร้านอาหารที่ควรรู้", "Restaurant technology terms, explained."),
    sections: [
      s("POS", "POS", "Point of Sale ระบบขายหน้าร้าน ใช้รับออเดอร์ คิดเงิน และเก็บข้อมูลยอดขาย", "Point of Sale — the system that takes orders, handles payment and records sales."),
      s("KDS", "KDS", "Kitchen Display System จอแสดงออเดอร์ในครัวแทนการพิมพ์ใบสั่ง", "Kitchen Display System — screens that replace paper tickets in the kitchen."),
      s("CRM", "CRM", "Customer Relationship Management ระบบเก็บข้อมูลลูกค้าและสมาชิกเพื่อทำการตลาด", "Customer Relationship Management — customer and member data used for marketing."),
      s("CDP", "CDP", "Customer Data Platform รวมข้อมูลลูกค้าจากหลายช่องทางไว้ที่เดียว", "Customer Data Platform — unifies customer data across channels for marketing."),
      s("Food cost", "Food cost", "สัดส่วนต้นทุนวัตถุดิบเทียบกับราคาขาย ตัวเลขหลักที่ใช้ควบคุมกำไรของร้าน", "The cost of ingredients as a share of selling price — a core number for controlling margin."),
    ],
  },
  "media-gallery": {
    eyebrow: res,
    title: x("แกลเลอรี", "Media Gallery"),
    intro: x("ภาพและวิดีโอจากงาน Restech", "Photos and videos from Restech."),
    sections: [s("เร็ว ๆ นี้", "Coming soon", "จะเผยแพร่แกลเลอรีหลังงาน", "Gallery will be published after the show.")],
  },
  "press-release": {
    eyebrow: res,
    title: x("ข่าวประชาสัมพันธ์", "Press Releases"),
    intro: x("ประกาศล่าสุดจาก Restech", "Latest announcements from Restech."),
    sections: [s("ติดต่อสื่อมวลชน", "Media enquiries", "ติดต่อทีมประชาสัมพันธ์เพื่อลงทะเบียนสื่อและขอสัมภาษณ์", "Contact our press team for accreditation and interviews.")],
  },
  "privacy-policy": {
    eyebrow: x("กฎหมาย", "Legal"),
    title: x("นโยบายความเป็นส่วนตัว", "Privacy Policy"),
    intro: x("บริษัท เพนกวิน เอ็กซ์ จำกัด เก็บและใช้ข้อมูลส่วนบุคคลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)", "How Penguin X Co., Ltd. collects and uses personal data in line with Thailand's PDPA."),
    sections: [
      s("ข้อมูลที่เก็บ", "Data we collect", "ข้อมูลลงทะเบียนและข้อมูลติดต่อที่คุณกรอกผ่านแบบฟอร์ม", "Registration and enquiry details you submit through our forms."),
      s("การใช้ข้อมูล", "How we use it", "เพื่อดำเนินการลงทะเบียนหรือคำขอของคุณ และส่งข่าวสารงานเฉพาะเมื่อได้รับความยินยอม", "To process your registration or enquiry and, only with your consent, to send event updates."),
      s("สิทธิของคุณ", "Your rights", "คุณขอเข้าถึง แก้ไข หรือลบข้อมูลได้ตลอดเวลา TODO: legal review.", "You may request access, correction or deletion of your data at any time. TODO: legal review."),
    ],
  },
};

export const infoSlugs = Object.keys(defs);

export function getInfoPage(slug: string, lang: Lang): InfoPage | null {
  const d = defs[slug];
  if (!d) return null;
  return {
    eyebrow: d.eyebrow[lang],
    title: d.title[lang],
    intro: d.intro[lang],
    sections: d.sections.map((sec) => ({ heading: sec.heading[lang], body: sec.body[lang] })),
    children: d.children?.map((c) => ({ title: c.title[lang], desc: c.desc[lang], href: c.href })),
    cta: d.cta,
  };
}

/** Word count that also works for Thai (no spaces between words). */
export function countWords(text: string, lang: Lang): number {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter(lang, { granularity: "word" });
    let n = 0;
    for (const w of seg.segment(text)) if (w.isWordLike) n++;
    return n;
  }
  return text.split(/\s+/).filter(Boolean).length;
}

/** Words of publicly visible content (TODO sections are hidden). */
export function visibleWords(slug: string, lang: Lang): number {
  const pg = getInfoPage(slug, lang);
  if (!pg) return 0;
  const text = [pg.intro, ...pg.sections.filter((x) => !x.body.trim().startsWith("TODO")).flatMap((x) => [x.heading, x.body]), ...(pg.children ?? []).flatMap((c) => [c.title, c.desc])].join(" ");
  return countWords(text, lang);
}

/** Pages below this stay out of Google (noindex + not in sitemap) until their content is written. */
export const MIN_INDEX_WORDS = 150;
export const isIndexable = (slug: string, lang: Lang) => visibleWords(slug, lang) >= MIN_INDEX_WORDS;
