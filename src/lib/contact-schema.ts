import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  business: z.string().trim().max(150).optional(),
  message: z.string().trim().min(1, "Please write a short message").max(1000),
});
export type ContactInput = z.infer<typeof contactSchema>;
