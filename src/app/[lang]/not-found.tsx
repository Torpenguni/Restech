import Link from "next/link";
import { getLang, lp } from "@/lib/i18n";

export default function NotFound() {
  const th = getLang() === "th";
  return (
    <section className="container-x py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="h2 mt-2">{th ? "ไม่พบหน้านี้" : "Page not found"}</h1>
      <Link href={lp("/")} className="btn-primary mt-8">{th ? "กลับหน้าแรก" : "Back to home"}</Link>
    </section>
  );
}
