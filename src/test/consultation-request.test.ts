import { describe, expect, it } from "vitest";
import { consultationRequestSchema } from "@/lib/consultation-request";

const validRequest = {
  name: "Jane Doe",
  email: "jane@example.com",
  phone: "+254 700 000 000",
  practiceArea: "Conveyancing",
  preferredDate: "",
  preferredTime: "",
  message: "I need help with a property matter.",
};

describe("consultation request validation", () => {
  it("requires a full name", () => {
    expect(consultationRequestSchema.safeParse({ ...validRequest, name: "" }).success).toBe(false);
  });

  it("requires a valid email address", () => {
    expect(consultationRequestSchema.safeParse({ ...validRequest, email: "not-an-email" }).success).toBe(false);
  });

  it("requires a phone number", () => {
    expect(consultationRequestSchema.safeParse({ ...validRequest, phone: "" }).success).toBe(false);
  });

  it("requires an area of legal assistance", () => {
    expect(consultationRequestSchema.safeParse({ ...validRequest, practiceArea: "" }).success).toBe(false);
  });

  it("requires a brief matter description", () => {
    expect(consultationRequestSchema.safeParse({ ...validRequest, message: "" }).success).toBe(false);
  });

  it("allows the preferred consultation date to be omitted", () => {
    expect(consultationRequestSchema.safeParse(validRequest).success).toBe(true);
  });
});