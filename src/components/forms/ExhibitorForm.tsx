"use client";

import { useSearchParams } from "next/navigation";
import type { Lang } from "@/lib/locale";
import { categoryOptions, exhibitGoals, optLabel, participation, standSizes } from "@/lib/options";
import { Consent, ErrorNote, Honeypot, Input, Select, Submit, Success } from "./Fields";
import { useSubmit } from "./useSubmit";

export default function ExhibitorForm({ lang }: { lang: Lang }) {
  const th = lang === "th";
  const { status, onSubmit } = useSubmit("/api/exhibitor-lead", ["goals"], lang);
  const params = useSearchParams();
  const booth = params.get("booth") ?? (params.get("pavilion") === "japan" ? "Japan Pavilion" : "");
  if (status.state === "success")
    return (
      <Success title={th ? "ขอบคุณที่สนใจ" : "Thank you!"}>
        {th ? "ทีมขายจะติดต่อกลับภายใน 2 วันทำการ พร้อมแผนผัง แพ็กเกจ และราคา" : "Our sales team will contact you within 2 working days with floor plan, packages and pricing."}
      </Success>
    );

  return (
    <form onSubmit={onSubmit} className="relative space-y-5">
      <Honeypot lang={lang} />
      {booth && <input type="hidden" name="booth_interest" value={booth} />}
      {booth && <p className="rounded-xl bg-saffron/15 px-4 py-3 text-sm">{th ? "สอบถามเรื่อง" : "Enquiring about"}: <strong>{booth}</strong></p>}
      <div className="grid gap-5 md:grid-cols-2">
        <Input name="first_name" label={th ? "ชื่อ" : "First name"} />
        <Input name="last_name" label={th ? "นามสกุล" : "Last name"} />
        <Input name="email" label={th ? "อีเมล" : "Business email"} type="email" />
        <Input name="email_confirm" label={th ? "ยืนยันอีเมล" : "Confirm business email"} type="email" />
        <Input name="phone" label={th ? "เบอร์โทร" : "Phone"} type="tel" />
        <Input name="company" label={th ? "ชื่อบริษัท" : "Company"} />
        <Input name="job_title" label={th ? "ตำแหน่ง" : "Job title"} />
        <Input name="website" label={th ? "เว็บไซต์บริษัท" : "Company website"} type="url" required={false} placeholder="https://" />
        <Input name="country" label={th ? "ประเทศ" : "Country"} />
        <Input name="messaging_id" label="LINE / WeChat / KakaoTalk ID" required={false} />
        <Select name="segment" label={th ? "หมวดสินค้าหลัก" : "Main product category"} options={categoryOptions} lang={lang} />
        <Select name="stand_size" label={th ? "ขนาดบูธที่สนใจ" : "Preferred stand size"} options={standSizes} lang={lang} required={false} />
      </div>
      <fieldset>
        <legend className="label">{th ? "สนใจ" : "Interested in"} <span className="text-brand">*</span></legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {participation.map((p, i) => (
            <label key={p.value} className="flex items-center gap-3 py-1.5 text-sm">
              <input type="radio" name="participation" value={p.value} required={i === 0} className="h-5 w-5 shrink-0 accent-brand" /> {optLabel(p, lang)}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="label">{th ? "เป้าหมายในการออกบูธ" : "Your goals for exhibiting"}</legend>
        <div className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {exhibitGoals.map((g) => (
            <label key={g.value} className="flex items-center gap-3 py-1.5 text-sm">
              <input type="checkbox" name="goals" value={g.value} className="h-5 w-5 shrink-0 accent-brand" /> {optLabel(g, lang)}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block">
        <span className="label">{th ? "สินค้า / บริการที่ต้องการนำเสนอ" : "Products / solutions you want to showcase"} <span className="text-brand">*</span></span>
        <textarea name="products" required rows={4} className="field" />
      </label>
      <Consent lang={lang} />
      <ErrorNote message={status.state === "error" ? status.message : undefined} />
      <Submit loading={status.state === "loading"} label={th ? "ส่งข้อมูล" : "Submit enquiry"} lang={lang} />
    </form>
  );
}
