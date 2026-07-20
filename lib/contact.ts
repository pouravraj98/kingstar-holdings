import { z } from "zod";

// Shared between the client ContactForm and the server /api/contact route.
export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  company: z.string().min(2, "Please enter your company."),
  email: z.string().min(1, "Email is required.").email("Enter a valid email address."),
  country: z.string().min(2, "Please enter your country."),
  service: z.string().min(1, "Please choose a service."),
  message: z
    .string()
    .min(10, "Tell us a little more (at least 10 characters).")
    .max(2000, "Please keep it under 2000 characters."),
});

export type ContactValues = z.infer<typeof contactSchema>;
