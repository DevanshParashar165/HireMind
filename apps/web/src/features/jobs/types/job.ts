
export type Job = {
  id: string;

  // Basic information
  title: string;
  company: string;
  companyInitials: string;
  location: string;
  workMode: "Remote" | "Hybrid" | "On-site";
  experience: string;
  salary: string;
  employmentType: string;
  postedAt: string;

  // Job description
  description: string;
  responsibilities: string[];
  requirements: string[];

  // Skills
  requiredSkills: string[];
  preferredSkills: string[];

  // Candidate matching
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];

  // Source and application
  source: string;
  sourceUrl: string;
};
