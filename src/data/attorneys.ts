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
    id: "attorney-1",
    name: "[Attorney Name 1]",
    title: "[Insert Title / Managing Partner]",
    bio: "[Insert Attorney Bio — Describe this attorney's background, career highlights, approach to law, notable achievements, and what drives their practice. Include personal touches that humanize the profile.]",
    specializations: [
      "[Insert Specialization 1]",
      "[Insert Specialization 2]",
      "[Insert Specialization 3]",
    ],
    education: [
      { degree: "[Insert Degree — e.g., J.D.]", institution: "[Insert Law School]", year: "[Year]" },
      { degree: "[Insert Degree — e.g., B.A.]", institution: "[Insert University]", year: "[Year]" },
    ],
    barAdmissions: [
      "[Insert State Bar 1]",
      "[Insert State Bar 2]",
      "[Insert Federal Court Admission]",
    ],
    credentials: "[Insert Awards, Honors, Publications]",
    email: "[Insert Email]",
    phone: "[Insert Phone]",
  },
  {
    id: "attorney-2",
    name: "[Attorney Name 2]",
    title: "[Insert Title / Senior Partner]",
    bio: "[Insert Attorney Bio — Education, experience, specializations, notable cases, and personal philosophy on legal practice.]",
    specializations: [
      "[Insert Specialization 1]",
      "[Insert Specialization 2]",
    ],
    education: [
      { degree: "[Insert Degree]", institution: "[Insert Law School]", year: "[Year]" },
      { degree: "[Insert Degree]", institution: "[Insert University]", year: "[Year]" },
    ],
    barAdmissions: [
      "[Insert State Bar 1]",
      "[Insert State Bar 2]",
    ],
    credentials: "[Insert Awards, Honors, Publications]",
    email: "[Insert Email]",
    phone: "[Insert Phone]",
  },
  {
    id: "attorney-3",
    name: "[Attorney Name 3]",
    title: "[Insert Title / Of Counsel]",
    bio: "[Insert Attorney Bio — Background, expertise, career path, and commitment to clients.]",
    specializations: [
      "[Insert Specialization 1]",
      "[Insert Specialization 2]",
      "[Insert Specialization 3]",
    ],
    education: [
      { degree: "[Insert Degree]", institution: "[Insert Law School]", year: "[Year]" },
      { degree: "[Insert Degree]", institution: "[Insert University]", year: "[Year]" },
    ],
    barAdmissions: [
      "[Insert State Bar 1]",
    ],
    credentials: "[Insert Awards, Honors, Publications]",
    email: "[Insert Email]",
    phone: "[Insert Phone]",
  },
  {
    id: "attorney-4",
    name: "[Attorney Name 4]",
    title: "[Insert Title / Partner]",
    bio: "[Insert Attorney Bio — Describe their journey, areas of focus, and what distinguishes them in their field.]",
    specializations: [
      "[Insert Specialization 1]",
      "[Insert Specialization 2]",
    ],
    education: [
      { degree: "[Insert Degree]", institution: "[Insert Law School]", year: "[Year]" },
      { degree: "[Insert Degree]", institution: "[Insert University]", year: "[Year]" },
    ],
    barAdmissions: [
      "[Insert State Bar 1]",
      "[Insert State Bar 2]",
    ],
    credentials: "[Insert Awards, Honors, Publications]",
    email: "[Insert Email]",
    phone: "[Insert Phone]",
  },
  {
    id: "attorney-5",
    name: "[Attorney Name 5]",
    title: "[Insert Title / Associate]",
    bio: "[Insert Attorney Bio — Early career, passion for law, client-focused approach, and ambitions.]",
    specializations: [
      "[Insert Specialization 1]",
      "[Insert Specialization 2]",
    ],
    education: [
      { degree: "[Insert Degree]", institution: "[Insert Law School]", year: "[Year]" },
      { degree: "[Insert Degree]", institution: "[Insert University]", year: "[Year]" },
    ],
    barAdmissions: [
      "[Insert State Bar 1]",
    ],
    credentials: "[Insert Awards, Honors, Publications]",
    email: "[Insert Email]",
    phone: "[Insert Phone]",
  },
  {
    id: "attorney-6",
    name: "[Attorney Name 6]",
    title: "[Insert Title / Partner]",
    bio: "[Insert Attorney Bio — Expertise, leadership roles, published works, and dedication to legal excellence.]",
    specializations: [
      "[Insert Specialization 1]",
      "[Insert Specialization 2]",
      "[Insert Specialization 3]",
    ],
    education: [
      { degree: "[Insert Degree]", institution: "[Insert Law School]", year: "[Year]" },
      { degree: "[Insert Degree]", institution: "[Insert University]", year: "[Year]" },
    ],
    barAdmissions: [
      "[Insert State Bar 1]",
      "[Insert State Bar 2]",
    ],
    credentials: "[Insert Awards, Honors, Publications]",
    email: "[Insert Email]",
    phone: "[Insert Phone]",
  },
];
