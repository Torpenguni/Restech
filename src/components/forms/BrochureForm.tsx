"use client";

import type { Lang } from "@/lib/locale";
import { localePath } from "@/lib/locale";
import { ErrorNote, Honeypot, Input, Submit, Success } from "./Fields";
import { useSubmit } from "./useSubmit";

// TODO: upload the real brochure to /public/restech-brochure.pdf
const BROCHURE_URL = "/restech-brochure.pdf";

export default function BrochureForm({ lang }: { lang: Lang }) {
  const th = lang === "th";
  const { status, onSubmit } = useSubmit("/api/subscribe", [], lang);
  if (status.state === "success")
    return (
      <Success title={th ? "โบรชัวร์พร้อมดาวน์โหลด" : "Your brochure is ready"}>
        <a href={BROCHURE_URL} className="btn-primary mt-4" download>{th ? "ดาวน์โหลด PDF" : "Download PDF"}</a>
      </Success>
    );

  return (
    <form onSubmit={onSubmit} className="relative space-y-5">
      <Honeypot />
      <input type="hidden" name="source" value="brochure" />
      <Input name="name" label={th ? "ชื่อ-นามสกุล" : "Full name"} />
      <Input name="email" label={th ? "อีเมล" : "Business email"} type="email" />
      <Input name="company" label={th ? "บริษัท / ร้าน" : "Company"} />
      <p className="text-xs text-ink/60">
        {th ? "การดาวน์โหลดถือว่ายินยอมรับข่าวสารจาก Restech ดู" : "By downloading, you agree to receive Restech updates. See our"} <a href={localePath(lang, "/privacy-policy")} className="underline">{th ? "นโยบายความเป็นส่วนตัว" : "Privacy Policy"}</a>.
      </p>
      <ErrorNote message={status.state === "error" ? status.message : undefined} />
      <Submit loading={status.state === "loading"} label={th ? "รับโบรชัวร์" : "Get the brochure"} lang={lang} />
    </form>
  );
}
