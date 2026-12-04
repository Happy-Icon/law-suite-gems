import { advocateEmailConfiguration } from "@/lib/email-config";

export interface Attorney {
  id: string;
  name: string;
  title: string;
  bio: string;
  specializations: string[];
  education: { degree: string; institution: string; year: string }[];
  barAdmissions: string[];
  credentials: string;
  email: string;
  phone: string;
}

export const attorneys: Attorney[] = [
  {
    id: "ezra-nyariki",
    name: "Ezra Nyariki",
    title: "Partner",
    bio: "Ezra Nyariki is a seasoned Advocate of the High Court of Kenya, holding a Bachelor of Laws (LL.B) degree from Moi University (2015) and a Postgraduate Diploma in Law from the Kenya School of Law. He is currently pursuing a Master of Laws (LL.M) degree at Daystar University, further strengthening his academic foundation and commitment to professional development.\n\nEzra began his legal career as an intern at Shem Kebongo & Co. Advocates in September 2014, where he gained foundational experience in legal practice. His dedication, professional competence and legal expertise saw him rise to the position of Associate Advocate in July 2018, a role he held until September 2021.\n\nIn October 2021, Ezra assumed the role of Managing Partner at Musa, Nyariki & Co. Advocates, where he successfully led the firm until December 2024. He subsequently merged his firm with Cynthia Wambua's C.N Wambua & Co. Advocates to establish C & E Law LLP Advocates, where he currently serves as a Partner.\n\nHis expertise spans a wide range of legal practice areas, including criminal and civil litigation, employment and labour relations, corporate and commercial law, probate and administration, and real estate conveyancing.\n\nHis extensive legal experience, academic advancement and unwavering commitment to delivering practical, strategic and client-focused legal solutions make him a vital pillar of C & E Law LLP Advocates.",
    specializations: [
      "Criminal & Civil Litigation",
      "Employment & Labour Relations",
      "Corporate & Commercial Law",
      "Probate & Administration",
      "Real Estate & Conveyancing",
    ],
    education: [
      { degree: "Bachelor of Laws (LL.B)", institution: "Moi University", year: "2015" },
      { degree: "Postgraduate Diploma in Law", institution: "Kenya School of Law", year: "" },
      { degree: "Master of Laws (LL.M)", institution: "Daystar University", year: "Ongoing" },
    ],
    barAdmissions: [
      "Advocate of the High Court of Kenya",
    ],
    credentials: "",
    email: advocateEmailConfiguration["ezra-nyariki"].address,
    phone: "+254 704 285 692",
  },
  {
    id: "cynthia-wambua",
    name: "Cynthia Wambua",
    title: "Partner",
    bio: "Cynthia Wambua is an Advocate of the High Court of Kenya and a Partner at C & E Law LLP Advocates. She holds a Bachelor of Laws (LL.B) degree from Moi University, obtained in 2019, and a Postgraduate Diploma in Law from the Kenya School of Law.\n\nCynthia began her legal career as an intern at Matata & Company Advocates before undertaking her pupillage at Mwende Waweru & Company Associates, where she developed practical experience across various areas of legal practice. She subsequently joined Obonyo Legal Advocates in February 2022, serving the firm until April 2024.\n\nIn May 2025, Cynthia established C.N Wambua & Co. Advocates, focusing on client-centred legal solutions. She later merged her practice with Ezra Nyariki’s Musa, Nyariki & Co. Advocates to establish C & E Law LLP Advocates, where she currently serves as a Partner.\n\nHer practice encompasses real estate conveyancing, corporate and commercial law, and family law, including probate and administration, divorce, and children’s law. Cynthia is committed to providing practical, professional and client-focused legal services tailored to her clients’ needs.",
    specializations: [
      "Real Estate & Conveyancing",
      "Corporate & Commercial Law",
      "Family Law",
      "Probate & Administration",
      "Divorce",
      "Children’s Law",
    ],
    education: [
      { degree: "Bachelor of Laws (LL.B)", institution: "Moi University", year: "2019" },
      { degree: "Postgraduate Diploma in Law", institution: "Kenya School of Law", year: "" },
    ],
    barAdmissions: [
      "Advocate of the High Court of Kenya",
    ],
    credentials: "",
    email: advocateEmailConfiguration["cynthia-wambua"].address,
    phone: "+254 708 512 408",
  },
  {
    id: "associate-1",
    name: "[Associate Name]",
    title: "Associate",
    bio: "[Insert Associate Bio — Background, expertise, and dedication to the firm's mission.]",
    specializations: [
      "[Insert Specialization 1]",
      "[Insert Specialization 2]",
    ],
    education: [
      { degree: "[Insert Degree]", institution: "[Insert Law School]", year: "[Year]" },
      { degree: "[Insert Degree]", institution: "[Insert University]", year: "[Year]" },
    ],
    barAdmissions: [
      "[Insert Bar Admission 1]",
    ],
    credentials: "[Insert Awards, Honors, Publications]",
    email: advocateEmailConfiguration["associate-1"].address,
    phone: "[Insert Phone]",
  },
];
