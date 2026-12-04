"use client";

import type { Lang } from "@/lib/locale";
import { useSubmit } from "./useSubmit";

export default function NewsletterForm({ lang }: { lang: Lang }) {
  const th = lang === "th";
  const { status, onSubmit } = useSubmit("/api/subscribe", [], lang);
  if (status.state === "success") return <p className="text-sm text-brand">{th ? "สมัครรับข่าวสารเรียบร้อย" : "Thanks — you're subscribed."}</p>;
  return (
    <form onSubmit={onSubmit} className="relative flex flex-wrap gap-2">
      <div aria-hidden className="absolute -left-[9999px]"><input name="website_url" tabIndex={-1} autoComplete="off" /></div>
      <input type="hidden" name="source" value="newsletter" />
      <input name="email" type="email" required placeholder={th ? "อีเมลของคุณ" : "Your email"} aria-label={th ? "อีเมล" : "Email"} className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-brand" />
      <button disabled={status.state === "loading"} className="btn-blue !px-4 !py-2.5">{th ? "สมัคร" : "Sign up"}</button>
      {status.state === "error" && <p className="w-full text-xs text-red-300" role="alert">{status.message}</p>}
    </form>
  );
}
