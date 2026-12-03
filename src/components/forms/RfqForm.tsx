"use client";

import { ErrorNote, Honeypot, Input, Submit, Success } from "./Fields";
import { useSubmit } from "./useSubmit";

/** Request a quotation from an exhibitor. Details are forwarded by Restech — the exhibitor's email is never shown. */
export default function RfqForm({ organization, product }: { organization: string; product?: string }) {
  const { status, onSubmit } = useSubmit("/api/rfq");
  if (status.state === "success")
    return <Success title="Request sent">We have forwarded your request. The company will contact you directly.</Success>;
  return (
    <form onSubmit={onSubmit} className="relative space-y-4">
      <Honeypot />
      <input type="hidden" name="organization_slug" value={organization} />
      {product && <input type="hidden" name="product_slug" value={product} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="name" label="Your name" />
        <Input name="company" label="Restaurant / company" />
        <Input name="email" label="Email" type="email" />
        <Input name="phone" label="Phone" type="tel" required={false} />
        <Input name="branches" label="Number of branches" required={false} />
      </div>
      <label className="block">
        <span className="label">What do you need? <span className="text-brand">*</span></span>
        <textarea name="message" required rows={4} maxLength={2000} className="field" />
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="consent_share" required className="mt-0.5 h-5 w-5 shrink-0 accent-brand" />
        <span>I agree that Restech may send my details to this company so they can reply to my request.</span>
      </label>
      <ErrorNote message={status.state === "error" ? status.message : undefined} />
      <Submit loading={status.state === "loading"} label="Send request" />
    </form>
  );
}
