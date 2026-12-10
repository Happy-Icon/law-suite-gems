import { z } from "zod";

export const consultationPracticeAreas = [
  "Civil Litigation",
  "Criminal Litigation",
  "Conveyancing",
  "Commercial Law",
  "Family Law",
  "Employment & Labour Matters",
  "Succession & Probate",
  "Other Legal Matters",
] as const;

export type ConsultationPracticeArea = (typeof consultationPracticeAreas)[number];

const PRACTICE_AREA_BASE_MAP: Record<
  ConsultationPracticeArea,
  "land" | "litigation" | "family" | "immigration" | "compliance" | "advisory"
> = {
  "Civil Litigation": "litigation",
  "Criminal Litigation": "litigation",
  Conveyancing: "land",
  "Commercial Law": "advisory",
  "Family Law": "family",
  "Employment & Labour Matters": "litigation",
  "Succession & Probate": "family",
  "Other Legal Matters": "advisory",
};

export function mapPracticeAreaToPayload(area: ConsultationPracticeArea): {
  practiceArea: "land" | "litigation" | "family" | "immigration" | "compliance" | "advisory";
  practiceAreaLabel: string;
} {
  return {
    practiceArea: PRACTICE_AREA_BASE_MAP[area],
    practiceAreaLabel: area,
  };
}

export const consultationRequestSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.string().trim().email("Enter a valid email address.").max(255),
  phone: z.string().trim().min(7, "Enter a valid phone number.").max(40),
  practiceArea: z.enum(consultationPracticeAreas),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Select a preferred consultation date."),
  preferredTime: z
    .string()
    .regex(/^\d{2}:\d{2}$/, "Select a preferred consultation time."),
  message: z.string().trim().min(1, "Enter a brief description of your legal matter.").max(4000),
});

export type ConsultationRequest = z.infer<typeof consultationRequestSchema>;
