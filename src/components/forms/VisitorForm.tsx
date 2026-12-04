"use client";

import type { Lang } from "@/lib/locale";
import { businessTypes, categoryOptions, jobFunctions, optLabel, outletCounts } from "@/lib/options";
import { Consent, ErrorNote, Honeypot, Input, Select, Submit, Success } from "./Fields";
import { useSubmit } from "./useSubmit";

export default function VisitorForm({ lang }: { lang: Lang }) {
  const th = lang === "th";
  const { status, onSubmit } = useSubmit("/api/register", ["interests"], lang);
  if (status.state === "success")
    return (
      <Success title={th ? "ลงทะเบียนเรียบร้อย" : "You're registered!"}>
        {th ? "ระบบได้รับการลงทะเบียนแล้ว เราจะส่ง QR สำหรับเข้างานทางอีเมลก่อนวันงาน" : "Your registration is confirmed. Your QR badge will be emailed to you before the show."}
      </Success>
    );

  return (
    <form onSubmit={onSubmit} className="relative space-y-5">
      <Honeypot lang={lang} />
      <div className="grid gap-5 md:grid-cols-2">
        <Input name="first_name" label={th ? "ชื่อ" : "First name"} />
        <Input name="last_name" label={th ? "นามสกุล" : "Last name"} />
        <Input name="email" label={th ? "อีเมล" : "Business email"} type="email" />
        <Input name="phone" label={th ? "เบอร์มือถือ" : "Mobile phone"} type="tel" />
        <Input name="company" label={th ? "ชื่อบริษัท / ร้าน" : "Company / Restaurant"} />
        <Input name="job_title" label={th ? "ตำแหน่ง" : "Job title"} />
        <Select name="job_function" label={th ? "หน้าที่งาน" : "Job function"} options={jobFunctions} lang={lang} />
        <Select name="business_type" label={th ? "ประเภทธุรกิจ" : "Business type"} options={businessTypes} lang={lang} />
        <Select name="outlet_count" label={th ? "จำนวนสาขา" : "Number of outlets"} options={outletCounts} lang={lang} required={false} />
        <Input name="country" label={th ? "ประเทศ" : "Country"} />
      </div>
      <fieldset>
        <legend className="label">{th ? "กำลังมองหาอะไร (เลือกได้หลายข้อ)" : "What are you looking for? (select all that apply)"}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {categoryOptions.map((o) => (
            <label key={o.value} className="flex items-center gap-3 py-1.5 text-sm">
              <input type="checkbox" name="interests" value={o.value} className="h-5 w-5 shrink-0 accent-brand" /> {optLabel(o, lang)}
            </label>
          ))}
        </div>
      </fieldset>
      <Consent lang={lang} />
      <ErrorNote message={status.state === "error" ? status.message : undefined} />
      <Submit loading={status.state === "loading"} label={th ? "ลงทะเบียนฟรี" : "Register for free"} lang={lang} />
    </form>
  );
}
