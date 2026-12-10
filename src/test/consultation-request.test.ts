import { describe, expect, it } from "vitest";
import {
  consultationPracticeAreas,
  consultationRequestSchema,
  mapPracticeAreaToPayload,
} from "@/lib/consultation-request";

const validRequest = {
  name: "Jane Doe",
  email: "jane@example.com",
  phone: "+254 700 000 000",
  practiceArea: "Conveyancing" as const,
  preferredDate: "2026-12-20",
  preferredTime: "10:00",
  message: "I need help with a property matter.",
};

describe("consultation request validation", () => {
  it("requires a full name", () => {
    expect(consultationRequestSchema.safeParse({ ...validRequest, name: "" }).success).toBe(false);
  });

  it("requires a valid email address", () => {
    expect(
      consultationRequestSchema.safeParse({ ...validRequest, email: "not-an-email" }).success,
    ).toBe(false);
  });

  it("requires a valid phone number", () => {
    expect(consultationRequestSchema.safeParse({ ...validRequest, phone: "" }).success).toBe(false);
  });

  it("supports all 8 practice categories and maps them for the backend", () => {
    expect(consultationPracticeAreas).toHaveLength(8);
    expect(consultationRequestSchema.safeParse({ ...validRequest, practiceArea: "" }).success).toBe(
      false,
    );
    expect(mapPracticeAreaToPayload("Civil Litigation")).toEqual({
      practiceArea: "litigation",
      practiceAreaLabel: "Civil Litigation",
    });
    expect(mapPracticeAreaToPayload("Criminal Litigation")).toEqual({
      practiceArea: "litigation",
      practiceAreaLabel: "Criminal Litigation",
    });
    expect(mapPracticeAreaToPayload("Conveyancing")).toEqual({
      practiceArea: "land",
      practiceAreaLabel: "Conveyancing",
    });
  });

  it("requires preferred date and time in YYYY-MM-DD / HH:MM format", () => {
    expect(
      consultationRequestSchema.safeParse({ ...validRequest, preferredDate: "" }).success,
    ).toBe(false);
    expect(
      consultationRequestSchema.safeParse({ ...validRequest, preferredTime: "" }).success,
    ).toBe(false);
  });

  it("requires a brief matter description and accepts a valid request", () => {
    expect(consultationRequestSchema.safeParse({ ...validRequest, message: "" }).success).toBe(
      false,
    );
    expect(consultationRequestSchema.safeParse(validRequest).success).toBe(true);
  });
});
