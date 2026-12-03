import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\d\s-]{7,20}$/, "Please enter a valid phone number."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150)
    .nullish(),
  requestType: z.string().trim().min(1, "Please choose a service."),
  subject: z.string().trim().max(150).default(""),
  message: z
    .string()
    .trim()
    .min(10, "Your message must be at least 10 characters.")
    .max(3000),
});
