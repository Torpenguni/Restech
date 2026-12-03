import { handleInsert } from "@/lib/api";

// Request-for-quotation from exhibitor / product pages → rfq_inquiries.
// TODO: Queue consumer emails the exhibitor (Resend) and sets delivered_at.
export async function POST(req: Request) {
  return handleInsert(
    req,
    "rfq_inquiries",
    {
      organization_slug: { required: true, max: 120 },
      product_slug: { max: 160 },
      name: { required: true, max: 120 },
      company: { required: true, max: 200 },
      email: { required: true, email: true, max: 200 },
      phone: { max: 40 },
      branches: { max: 40 },
      message: { required: true, max: 2000 },
    },
    (body) => ({ consent_share: body.consent_share === "on" }),
  );
}
