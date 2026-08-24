import { z } from "zod";

export const checkoutSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required.").max(50),
  lastName: z.string().trim().min(1, "Last name is required.").max(50),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  phone: z
    .string()
    .trim()
    .min(6, "Enter a valid phone number.")
    .max(30),
  address: z
    .string()
    .trim()
    .min(5, "Enter a complete street address.")
    .max(150),
  city: z.string().trim().min(2, "City is required.").max(80),
  postalCode: z.string().trim().min(3, "Postal code is required.").max(20),
  country: z.string().trim().min(2, "Country is required.").max(80),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
