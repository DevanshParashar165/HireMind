
export type Job = {
  id: string;
  title: string;
  company: string;
  companyInitials: string;
  location: string;
  workMode: "Remote" | "Hybrid" | "On-site";
  experience: string;
  salary: string;
  employmentType: string;
  postedAt: string;
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  description: string;
};