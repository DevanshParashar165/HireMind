
import Link from "next/link";
import {
  ArrowLeft,
  MapPin,
  BriefcaseBusiness,
  Wallet,
  Clock3,
  CheckCircle2,
  CircleAlert,
  ExternalLink,
  Building2,
} from "lucide-react";

import type { Job } from "../types/job";

type JobDetailsProps = {
  job: Job;
};

export default function JobDetails({ job }: JobDetailsProps) {
  const matchColor =
    job.matchScore >= 85
      ? "text-[var(--success)]"
      : job.matchScore >= 70
        ? "text-[var(--warning)]"
        : "text-[var(--muted)]";

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6">
      {/* Back navigation */}
      <Link
        href="/jobs/recommended"
        className="inline-flex items-center gap-2 text-sm text-[var(--muted)] transition hover:text-[var(--primary)]"
      >
        <ArrowLeft size={17} />
        Back to recommended jobs
      </Link>

      {/* Job header */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-lg font-bold text-[var(--primary)]">
              {job.companyInitials}
            </div>

            <div className="min-w-0">
              <h1 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
                {job.title}
              </h1>

              <p className="mt-2 flex items-center gap-2 text-sm text-[var(--foreground-secondary)]">
                <Building2 size={16} />
                {job.company}
              </p>
            </div>
          </div>

          <div className="shrink-0 rounded-xl border border-[var(--border)] bg-[var(--background-secondary)] p-4 sm:min-w-32 sm:text-center">
            <p className="text-xs text-[var(--muted)]">Your match</p>
            <p className={`mt-1 text-2xl font-bold ${matchColor}`}>
              {job.matchScore}%
            </p>
          </div>
        </div>

        {/* Job metadata */}
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-4 border-t border-[var(--border)] pt-5 text-sm text-[var(--muted)]">
          <span className="flex items-center gap-2">
            <MapPin size={16} />
            {job.location}
          </span>

          <span className="flex items-center gap-2">
            <BriefcaseBusiness size={16} />
            {job.experience}
          </span>

          <span className="flex items-center gap-2">
            <Wallet size={16} />
            {job.salary}
          </span>

          <span className="flex items-center gap-2">
            <Clock3 size={16} />
            {job.postedAt}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-md bg-[var(--primary-soft)] px-3 py-1.5 text-xs font-medium text-[var(--primary)]">
            {job.workMode}
          </span>

          <span className="rounded-md bg-[var(--background-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--foreground-secondary)]">
            {job.employmentType}
          </span>
        </div>

        {/* Apply action */}
        <div className="mt-6 flex flex-col gap-3 border-t border-[var(--border)] pt-5 sm:flex-row">
          <a
            href={job.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Apply on company website
            <ExternalLink size={16} />
          </a>

          <span className="flex items-center text-xs text-[var(--muted)]">
            Source: {job.source}
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
        {/* Left column */}
        <div className="min-w-0 space-y-6">
          {/* Description */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">
              About this role
            </h2>

            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              {job.description}
            </p>
          </div>

          {/* Responsibilities */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">
              Responsibilities
            </h2>

            <ul className="mt-4 space-y-3">
              {job.responsibilities.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm leading-6 text-[var(--muted)]"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-1 shrink-0 text-[var(--success)]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Requirements */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">
              Requirements
            </h2>

            <ul className="mt-4 space-y-3">
              {job.requirements.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm leading-6 text-[var(--muted)]"
                >
                  <CircleAlert
                    size={17}
                    className="mt-1 shrink-0 text-[var(--primary)]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right column */}
        <aside className="min-w-0 space-y-6">
          {/* Required skills */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-base font-semibold text-[var(--foreground)]">
              Required skills
            </h2>

            <div className="mt-4 flex flex-wrap gap-2">
              {job.requiredSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-[var(--border)] bg-[var(--background-secondary)] px-3 py-2 text-xs text-[var(--foreground-secondary)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Preferred skills */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-base font-semibold text-[var(--foreground)]">
              Preferred skills
            </h2>

            <div className="mt-4 flex flex-wrap gap-2">
              {job.preferredSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-[var(--border)] bg-[var(--background-secondary)] px-3 py-2 text-xs text-[var(--foreground-secondary)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Match analysis */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h2 className="text-base font-semibold text-[var(--foreground)]">
              Your skill analysis
            </h2>

            <div className="mt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--muted)]">Profile match</span>
                <span className={`font-bold ${matchColor}`}>
                  {job.matchScore}%
                </span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--border)]">
                <div
                  className="h-full rounded-full bg-[var(--primary)]"
                  style={{ width: `${job.matchScore}%` }}
                />
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-3 text-xs font-semibold text-[var(--success)]">
                Skills you have
              </p>

              <div className="flex flex-wrap gap-2">
                {job.matchedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-[var(--success)]/10 px-2.5 py-1.5 text-xs text-[var(--success)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-3 text-xs font-semibold text-[var(--warning)]">
                Skills to develop
              </p>

              <div className="flex flex-wrap gap-2">
                {job.missingSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-[var(--warning)]/10 px-2.5 py-1.5 text-xs text-[var(--warning)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
