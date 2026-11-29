import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      name: data.name,
      email: data.email,
      business: data.business || null,
      message: data.message,
    });
    if (error) {
      console.error("contact insert failed", error.message);
      throw new Error("Could not send your message. Please try again.");
    }
    return { ok: true };
  });
