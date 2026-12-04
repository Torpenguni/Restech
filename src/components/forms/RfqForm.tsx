"use client";

import type { Lang } from "@/lib/locale";
import { ErrorNote, Honeypot, Input, Submit, Success } from "./Fields";
import { useSubmit } from "./useSubmit";

/** Request a quotation from an exhibitor. Details are forwarded by Restech — the exhibitor's email is never shown. */
export default function RfqForm({ organization, product, lang }: { organization: string; product?: string; lang: Lang }) {
  const th = lang === "th";
  const { status, onSubmit } = useSubmit("/api/rfq", [], lang);
  if (status.state === "success")
    return <Success title={th ? "ส่งคำขอแล้ว" : "Request sent"}>{th ? "เราส่งคำขอของคุณให้บริษัทแล้ว บริษัทจะติดต่อคุณโดยตรง" : "We have forwarded your request. The company will contact you directly."}</Success>;
  return (
    <form onSubmit={onSubmit} className="relative space-y-4">
      <Honeypot />
      <input type="hidden" name="organization_slug" value={organization} />
      {product && <input type="hidden" name="product_slug" value={product} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="name" label={th ? "ชื่อ" : "Your name"} />
        <Input name="company" label={th ? "ร้าน / บริษัท" : "Restaurant / company"} />
        <Input name="email" label={th ? "อีเมล" : "Email"} type="email" />
        <Input name="phone" label={th ? "เบอร์โทร" : "Phone"} type="tel" required={false} />
        <Input name="branches" label={th ? "จำนวนสาขา" : "Number of branches"} required={false} />
      </div>
      <label className="block">
        <span className="label">{th ? "ต้องการอะไร" : "What do you need?"} <span className="text-brand">*</span></span>
        <textarea name="message" required rows={4} maxLength={2000} className="field" />
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="consent_share" required className="mt-0.5 h-5 w-5 shrink-0 accent-brand" />
        <span>{th ? "ยินยอมให้ Restech ส่งข้อมูลของฉันให้บริษัทนี้เพื่อติดต่อกลับ" : "I agree that Restech may send my details to this company so they can reply to my request."}</span>
      </label>
      <ErrorNote message={status.state === "error" ? status.message : undefined} />
      <Submit loading={status.state === "loading"} label={th ? "ส่งคำขอ" : "Send request"} lang={lang} />
    </form>
  );
}
