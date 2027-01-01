import { notifyOwner } from "@lovable.dev/email-js";
import { createServerFn } from "@tanstack/react-start";

import { enquirySchema } from "./enquiry-schema";

// Saves an Experiences enquiry, then emails the project's owner about it.
export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("experience_enquiries").insert({
      id,
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      occasion: data.occasion,
      preferred_date: data.preferredDate || null,
      guests: data.guests ? Number(data.guests) : null,
      message: data.message || null,
    });
    if (error) {
      console.error("enquiry insert failed", error.message);
      return { ok: false as const };
    }
    if (data.trap) return { ok: true as const }; // a bot or a check: stored, not emailed

    const result = await notifyOwner(
      {
        subject: "New Experiences enquiry",
        text: [
          `Name: ${data.name}`,
          `Phone: ${data.phone}`,
          `Email: ${data.email || "-"}`,
          `Occasion: ${data.occasion}`,
          `Preferred date: ${data.preferredDate || "-"}`,
          `Guests: ${data.guests || "-"}`,
          "",
          data.message || "(no message)",
        ].join("\n"),
        ...(data.email ? { replyTo: data.email } : {}),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
