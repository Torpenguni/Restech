import { consentFields, handleInsert } from "@/lib/api";
import { categoryOptions, exhibitGoals, participation, standSizes } from "@/lib/options";

const goalValues = exhibitGoals.map((o) => o.value);

export async function POST(req: Request) {
  return handleInsert(
    req,
    "exhibitor_leads",
    {
      first_name: { required: true, max: 100 },
      last_name: { required: true, max: 100 },
      email: { required: true, email: true, max: 200 },
      phone: { required: true, max: 40 },
      company: { required: true, max: 200 },
      job_title: { required: true, max: 120 },
      website: { max: 200 },
      country: { required: true, max: 80 },
      segment: { required: true, oneOf: categoryOptions.map((o) => o.value) },
      participation: { required: true, oneOf: participation.map((o) => o.value) },
      stand_size: { oneOf: standSizes.map((o) => o.value) },
      lang: { oneOf: ["th", "en"] },
      products: { required: true, max: 2000 },
      messaging_id: { max: 80 },
      booth_interest: { max: 40 },
      utm_source: { max: 120 },
      utm_medium: { max: 120 },
      utm_campaign: { max: 120 },
    },
    (body) => ({
      ...consentFields(body),
      goals: Array.isArray(body.goals) ? body.goals.filter((g): g is string => typeof g === "string" && goalValues.includes(g)) : [],
    }),
  );
}
