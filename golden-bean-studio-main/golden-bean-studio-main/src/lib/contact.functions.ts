import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact.schema";

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: row, error } = await supabaseAdmin
      .from("contact_messages")
      .insert({
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        subject: data.subject || null,
        message: data.message,
      })
      .select("id")
      .single();

    if (error) {
      console.error("[contact] insert failed", error);
      throw new Error("We couldn't save your message. Please try again.");
    }

    return { ok: true as const, id: row.id };
  });
