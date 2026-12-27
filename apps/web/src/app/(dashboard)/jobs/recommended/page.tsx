
import JobCard from "@/features/jobs/components/job-card";
import { mockJobs } from "@/features/jobs/data/mock-jobs";

export default function RecommendedJobsPage() {
  return (
    <section className="space-y-6">
      {/* Page heading */}
      <div>
        <p className="text-sm text-[var(--primary)]">
          Your career opportunities
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--foreground)] md:text-3xl">
          Recommended Jobs
        </h1>

        <p className="mt-2 text-sm text-[var(--muted)]">
          Discover opportunities matched with your skills, experience and
          career goals.
        </p>
      </div>

      {/* Jobs list */}
      <div className="grid gap-5">
        {mockJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </section>
  );
}
