import { z } from "zod";

export const ENQUIRY_OCCASIONS = ["Date night", "Birthday", "Celebration", "Group table"] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s-]{8,16}$/, "Please enter a valid phone number"),
  email: z.union([z.literal(""), z.email("Please enter a valid email").max(120)]),
  occasion: z.enum(ENQUIRY_OCCASIONS),
  preferredDate: z.union([z.literal(""), z.string().regex(/^\d{4}-\d{2}-\d{2}$/)]),
  guests: z.union([z.literal(""), z.string().regex(/^\d{1,3}$/, "Please enter a number")]),
  message: z.string().trim().max(1000),
  trap: z.string().max(200),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
