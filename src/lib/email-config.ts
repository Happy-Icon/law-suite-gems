export const firmEmailConfiguration = {
  generalInquiries: "info@celawllp.com",
  consultationSubject: "New Consultation Request – C.E. Law LLP",
  advocateInquirySubject: "Legal Inquiry – C.E. Law LLP",
} as const;

export const advocateEmailConfiguration = {
  "ezra-nyariki": {
    name: "Ezra Nyariki",
    address: "nyariki@celawllp.com",
  },
  "cynthia-wambua": {
    name: "Cynthia Wambua",
    address: "wambua@celawllp.com",
  },
  "associate-1": {
    name: "Associate profile",
    address: firmEmailConfiguration.generalInquiries,
  },
} as const;

export const createAdvocateEmailLink = (address: string) =>
  `mailto:${address}?subject=${encodeURIComponent(firmEmailConfiguration.advocateInquirySubject)}`;