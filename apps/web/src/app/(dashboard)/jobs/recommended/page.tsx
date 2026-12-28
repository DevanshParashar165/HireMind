
"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

import JobCard from "@/features/jobs/components/job-card";
import { mockJobs } from "@/features/jobs/data/mock-jobs";

type SortOption = "match-desc" | "match-asc" | "company-asc";

export default function RecommendedJobsPage() {
  const [search, setSearch] = useState("");
  const [workMode, setWorkMode] = useState("All");
  const [employmentType, setEmploymentType] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("match-desc");

  const filteredJobs = useMemo(() => {
    const query = search.toLowerCase().trim();

    const filtered = mockJobs.filter((job) => {
      const searchableText = [
        job.title,
        job.company,
        job.location,
        ...job.matchedSkills,
        ...job.missingSkills,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(query);
      const matchesWorkMode =
        workMode === "All" || job.workMode === workMode;
      const matchesEmployment =
        employmentType === "All" ||
        job.employmentType === employmentType;

      return matchesSearch && matchesWorkMode && matchesEmployment;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "match-desc":
          return b.matchScore - a.matchScore;

        case "match-asc":
          return a.matchScore - b.matchScore;

        case "company-asc":
          return a.company.localeCompare(b.company);

        default:
          return 0;
      }
    });
  }, [search, workMode, employmentType, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setWorkMode("All");
    setEmploymentType("All");
    setSortBy("match-desc");
  };

  const hasActiveFilters =
    search !== "" ||
    workMode !== "All" ||
    employmentType !== "All" ||
    sortBy !== "match-desc";

  return (
    <section className="space-y-6">
      {/* Page heading */}
      <div>
        <p className="text-sm font-medium text-[var(--primary)]">
          Your career opportunities
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
          Recommended Jobs
        </h1>

        <p className="mt-2 text-sm text-[var(--muted)]">
          Discover opportunities matched with your skills, experience and
          career goals.
        </p>
      </div>

      {/* Search and filters */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            size={18}
            className="text-[var(--primary)]"
          />
          <h2 className="text-sm font-semibold text-[var(--foreground)]">
            Find your next opportunity
          </h2>
        </div>

        {/* Search */}
        <div className="relative mt-4">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
          />

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jobs, companies, locations or skills..."
            className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] pl-10 pr-4 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--primary)]"
          />
        </div>

        {/* Filters */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label
              htmlFor="work-mode"
              className="mb-2 block text-xs font-medium text-[var(--muted)]"
            >
              Work mode
            </label>

            <select
              id="work-mode"
              value={workMode}
              onChange={(e) => setWorkMode(e.target.value)}
              className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
            >
              <option value="All">All work modes</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
              <option value="On-site">On-site</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="employment-type"
              className="mb-2 block text-xs font-medium text-[var(--muted)]"
            >
              Employment type
            </label>

            <select
              id="employment-type"
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value)}
              className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
            >
              <option value="All">All employment types</option>
              <option value="Full-time">Full-time</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="sort-by"
              className="mb-2 block text-xs font-medium text-[var(--muted)]"
            >
              Sort by
            </label>

            <select
              id="sort-by"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as SortOption)
              }
              className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
            >
              <option value="match-desc">Highest match</option>
              <option value="match-asc">Lowest match</option>
              <option value="company-asc">Company A–Z</option>
            </select>
          </div>
        </div>

        {/* Clear filters */}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--primary)] transition hover:opacity-80"
          >
            <X size={14} />
            Clear filters
          </button>
        )}
      </div>

      {/* Results */}
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-[var(--foreground)] sm:text-base">
          Matching opportunities
        </h2>

        <span className="text-xs text-[var(--muted)] sm:text-sm">
          {filteredJobs.length} jobs found
        </span>
      </div>

      {/* Job cards */}
      {filteredJobs.length > 0 ? (
        <div className="grid min-w-0 gap-5">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[var(--border)] px-5 py-12 text-center">
          <Search
            size={28}
            className="mx-auto text-[var(--muted)]"
          />

          <h3 className="mt-4 text-base font-semibold text-[var(--foreground)]">
            No matching jobs found
          </h3>

          <p className="mt-2 text-sm text-[var(--muted)]">
            Try changing your search or adjusting the filters.
          </p>

          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
          >
            Clear all filters
          </button>
        </div>
      )}
    </section>
  );
}
