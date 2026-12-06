import { describe, expect, it } from "vitest";
import {
  advocateEmailConfiguration,
  createAdvocateEmailLink,
  firmEmailConfiguration,
} from "@/lib/email-config";

describe("firm and advocate email mapping", () => {
  it("routes general inquiries to the firm inbox", () => {
    expect(firmEmailConfiguration.generalInquiries).toBe("info@celawllp.com");
  });

  it("maps Ezra Nyariki to his registered address", () => {
    expect(advocateEmailConfiguration["ezra-nyariki"].address).toBe("nyariki@celawllp.com");
  });

  it("maps Cynthia Wambua to her registered address", () => {
    expect(advocateEmailConfiguration["cynthia-wambua"].address).toBe("wambua@celawllp.com");
  });

  it("prepopulates the required subject for an advocate inquiry", () => {
    expect(createAdvocateEmailLink("nyariki@celawllp.com")).toBe(
      "mailto:nyariki@celawllp.com?subject=Legal%20Inquiry%20%E2%80%93%20C.E.%20Law%20LLP"
    );
  });
});