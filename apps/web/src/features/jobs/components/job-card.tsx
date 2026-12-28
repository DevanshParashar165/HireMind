
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Bookmark,
  MapPin,
  BriefcaseBusiness,
  Clock3,
  Wallet,
  Check,
  Plus,
} from "lucide-react";
import type { Job } from "../types/job";

type JobCardProps = {
  job: Job;
};

export default function JobCard({ job }: JobCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  const matchColor =
    job.matchScore >= 85
      ? "text-[var(--success)]"
      : job.matchScore >= 70
        ? "text-[var(--warning)]"
        : "text-[var(--muted)]";

  return (
    <article className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-sm)] transition hover:border-[var(--primary)]/40 hover:shadow-[var(--shadow-md)] sm:p-5 lg:p-6">

      {/* Header */}
      <div className="flex items-start justify-between gap-3 sm:gap-4">
        <div className="flex min-w-0 items-start gap-3 sm:gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-sm font-bold text-[var(--primary)] sm:h-12 sm:w-12">
            {job.companyInitials}
          </div>

          <div className="min-w-0">
            <h3 className="break-words text-sm font-semibold text-[var(--foreground)] sm:text-base lg:text-lg">
              {job.title}
            </h3>

            <p className="mt-1 truncate text-xs text-[var(--foreground-secondary)] sm:text-sm">
              {job.company}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsSaved((previous) => !previous)}
          aria-label={isSaved ? "Remove saved job" : "Save job"}
          aria-pressed={isSaved}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition ${isSaved
              ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]"
              : "border-[var(--border)] text-[var(--muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
            }`}
        >
          <Bookmark size={17} fill={isSaved ? "currentColor" : "none"} />
        </button>
      </div>

      {/* Job details */}
      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-3 text-xs text-[var(--muted)] sm:gap-x-5 sm:text-sm">
        <span className="flex items-center gap-2">
          <MapPin size={15} className="shrink-0" />
          {job.location}
        </span>

        <span className="flex items-center gap-2">
          <BriefcaseBusiness size={15} className="shrink-0" />
          {job.experience}
        </span>

        <span className="flex items-center gap-2">
          <Wallet size={15} className="shrink-0" />
          {job.salary}
        </span>

        <span className="flex items-center gap-2">
          <Clock3 size={15} className="shrink-0" />
          {job.postedAt}
        </span>
      </div>

      {/* Work mode and employment type */}
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-md bg-[var(--background-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--foreground-secondary)]">
          {job.workMode}
        </span>

        <span className="rounded-md bg-[var(--background-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--foreground-secondary)]">
          {job.employmentType}
        </span>
      </div>

      {/* Description */}
      <p className="mt-4 text-sm leading-6 text-[var(--muted)]">
        {job.description}
      </p>

      {/* Match analysis */}
      <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--background-secondary)] p-3 sm:p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-[var(--foreground)]">
            Profile match
          </span>

          <span className={`text-lg font-bold ${matchColor}`}>
            {job.matchScore}%
          </span>
        </div>

        <div
          className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--border)]"
          role="progressbar"
          aria-label="Profile match score"
          aria-valuenow={job.matchScore}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-[var(--primary)] transition-all"
            style={{ width: `${job.matchScore}%` }}
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Matched skills */}
          <div className="min-w-0">
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--success)]">
              <Check size={14} />
              Matched skills
            </p>

            <div className="flex flex-wrap gap-2">
              {job.matchedSkills.map((skill) => (
                <span
                  key={skill}
                  className="break-words rounded-md border border-[var(--success)]/20 bg-[var(--success)]/10 px-2 py-1 text-xs text-[var(--foreground-secondary)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Missing skills */}
          <div className="min-w-0">
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--warning)]">
              <Plus size={14} />
              Skills to develop
            </p>

            <div className="flex flex-wrap gap-2">
              {job.missingSkills.map((skill) => (
                <span
                  key={skill}
                  className="break-words rounded-md border border-[var(--warning)]/20 bg-[var(--warning)]/10 px-2 py-1 text-xs text-[var(--foreground-secondary)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs text-[var(--muted)]">
          {isSaved ? "Saved to your jobs" : "Recommended for your profile"}
        </span>

        <Link
          href={`/jobs/${job.id}`}
          className="w-full rounded-lg bg-[var(--primary)] px-4 py-2.5 text-center text-sm font-semibold text-white transition hover:opacity-90 sm:w-auto"
        >
          View job details
        </Link>
      </div>
    </article>
  );
}
