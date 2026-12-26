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