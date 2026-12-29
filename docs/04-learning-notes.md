# Learning Notes


# Learning Notes — Frontend

## 1. Next.js
- Next.js is a React framework used to build full-stack web applications.
- It provides file-based routing, rendering strategies and server-side capabilities.
- HireMind uses Next.js for its frontend.

## 2. App Router
- Next.js routing system based on the app directory.
- `page.tsx` defines a route's UI.
- `layout.tsx` defines shared UI across routes.
- Nested folders represent nested URL segments.

## 3. Server Components
- Components are Server Components by default in the App Router.
- They can render on the server and access server-side resources.
- They cannot directly use browser event handlers or React client-side hooks.

## 4. Client Components
- Use the `'use client'` directive when client-side interactivity is needed.
- Support state, effects and event handlers.
- Should be used only where necessary.

## 5. Tailwind CSS
- Utility-first CSS framework.
- Styles are applied using utility classes directly in JSX.
- Useful for responsive and consistent UI development.

## 6. Next.js Development Server

- `pnpm dev` executes the configured development script.
- `pnpm --filter web dev` runs the development script of the workspace package named `web`.
- Next.js development mode provides local application preview and fast refresh.
- Turbopack is the bundler used by our Next.js development server.

## 7. Package Filtering in pnpm

- `--filter` targets a specific workspace package.
- It allows commands to execute in individual applications without changing directories.
- Example: `pnpm --filter web dev`.


# Peer Dependencies
- A peer dependency specifies which versions of another package a library is compatible with.
- A peer dependency warning does not always mean installation failed.
- Version compatibility matters when integrating frameworks and plugins.
- We use ESLint 9 to avoid the reported compatibility conflict.

### Next.js App Router — Initial Concepts

**1. Route convention**
- `app/page.tsx` defines the UI for a route.
- `app/layout.tsx` defines the shared layout.
- `app/globals.css` contains global styles.
- Folder-based routing is used by the App Router.

**2. Server Components**
- Components are Server Components by default in the App Router.
- They are suitable for server-side rendering and data fetching.
- Add `"use client"` when client-side interactivity is required.

**3. Root Layout**
- Wraps the application's routes.
- Contains the root `<html>` and `<body>` elements.
- The `children` prop renders nested pages and layouts.

**4. Metadata API**
- Next.js supports static metadata through an exported `metadata` object.
- Metadata controls page titles, descriptions and SEO information.
- Nested routes can define their own metadata.

**5. Tailwind CSS**
- Utility-first CSS framework.
- Styles are applied directly through class names.
- Tailwind CSS v4 uses `@import "tailwindcss"` in the global stylesheet.


- Lucide React: Icon library for React applications. Icons are imported as components and styled using props and CSS classes.
- Next.js Route Groups: Parenthesized folders such as (dashboard) organize routes and layouts without affecting URL paths.
- Shared Layout: Common UI such as navigation and sidebars belongs in a shared layout rather than being repeated on every page.

- **Design Tokens:** Centralized styling variables defined in `:root` inside `src/app/globals.css` (e.g., `--surface`, `--primary`, `--border`) and mapped into Tailwind v4 via `@theme inline` so utilities like `bg-background` and `font-sans` stay consistent across the app.
- **Route Groups:** Parenthesized folders such as `(dashboard)` in `src/app/(dashboard)/...` that group pages and apply shared shells without adding `dashboard` to the public URL path (e.g., `/jobs/recommended`).
- **Layouts:** Persistent wrapper UI (`layout.tsx`) that stays mounted across route changes—the root layout loads Geist fonts and global CSS, while `(dashboard)/layout.tsx` wraps pages in `DashboardShell`.
- **Server Components:** The default Next.js App Router rendering model used for `RootLayout`, `DashboardLayout`, `Sidebar`, `Topbar`, and `RecommendedJobsPage`, keeping client bundles lean until a component needs `"use client"` interactivity.
- **Component Composition:** Assembling focused, reusable UI pieces—`DashboardShell` composes `Sidebar` and `Topbar` around `{children}` so pages and future job cards plug in without rewriting the shell.

**Data Modeling:** Define TypeScript types for domain entities such as Job. Keeping data models separate from UI components improves reusability, type safety and future API integration.

## Client-Side Filtering, Sorting, and Memoization with `useMemo`

HireMind uses client-side filtering and sorting to help users efficiently explore job listings without making additional API requests for every interaction. React's `useMemo` hook is used to optimize expensive calculations and avoid unnecessary recalculations.

### 1. Client-Side Filtering

Client-side filtering is the process of displaying only the records that satisfy specific conditions using data already available in the browser.

In HireMind, users can filter job listings based on attributes such as:

- Job title
- Company name
- Employment type
- Work mode (Remote, Hybrid, On-site)
- Job location
- Required skills

**How it works:**

1. Job listings are fetched from the backend and stored in React state.
2. Users select filters or enter search keywords.
3. The application iterates through the available job listings.
4. Each job is checked against the selected filtering conditions.
5. Only matching jobs are displayed in the UI.

**Example:**

```tsx
const filteredJobs = jobs.filter((job) => {
  const matchesSearch =
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase());

  const matchesLocation =
    location === "All" || job.location === location;

  return matchesSearch && matchesLocation;
});
```

**Advantages:**
- Faster interactions for relatively small datasets.
- No additional API request for every filter change.
- Reduced backend workload.
- Better user experience through immediate updates.

**Limitation:** Client-side filtering requires the relevant dataset to be available in the browser. For very large datasets, server-side filtering and pagination are generally more efficient.

### 2. Client-Side Sorting

Sorting arranges job listings according to a particular attribute or ordering rule.

In HireMind, sorting can be used to organize jobs based on:

- Recently posted jobs.
- Salary (highest to lowest or lowest to highest).
- Job title (alphabetical order).
- Relevance or matching score.

**Example:**

```tsx
const sortedJobs = [...filteredJobs].sort((a, b) => {
  return new Date(b.postedAt).getTime() -
         new Date(a.postedAt).getTime();
});
```

Here:

- `filter()` creates a new array containing matching jobs.
- `[...filteredJobs]` creates a shallow copy before sorting.
- `sort()` arranges the copied array.
- The comparison function determines the sorting order.

**Why create a copy before sorting?**

JavaScript's `sort()` method mutates the original array. Directly sorting React state can cause unintended side effects. Creating a copy ensures that the original state remains unchanged.

### 3. Memoization with React's `useMemo`

Memoization is an optimization technique in which the result of a calculation is cached and reused until its dependencies change.

React provides the `useMemo` hook to memoize the results of expensive calculations.

**Syntax:**

```tsx
const cachedValue = useMemo(() => {
  return calculateSomething();
}, [dependency1, dependency2]);
```

**How `useMemo` works:**

1. React executes the calculation function during rendering.
2. It stores the calculated result.
3. On subsequent renders, React checks whether the dependencies have changed.
4. If dependencies remain unchanged, React returns the previously cached result.
5. If any dependency changes, React executes the calculation again and updates the cached result.

### 4. Combining Filtering, Sorting, and `useMemo`

HireMind can combine filtering and sorting into a single memoized computation.

```tsx
const visibleJobs = useMemo(() => {
  const filtered = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesLocation =
      location === "All" || job.location === location;

    return matchesSearch && matchesLocation;
  });

  return filtered.sort((a, b) => {
    if (sortBy === "newest") {
      return (
        new Date(b.postedAt).getTime() -
        new Date(a.postedAt).getTime()
      );
    }

    if (sortBy === "oldest") {
      return (
        new Date(a.postedAt).getTime() -
        new Date(b.postedAt).getTime()
      );
    }

    return 0;
  });
}, [jobs, search, location, sortBy]);
```

**Why use `useMemo` here?**

- Filtering and sorting can involve multiple iterations over the job dataset.
- These calculations do not need to run when unrelated component state changes.
- The result is recalculated only when `jobs`, `search`, `location`, or `sortBy` changes.
- This can reduce unnecessary computation during component re-renders.

### 5. `useMemo` vs `useCallback` vs `React.memo`

| Feature | Purpose |
|---|---|
| `useMemo` | Memoizes a calculated value. |
| `useCallback` | Memoizes a function reference. |
| `React.memo` | Prevents unnecessary re-rendering of a component when its props have not changed (using shallow comparison by default). |

Example:

```tsx
const totalJobs = useMemo(() => jobs.length, [jobs]);

const handleSearch = useCallback((value: string) => {
  setSearch(value);
}, []);

const JobCard = React.memo(function JobCard({ job }) {
  return <div>{job.title}</div>;
});
```

### 6. Important Considerations

- `useMemo` is a performance optimization, not a requirement for correctness.
- Avoid using it for simple calculations that are inexpensive.
- Dependencies must include every reactive value used inside the calculation.
- Avoid mutating state or existing arrays inside memoized calculations.
- Memoization has its own memory and comparison overhead.
- React may discard memoized values in certain situations, so application correctness must never depend on the cache.

### Summary

In HireMind:

- **Filtering** helps users find jobs matching their requirements.
- **Sorting** organizes matching jobs according to selected criteria.
- **Memoization with `useMemo`** avoids repeating filtering and sorting calculations when their dependencies have not changed.

Together, these techniques improve the responsiveness and efficiency of the job discovery interface while keeping the frontend implementation maintainable.

## TypeScript Object Types and Structured Job Data

### 1. Extending TypeScript Object Types

TypeScript allows existing object types to be extended using the `extends` keyword. This helps create reusable and maintainable data models without duplicating common properties.

For example, HireMind can define a base job type and extend it when additional information is required.

```ts
type BaseJob = {
  id: string;
  title: string;
  company: string;
  location: string;
};

type Job = BaseJob & {
  salary?: string;
  requiredSkills: string[];
  preferredSkills: string[];
  postedAt: string;
};
```

Alternatively, interfaces support inheritance using `extends`:

```ts
interface BaseJob {
  id: string;
  title: string;
  company: string;
}

interface Job extends BaseJob {
  requiredSkills: string[];
  preferredSkills: string[];
}
```

**Benefits:**
- Promotes code reusability.
- Avoids unnecessary type duplication.
- Improves maintainability.
- Provides consistent data structures across components and services.

### 2. Required Skills vs Preferred Skills

HireMind distinguishes between required and preferred skills when representing job requirements.

- **Required Skills:** Essential technical skills or qualifications that a candidate is expected to possess for a particular position.
- **Preferred Skills:** Additional skills that provide an advantage but are not mandatory.

Example:

```ts
const job = {
  title: "Backend Developer",
  requiredSkills: ["Node.js", "TypeScript", "PostgreSQL"],
  preferredSkills: ["Docker", "AWS", "Redis"],
};
```

This distinction helps HireMind develop more meaningful job-matching and recommendation logic.

For example:
- Required skills can contribute more heavily to a candidate's compatibility score.
- Preferred skills can provide additional matching points.
- Missing preferred skills should not automatically disqualify a candidate.

### 3. Why Structured Job Data Is Better Than Hardcoded UI Content

Hardcoding job information directly inside UI components creates maintenance and scalability problems.

Instead, HireMind uses structured job data represented through TypeScript types and reusable data objects.

**Hardcoded UI approach:**

```tsx
<div>
  <h2>Backend Developer</h2>
  <p>TechNova</p>
  <p>Location: Remote</p>
</div>
```

**Structured data approach:**

```ts
const job: Job = {
  id: "job-001",
  title: "Backend Developer",
  company: "TechNova",
  location: "Remote",
  requiredSkills: ["Node.js", "TypeScript"],
  preferredSkills: ["AWS", "Docker"],
  postedAt: "2026-12-28",
};
```

The UI can then dynamically render job information:

```tsx
<div>
  <h2>{job.title}</h2>
  <p>{job.company}</p>
  <p>Location: {job.location}</p>
</div>
```

**Advantages of structured job data:**

- **Separation of Concerns:** Data management remains separate from UI presentation.
- **Reusability:** The same job data can be used across multiple components.
- **Dynamic Rendering:** Job cards can be generated using `.map()`.
- **Filtering and Sorting:** Structured properties make searching and organizing jobs easier.
- **Type Safety:** TypeScript helps identify missing or incorrectly typed properties.
- **Scalability:** Mock data can eventually be replaced with API responses without redesigning the UI components.

### Summary

HireMind uses structured TypeScript models to maintain consistency across job-related features. Extending object types improves reusability, separating required and preferred skills supports intelligent job matching, and structured data makes the frontend dynamic, maintainable, and ready for backend integration.


## Job Filtering and Sorting

### 1. Experience-Based Filtering
Implemented an experience filter that allows users to find jobs based on the required years of experience. Users can select a specific experience level, and the job listings are dynamically filtered to display only positions matching their selection.

### 2. Unique Filter Options Using `Set`
Used JavaScript's built-in `Set` object to generate unique filter options from the available job data. This prevents duplicate values from appearing in filter dropdowns and ensures a clean, user-friendly filtering experience.

**Example:**
```javascript
const uniqueExperiences = [
  ...new Set(jobs.map(job => job.experience))
];
```

### 3. Sorting Based on Posting Age
Implemented sorting functionality based on the job posting date. Jobs are arranged according to how recently they were posted, with the newest listings displayed first and older listings appearing afterward.

This helps users quickly discover the latest job opportunities.

**Example:**
```javascript
const sortedJobs = [...jobs].sort(
  (a, b) => new Date(b.postedDate) - new Date(a.postedDate)
);
```

**Note:** The sorting creates a copy of the original job array to avoid modifying the existing data.


**Feature-specific presentation**: Multiple pages can consume the same domain entity (Job) while using different presentation components. Recommended Jobs emphasizes personalized match analysis; Explore Jobs emphasizes job discovery. This separates data models from UI concerns and avoids forcing one component to serve unrelated user intents.

# Learning Notes: Keyword-Based Classification and Combined Filtering

## 1. Keyword-Based Classification

Keyword-based classification is a technique used to categorize job listings by checking whether their text contains specific keywords.

For example, a job can be classified as a frontend, backend, or full-stack position based on keywords found in its title, description, or required skills.

**Example:**

```javascript
const frontendKeywords = ["React", "HTML", "CSS", "JavaScript"];

const isFrontend = frontendKeywords.some(keyword =>
  job.title.toLowerCase().includes(keyword.toLowerCase()) ||
  job.description.toLowerCase().includes(keyword.toLowerCase())
);
```

This approach helps identify relevant job categories without requiring every job listing to have a predefined category.

## 2. JavaScript `some()` Method

The `some()` method checks whether at least one element in an array satisfies a given condition.

It returns:
- `true` if at least one element matches the condition.
- `false` if none of the elements match.

**Example:**

```javascript
const skills = ["React", "Node.js", "MongoDB"];

const hasReact = skills.some(skill =>
  skill === "React"
);

console.log(hasReact); // true
```

In job filtering, `some()` is particularly useful when checking whether a job matches at least one selected keyword or skill.

It avoids writing multiple conditions manually and makes filtering logic more readable.

## 3. Combined Filtering

Combined filtering means applying multiple filter conditions together to narrow down job listings.

For example, users may want to filter jobs based on:
- Job title or keyword.
- Required experience.
- Location.
- Employment type.
- Salary range.
- Job category.

JavaScript's `filter()` method can combine these conditions using logical operators.

**Example:**

```javascript
const filteredJobs = jobs.filter(job => {
  const matchesKeyword =
    job.title.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesExperience =
    selectedExperience === "All" ||
    job.experience === selectedExperience;

  const matchesCategory =
    selectedCategory === "All" ||
    selectedKeywords.some(keyword =>
      job.title.toLowerCase().includes(keyword.toLowerCase())
    );

  return (
    matchesKeyword &&
    matchesExperience &&
    matchesCategory
  );
});
```

Here:
- `&&` ensures that all filter conditions must be satisfied.
- `some()` checks whether at least one selected keyword matches.
- `filter()` returns only the jobs that satisfy the combined conditions.

## 4. Key Learnings

- Keyword-based classification helps categorize jobs dynamically.
- `some()` is useful when checking whether at least one condition matches.
- `filter()` allows multiple conditions to be combined into a single filtering operation.
- Logical operators such as `&&` and `||` help control filtering behavior.
- Combining these concepts makes job searching more flexible and user-friendly.

## Conclusion

Keyword-based classification, the `some()` method, and combined filtering work together to create a flexible job discovery system. These concepts help users find relevant opportunities based on multiple criteria while keeping the filtering logic clean, reusable, and maintainable.

# Learning Notes: Dynamic Filter Options, Controlled Inputs, and Salary-Range Intersection

## 1. Dynamic Filter Options

Dynamic filter options are generated automatically from the available job data instead of being manually hardcoded.

For example, job listings may contain different locations, experience levels, employment types, and companies. We can extract unique values from the dataset and use them to populate filter dropdowns.

**Example:**

```javascript
const locations = [
  ...new Set(jobs.map(job => job.location))
];

const experiences = [
  ...new Set(jobs.map(job => job.experience))
];
```

**Benefits:**
- Automatically updates filter options when job data changes.
- Prevents duplicate options using `Set`.
- Reduces hardcoded values.
- Makes the filtering system easier to maintain.

## 2. Controlled Inputs in React

Controlled inputs are form elements whose values are managed by React state.

Instead of allowing an input to manage its own value, React controls it through the `value` and `onChange` properties.

**Example:**

```jsx
const [location, setLocation] = useState("All");

<select
  value={location}
  onChange={(e) => setLocation(e.target.value)}
>
  <option value="All">All Locations</option>
  {locations.map((item) => (
    <option key={item} value={item}>
      {item}
    </option>
  ))}
</select>
```

Whenever the user selects a different location, the state updates and React re-renders the component.

**Benefits:**
- Keeps input values synchronized with React state.
- Makes filtering predictable.
- Allows multiple filters to work together.
- Provides better control over form behavior.

## 3. Salary-Range Intersection

Salary-range intersection is used to determine whether a job's salary range overlaps with the salary range selected by the user.

A job may have a minimum and maximum salary, while the user selects their preferred minimum and maximum salary.

To check whether the two ranges overlap, we compare their boundaries.

**Formula:**

```javascript
const hasSalaryOverlap =
  jobMinSalary <= selectedMaxSalary &&
  jobMaxSalary >= selectedMinSalary;
```

This condition checks whether the job's salary range intersects with the user's selected salary range.

**Example:**

Suppose:

- Job salary range: ₹4 LPA – ₹8 LPA
- Selected salary range: ₹6 LPA – ₹10 LPA

The ranges overlap between ₹6 LPA and ₹8 LPA, so the job matches the selected salary filter.

**JavaScript Example:**

```javascript
const matchesSalary = (job, min, max) => {
  return (
    job.minSalary <= max &&
    job.maxSalary >= min
  );
};
```

**Benefits:**
- Finds jobs with partially overlapping salary ranges.
- Avoids excluding relevant opportunities.
- Provides more flexible salary filtering.
- Helps users discover jobs within their preferred compensation range.

## 4. Key Learnings

- Dynamic filter options eliminate manually maintained dropdown values.
- JavaScript `Set` helps generate unique filter options.
- Controlled inputs keep form values synchronized with React state.
- React's `useState` manages user-selected filter values.
- Salary-range intersection identifies jobs whose salary ranges overlap with user preferences.
- Combining these concepts creates a flexible and maintainable job filtering system.

## Conclusion

Dynamic filter options, controlled inputs, and salary-range intersection improve the overall job-search experience. Together, they make filtering more interactive, accurate, and adaptable to changing job data and user preferences.