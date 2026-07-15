import { z } from 'zod';

export const enquirySchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Tell us a little more about what you need (min. 10 characters)'),
  // Honeypot field — real users never fill this in; bots typically do.
  company: z.string().max(0).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
