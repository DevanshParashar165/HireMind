
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  MapPin,
  BriefcaseBusiness,
  Wallet,
  Clock3,
} from "lucide-react";

import type { Job } from "../types/job";

type ExploreJobCardProps = {
  job: Job;
};

export default function ExploreJobCard({ job }: ExploreJobCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--primary)]/50">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-[var(--foreground)] transition hover:text-[var(--primary)]">
            <Link href={`/jobs/${job.id}`}>{job.title}</Link>
          </h3>

          <p className="mt-1 text-sm font-medium text-[var(--muted)]">
            {job.company}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsSaved((previous) => !previous)}
          aria-label={isSaved ? "Remove saved job" : "Save job"}
          aria-pressed={isSaved}
          className="shrink-0 rounded-lg border border-[var(--border)] p-2 text-[var(--muted)] transition hover:text-[var(--primary)]"
        >
          <Bookmark
            size={18}
            fill={isSaved ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Job information */}
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-xs text-[var(--muted)] sm:text-sm">
        <span className="inline-flex items-center gap-1.5">
          <MapPin size={15} />
          {job.location}
        </span>

        <span className="inline-flex items-center gap-1.5">
          <BriefcaseBusiness size={15} />
          {job.experience}
        </span>

        <span className="inline-flex items-center gap-1.5">
          <Wallet size={15} />
          {job.salary}
        </span>

        <span className="inline-flex items-center gap-1.5">
          <Clock3 size={15} />
          {job.postedAt}
        </span>
      </div>

      {/* Job attributes */}
      <div className="mt-4 flex flex-wrap gap-2">
        {[job.workMode, job.employmentType].map((item) => (
          <span
            key={item}
            className="rounded-full bg-[var(--primary-soft)] px-3 py-1 text-xs font-medium text-[var(--primary)]"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Skills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {job.requiredSkills.slice(0, 4).map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--foreground-secondary)]"
          >
            {skill}
          </span>
        ))}

        {job.requiredSkills.length > 4 && (
          <span className="px-1 py-1 text-xs text-[var(--muted)]">
            +{job.requiredSkills.length - 4} more
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <span className="text-xs text-[var(--muted)]">
          {job.matchScore}% profile match
        </span>

        <Link
          href={`/jobs/${job.id}`}
          className="rounded-lg bg-[var(--primary)] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90"
        >
          View details
        </Link>
      </div>
    </article>
  );
}
