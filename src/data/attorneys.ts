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
    title: "Managing Partner",
    bio: "[Insert Ezra Nyariki's Bio — Describe background, career highlights, approach to law, notable achievements, and what drives the practice.]",
    specializations: [
      "[Insert Specialization 1]",
      "[Insert Specialization 2]",
      "[Insert Specialization 3]",
    ],
    education: [
      { degree: "[Insert Degree — e.g., LL.B]", institution: "[Insert Law School]", year: "[Year]" },
      { degree: "[Insert Degree — e.g., B.A.]", institution: "[Insert University]", year: "[Year]" },
    ],
    barAdmissions: [
      "[Insert Bar Admission 1]",
      "[Insert Bar Admission 2]",
    ],
    credentials: "[Insert Awards, Honors, Publications]",
    email: "[Insert Email]",
    phone: "[Insert Phone]",
  },
  {
    id: "cynthia-wambua",
    name: "Cynthia Wambua",
    title: "Partner",
    bio: "[Insert Cynthia Wambua's Bio — Describe background, career highlights, areas of expertise, and commitment to clients.]",
    specializations: [
      "[Insert Specialization 1]",
      "[Insert Specialization 2]",
      "[Insert Specialization 3]",
    ],
    education: [
      { degree: "[Insert Degree — e.g., LL.B]", institution: "[Insert Law School]", year: "[Year]" },
      { degree: "[Insert Degree — e.g., B.A.]", institution: "[Insert University]", year: "[Year]" },
    ],
    barAdmissions: [
      "[Insert Bar Admission 1]",
      "[Insert Bar Admission 2]",
    ],
    credentials: "[Insert Awards, Honors, Publications]",
    email: "[Insert Email]",
    phone: "[Insert Phone]",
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
    email: "[Insert Email]",
    phone: "[Insert Phone]",
  },
];
