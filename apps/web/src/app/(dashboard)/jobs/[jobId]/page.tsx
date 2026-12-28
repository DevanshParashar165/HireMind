
import { notFound } from "next/navigation";

import { mockJobs } from "@/features/jobs/data/mock-jobs";
import JobDetails from "@/features/jobs/components/job-details";

type JobDetailsPageProps = {
  params: Promise<{
    jobId: string;
  }>;
};

export default async function JobDetailsPage({
  params,
}: JobDetailsPageProps) {
  const { jobId } = await params;

  const job = mockJobs.find((item) => item.id === jobId);

  if (!job) {
    notFound();
  }

  return <JobDetails job={job} />;
}
