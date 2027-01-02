
"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";

import { mockJobs } from "@/features/jobs/data/mock-jobs";
import ExploreJobCard from "@/features/jobs/components/explore-job-card";

type SortOption = "newest" | "salary-high" | "salary-low";

type RoleCategory =
    | "all"
    | "backend"
    | "frontend"
    | "fullstack"
    | "aiml"
    | "devops"
    | "data";

type SalaryRange = {
    min: number;
    max: number;
};

// ---------------------------------------------
// Helper functions
// ---------------------------------------------

function getPostingAgeInDays(postedAt: string): number {
    const value = postedAt.toLowerCase().trim();

    if (value === "today" || value === "just now") {
        return 0;
    }

    const match = value.match(/(\d+)\s+(hour|day|week|month)s?\s+ago/);

    if (!match) {
        return Number.MAX_SAFE_INTEGER;
    }

    const amount = Number(match[1]);
    const unit = match[2];

    const multiplier: Record<string, number> = {
        hour: 1 / 24,
        day: 1,
        week: 7,
        month: 30,
    };

    return amount * multiplier[unit];
}

function getSalaryRange(salary: string): SalaryRange | null {
    const values = salary.replace(/,/g, "").match(/\d+(?:\.\d+)?/g);

    if (!values || values.length === 0) {
        return null;
    }

    const min = Number(values[0]);
    const max = Number(values[1] ?? values[0]);

    return { min, max };
}

// ---------------------------------------------
// Role categories
// ---------------------------------------------

const roleCategories: {
    label: string;
    value: RoleCategory;
}[] = [
        { label: "All roles", value: "all" },
        { label: "Backend", value: "backend" },
        { label: "Frontend", value: "frontend" },
        { label: "Full Stack", value: "fullstack" },
        { label: "AI / ML", value: "aiml" },
        { label: "DevOps", value: "devops" },
        { label: "Data", value: "data" },
    ];

const categoryKeywords: Record<Exclude<RoleCategory, "all">, string[]> = {
    backend: [
        "backend",
        "node.js",
        "express",
        "nestjs",
        "java",
        "spring",
        "django",
        "flask",
        "microservices",
    ],

    frontend: [
        "frontend",
        "react",
        "next.js",
        "angular",
        "vue",
        "html",
        "css",
        "tailwind",
    ],

    fullstack: [
        "full stack",
        "fullstack",
        "mern",
        "mean",
    ],

    aiml: [
        "artificial intelligence",
        "machine learning",
        "deep learning",
        "llm",
        "nlp",
        "pytorch",
        "tensorflow",
        "langchain",
        "computer vision",
    ],

    devops: [
        "devops",
        "aws",
        "azure",
        "docker",
        "kubernetes",
        "terraform",
        "jenkins",
        "ci/cd",
        "cloud",
    ],

    data: [
        "data engineer",
        "data analyst",
        "data scientist",
        "data science",
        "data analysis",
        "pandas",
        "numpy",
        "spark",
        "tableau",
        "power bi",
        "etl",
        "data warehouse",
    ],
};

// ---------------------------------------------
// Explore Jobs Page
// ---------------------------------------------

export default function ExploreJobsPage() {
    const [location, setLocation] = useState("All");
    const [minSalary, setMinSalary] = useState("");
    const [maxSalary, setMaxSalary] = useState("");
    const [search, setSearch] = useState("");
    const [workMode, setWorkMode] = useState("All");
    const [employmentType, setEmploymentType] = useState("All");
    const [experience, setExperience] = useState("All");
    const [sortBy, setSortBy] = useState<SortOption>("newest");

    const [selectedCategory, setSelectedCategory] =
        useState<RoleCategory>("all");

    // Dynamically generate experience options from job data
    const experienceOptions = Array.from(
        new Set(mockJobs.map((job) => job.experience))
    );

    const locationOptions = Array.from(
        new Set(mockJobs.map((job) => job.location))
    ).sort();

    const invalidSalaryRange =
        minSalary !== "" &&
        maxSalary !== "" &&
        Number(minSalary) > Number(maxSalary);

    // ---------------------------------------------
    // Search, filter and sort jobs
    // ---------------------------------------------

    const filteredJobs = useMemo(() => {
        const query = search.toLowerCase().trim();

        const filtered = mockJobs.filter((job) => {
            const searchableText = [
                job.title,
                job.company,
                job.location,
                ...job.matchedSkills,
                ...job.missingSkills,
                ...job.requiredSkills,
                ...job.preferredSkills,
            ]
                .join(" ")
                .toLowerCase();

            // Search filter
            const matchesSearch = searchableText.includes(query);

            // Role category filter
            const matchesCategory =
                selectedCategory === "all" ||
                categoryKeywords[selectedCategory].some((keyword) =>
                    searchableText.includes(keyword)
                );

            // Work mode filter
            const matchesWorkMode =
                workMode === "All" || job.workMode === workMode;

            // Employment type filter
            const matchesEmployment =
                employmentType === "All" ||
                job.employmentType === employmentType;

            // Experience filter
            const matchesExperience =
                experience === "All" || job.experience === experience;

            // Location filter
            const matchesLocation =
                location === "All" || job.location === location;

            // Salary range filter
            const salaryRange = getSalaryRange(job.salary);

            const hasSalaryFilter =
                minSalary !== "" || maxSalary !== "";

            const matchesSalary =
                !invalidSalaryRange &&
                (
                    !hasSalaryFilter ||
                    (
                        salaryRange !== null &&
                        (minSalary === "" || salaryRange.max >= Number(minSalary)) &&
                        (maxSalary === "" || salaryRange.min <= Number(maxSalary))
                    )
                );

            return (
                matchesSearch &&
                matchesCategory &&
                matchesWorkMode &&
                matchesEmployment &&
                matchesExperience &&
                matchesLocation &&
                matchesSalary
            );
        });

        // Sorting
        return [...filtered].sort((a, b) => {
            switch (sortBy) {
                case "newest":
                    return (
                        getPostingAgeInDays(a.postedAt) -
                        getPostingAgeInDays(b.postedAt)
                    );

                case "salary-high": {
                    const salaryA = getSalaryRange(a.salary);
                    const salaryB = getSalaryRange(b.salary);

                    if (!salaryA) return salaryB ? 1 : 0;
                    if (!salaryB) return -1;

                    return salaryB.max - salaryA.max;
                }

                case "salary-low": {
                    const salaryA = getSalaryRange(a.salary);
                    const salaryB = getSalaryRange(b.salary);

                    if (!salaryA) return salaryB ? 1 : 0;
                    if (!salaryB) return -1;

                    return salaryA.min - salaryB.min;
                }

                default:
                    return 0;
            }
        });
    }, [
        search,
        selectedCategory,
        workMode,
        employmentType,
        experience,
        sortBy,
        location,
        minSalary,
        maxSalary
    ]);

    // ---------------------------------------------
    // Clear filters
    // ---------------------------------------------

    const clearFilters = () => {
        setSearch("");
        setSelectedCategory("all");
        setWorkMode("All");
        setEmploymentType("All");
        setExperience("All");
        setSortBy("newest");
        setLocation("All");
        setMinSalary("");
        setMaxSalary("");
    };

    const hasActiveFilters =
        search !== "" ||
        selectedCategory !== "all" ||
        workMode !== "All" ||
        employmentType !== "All" ||
        experience !== "All" ||
        sortBy !== "newest" ||
        location !== "All" ||
        minSalary !== "" ||
        maxSalary !== ""

    // ---------------------------------------------
    // UI
    // ---------------------------------------------

    return (
        <section className="space-y-6">

            {/* Page heading */}
            <div>
                <p className="text-sm font-medium text-[var(--primary)]">
                    Discover opportunities
                </p>

                <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
                    Explore Jobs
                </h1>

                <p className="mt-2 text-sm text-[var(--muted)]">
                    Explore opportunities across different roles, companies and
                    technologies.
                </p>
            </div>

            {/* Role categories */}
            <div className="space-y-3">
                <div>
                    <h2 className="text-sm font-semibold text-[var(--foreground)]">
                        Explore by role
                    </h2>

                    <p className="mt-1 text-xs text-[var(--muted)]">
                        Discover opportunities across different career paths.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    {roleCategories.map((category) => {
                        const isActive = selectedCategory === category.value;

                        return (
                            <button
                                key={category.value}
                                type="button"
                                onClick={() => setSelectedCategory(category.value)}
                                aria-pressed={isActive}
                                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${isActive
                                        ? "border-[var(--primary)] bg-[var(--primary)] text-white"
                                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--foreground-secondary)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                                    }`}
                            >
                                {category.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Search and filters */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                <div className="flex items-center gap-2">
                    <SlidersHorizontal
                        size={18}
                        className="text-[var(--primary)]"
                    />

                    <h2 className="text-sm font-semibold text-[var(--foreground)]">
                        Search and filter jobs
                    </h2>
                    {/* Location and salary filters */}
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">

                        {/* Location */}
                        <div>
                            <label
                                htmlFor="explore-location"
                                className="mb-2 block text-xs font-medium text-[var(--muted)]"
                            >
                                Location
                            </label>

                            <select
                                id="explore-location"
                                value={location}
                                onChange={(event) => setLocation(event.target.value)}
                                className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
                            >
                                <option value="All">All locations</option>

                                {locationOptions.map((option) => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Salary range */}
                        <div>
                            <label className="mb-2 block text-xs font-medium text-[var(--muted)]">
                                Salary range (LPA)
                            </label>

                            <div className="grid grid-cols-2 gap-3">
                                <input
                                    type="number"
                                    min="0"
                                    step="0.5"
                                    value={minSalary}
                                    onChange={(event) => setMinSalary(event.target.value)}
                                    placeholder="Min salary"
                                    aria-label="Minimum salary in LPA"
                                    className="h-10 min-w-0 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--primary)]"
                                />

                                <input
                                    type="number"
                                    min="0"
                                    step="0.5"
                                    value={maxSalary}
                                    onChange={(event) => setMaxSalary(event.target.value)}
                                    placeholder="Max salary"
                                    aria-label="Maximum salary in LPA"
                                    className="h-10 min-w-0 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--primary)]"
                                />
                            </div>
                        </div>
                    </div>

                    {invalidSalaryRange && (
                        <p className="mt-2 text-xs text-[var(--danger)]">
                            Minimum salary cannot be greater than maximum salary.
                        </p>
                    )}
                </div>

                {/* Search input */}
                <div className="relative mt-4">
                    <Search
                        size={18}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                    />

                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search by job title, company, location or skills..."
                        aria-label="Search jobs"
                        className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] pl-10 pr-4 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--primary)]"
                    />
                </div>

                {/* Filter controls */}
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Work mode */}
                    <div>
                        <label
                            htmlFor="explore-work-mode"
                            className="mb-2 block text-xs font-medium text-[var(--muted)]"
                        >
                            Work mode
                        </label>

                        <select
                            id="explore-work-mode"
                            value={workMode}
                            onChange={(event) => setWorkMode(event.target.value)}
                            className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
                        >
                            <option value="All">All work modes</option>
                            <option value="Remote">Remote</option>
                            <option value="Hybrid">Hybrid</option>
                            <option value="On-site">On-site</option>
                        </select>
                    </div>

                    {/* Employment type */}
                    <div>
                        <label
                            htmlFor="explore-employment"
                            className="mb-2 block text-xs font-medium text-[var(--muted)]"
                        >
                            Employment type
                        </label>

                        <select
                            id="explore-employment"
                            value={employmentType}
                            onChange={(event) => setEmploymentType(event.target.value)}
                            className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
                        >
                            <option value="All">All employment types</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Internship">Internship</option>
                        </select>
                    </div>

                    {/* Experience */}
                    <div>
                        <label
                            htmlFor="explore-experience"
                            className="mb-2 block text-xs font-medium text-[var(--muted)]"
                        >
                            Experience
                        </label>

                        <select
                            id="explore-experience"
                            value={experience}
                            onChange={(event) => setExperience(event.target.value)}
                            className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
                        >
                            <option value="All">All experience levels</option>

                            {experienceOptions.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Sorting */}
                    <div>
                        <label
                            htmlFor="explore-sort"
                            className="mb-2 block text-xs font-medium text-[var(--muted)]"
                        >
                            Sort by
                        </label>

                        <select
                            id="explore-sort"
                            value={sortBy}
                            onChange={(event) =>
                                setSortBy(event.target.value as SortOption)
                            }
                            className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
                        >
                            <option value="newest">Newest first</option>
                            <option value="salary-high">Salary: High to Low</option>
                            <option value="salary-low">Salary: Low to High</option>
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
                        Clear all filters
                    </button>
                )}
            </div>

            {/* Results heading */}
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold text-[var(--foreground)] sm:text-base">
                    Available opportunities
                </h2>

                <span className="text-xs text-[var(--muted)] sm:text-sm">
                    {filteredJobs.length} jobs found
                </span>
            </div>

            {/* Job results */}
            {filteredJobs.length > 0 ? (
                <div className="grid min-w-0 gap-4">
                    {filteredJobs.map((job) => (
                        <ExploreJobCard key={job.id} job={job} />
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-[var(--border)] px-5 py-12 text-center">
                    <Search
                        size={28}
                        className="mx-auto text-[var(--muted)]"
                    />

                    <h3 className="mt-4 text-base font-semibold text-[var(--foreground)]">
                        No jobs found
                    </h3>

                    <p className="mt-2 text-sm text-[var(--muted)]">
                        Try changing your search or adjusting your filters.
                    </p>

                    <button
                        type="button"
                        onClick={clearFilters}
                        className="mt-4 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
                    >
                        Clear filters
                    </button>
                </div>
            )}
        </section>
    );
}
