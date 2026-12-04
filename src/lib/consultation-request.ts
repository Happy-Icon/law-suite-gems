import { z } from "zod";

export const consultationPracticeAreas = [
  "Conveyancing",
  "Litigation",
  "Family Law",
  "Immigration",
  "Government Regulatory Compliance",
  "Advisory",
] as const;

export const consultationRequestSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(1).max(40),
  practiceArea: z.enum(consultationPracticeAreas),
  preferredDate: z.string().max(10),
  preferredTime: z.string().max(5),
  message: z.string().trim().min(1).max(4000),
});

export type ConsultationRequest = z.infer<typeof consultationRequestSchema>;