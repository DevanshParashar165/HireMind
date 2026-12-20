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