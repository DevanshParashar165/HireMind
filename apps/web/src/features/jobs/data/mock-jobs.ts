import type { Job } from "../types/job";

export const mockJobs: Job[] = [
  {
    id: "job-001",
    title: "Junior Backend Developer",
    company: "TechNova",
    companyInitials: "TN",
    location: "Bengaluru, India",
    workMode: "Hybrid",
    experience: "0–2 years",
    salary: "₹5–8 LPA",
    employmentType: "Full-time",
    postedAt: "2 days ago",
    matchScore: 92,
    matchedSkills: ["Node.js", "TypeScript", "MongoDB", "REST APIs"],
    missingSkills: ["Redis", "Docker"],
    description:
      "Build scalable backend services, develop REST APIs and collaborate with frontend engineers.",

    responsibilities: [
      "Design and develop scalable backend APIs.",
      "Build and maintain RESTful services.",
      "Collaborate with frontend and product teams.",
      "Write maintainable and testable code.",
    ],

    requirements: [
      "Strong understanding of JavaScript and TypeScript.",
      "Knowledge of Node.js and Express.",
      "Understanding of databases and REST APIs.",
      "Good problem-solving skills.",
    ],

    requiredSkills: ["Node.js", "TypeScript", "MongoDB", "REST APIs"],
    preferredSkills: ["Redis", "Docker", "AWS"],

    source: "Company Careers",
    sourceUrl: "https://example.com/jobs/job-001",
  },
  {
    id: "job-002",
    title: "Full Stack Developer",
    company: "InnovateX",
    companyInitials: "IX",
    location: "Noida, India",
    workMode: "On-site",
    experience: "0–1 years",
    salary: "₹4–6 LPA",
    employmentType: "Full-time",
    postedAt: "1 day ago",
    matchScore: 87,
    matchedSkills: ["React", "Node.js", "JavaScript", "MongoDB"],
    missingSkills: ["Next.js", "AWS"],
    description:
      "Work on modern full-stack applications and contribute to product development.",

    responsibilities: [
      "Develop responsive frontend applications.",
      "Build backend APIs and integrations.",
      "Work with databases and application architecture.",
      "Collaborate with engineering teams.",
    ],

    requirements: [
      "Knowledge of React and JavaScript.",
      "Understanding of Node.js.",
      "Experience with MongoDB or SQL databases.",
      "Familiarity with Git and development workflows.",
    ],

    requiredSkills: ["React", "JavaScript", "Node.js", "MongoDB"],
    preferredSkills: ["Next.js", "AWS", "TypeScript"],

    source: "Company Careers",
    sourceUrl: "https://example.com/jobs/job-002",
  },
];
