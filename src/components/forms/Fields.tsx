import type { Lang } from "@/lib/locale";
import { localePath } from "@/lib/locale";
import { optLabel, type Opt } from "@/lib/options";

export function Input({ name, label, type = "text", required = true, placeholder }: { name: string; label: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <label className="block">
      <span className="label">{label}{required && <span className="text-brand"> *</span>}</span>
      <input className="field" name={name} type={type} required={required} placeholder={placeholder} />
    </label>
  );
}

export function Select({ name, label, options, lang, required = true }: { name: string; label: string; options: Opt[]; lang: Lang; required?: boolean }) {
  return (
    <label className="block">
      <span className="label">{label}{required && <span className="text-brand"> *</span>}</span>
      <select className="field" name={name} required={required} defaultValue="">
        <option value="" disabled>{lang === "th" ? "เลือก…" : "Select…"}</option>
        {options.map((o) => <option key={o.value} value={o.value}>{optLabel(o, lang)}</option>)}
      </select>
    </label>
  );
}

/** Hidden honeypot field — real users never see or fill it. Also carries the page language. */
export function Honeypot({ lang }: { lang?: Lang }) {
  return (
    <>
      <div aria-hidden className="absolute -left-[9999px]">
        <input name="website_url" tabIndex={-1} autoComplete="off" />
      </div>
      {lang && <input type="hidden" name="lang" value={lang} />}
    </>
  );
}

export function Consent({ lang }: { lang: Lang }) {
  const th = lang === "th";
  return (
    <div className="space-y-3 text-sm">
      <label className="flex items-start gap-3">
        <input type="checkbox" name="consent_marketing" className="mt-0.5 h-5 w-5 shrink-0 accent-brand" />
        <span>{th ? "ยินยอมรับข่าวสารและข้อเสนอจาก Restech และพาร์ทเนอร์ ยกเลิกได้ทุกเมื่อ" : "I agree to receive event news and offers from Restech and its partners. I can unsubscribe at any time."}</span>
      </label>
      <p className="text-xs text-ink/60">
        {th ? "การส่งแบบฟอร์มถือว่ายอมรับ" : "By submitting, you agree to our"} <a href={localePath(lang, "/privacy-policy")} className="underline">{th ? "นโยบายความเป็นส่วนตัว" : "Privacy Policy"}</a>
        {th ? " ข้อมูลของคุณได้รับการดูแลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล" : ". Your data is processed in line with Thailand's PDPA."}
      </p>
    </div>
  );
}

export function Submit({ loading, label, lang }: { loading: boolean; label: string; lang: Lang }) {
  return (
    <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60 md:w-auto">
      {loading ? (lang === "th" ? "กำลังส่ง…" : "Submitting…") : label}
    </button>
  );
}

export function ErrorNote({ message }: { message?: string }) {
  return message ? <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{message}</p> : null;
}

export function Success({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-electric/10 p-8 text-center">
      <div className="text-4xl">✓</div>
      <h3 className="mt-3 text-2xl font-semibold">{title}</h3>
      <div className="mt-2 text-ink/70">{children}</div>
    </div>
  );
}
