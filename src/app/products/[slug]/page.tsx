import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RfqForm from "@/components/forms/RfqForm";
import JsonLd from "@/components/JsonLd";
import { categoryBySlug, getProduct } from "@/lib/directory";
import { abs, breadcrumbLd } from "@/lib/schema";

/* eslint-disable @next/next/no-img-element */
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  if (!p) return { title: "Product not found" };
  return {
    title: `${p.name}${p.organization ? ` by ${p.organization.name}` : ""}`,
    description: p.description?.slice(0, 155),
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: p.images[0] ? { images: [p.images[0]] } : undefined,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getProduct((await params).slug);
  if (!p) notFound();
  const cat = p.category_slug ? categoryBySlug(p.category_slug) : undefined;
  const specs = Object.entries(p.specs ?? {});
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Exhibitors", path: "/exhibitors" },
            ...(p.organization ? [{ name: p.organization.name, path: `/exhibitors/${p.organization.slug}` }] : []),
            { name: p.name, path: `/products/${p.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: p.name,
            url: abs(`/products/${p.slug}`),
            ...(p.description && { description: p.description }),
            ...(p.images.length && { image: p.images }),
            ...(p.organization && { brand: { "@type": "Brand", name: p.organization.name } }),
            ...(cat && { category: cat.name }),
          },
        ]}
      />
      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_380px]">
          <div>
            <nav aria-label="Breadcrumb" className="mb-5 text-xs uppercase tracking-[0.18em] text-ink/50">
              <Link href="/exhibitors" className="hover:text-brand">Exhibitors</Link>
              {p.organization && <> / <Link href={`/exhibitors/${p.organization.slug}`} className="hover:text-brand">{p.organization.name}</Link></>}
            </nav>
            <h1 className="font-display text-3xl font-semibold md:text-5xl">{p.name}</h1>
            <p className="mt-3 text-ink/60">
              {p.organization && <>by <Link href={`/exhibitors/${p.organization.slug}`} className="font-semibold text-brand hover:underline">{p.organization.name}</Link></>}
              {cat && <> · <Link href={`/exhibitors/category/${cat.slug}`} className="hover:underline">{cat.name}</Link></>}
            </p>
            {p.images.length > 0 && (
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {p.images.slice(0, 6).map((src, i) => <img key={src} src={src} alt={`${p.name} — photo ${i + 1}`} className="aspect-[4/3] w-full rounded-2xl object-cover" loading={i ? "lazy" : "eager"} />)}
              </div>
            )}
            {p.description && <p className="mt-8 whitespace-pre-line leading-relaxed text-ink/75">{p.description}</p>}
            {(specs.length > 0 || p.price_range) && (
              <table className="mt-8 w-full overflow-hidden rounded-2xl border border-line bg-white text-sm">
                <tbody>
                  {specs.map(([k, v]) => <tr key={k} className="border-b border-line"><th className="w-1/3 bg-mist px-4 py-3 text-left font-medium">{k}</th><td className="px-4 py-3">{v}</td></tr>)}
                  {p.price_range && <tr><th className="bg-mist px-4 py-3 text-left font-medium">Price range</th><td className="px-4 py-3">{p.price_range}</td></tr>}
                </tbody>
              </table>
            )}
          </div>
          <aside className="h-fit rounded-2xl border border-line bg-white p-6 lg:sticky lg:top-24">
            <h2 className="text-lg font-semibold">Request a quotation</h2>
            <p className="mb-5 mt-1 text-sm text-ink/60">Restech forwards your request to {p.organization?.name ?? "the supplier"}.</p>
            {p.organization && <RfqForm organization={p.organization.slug} product={p.slug} />}
          </aside>
        </div>
      </section>
    </>
  );
}
