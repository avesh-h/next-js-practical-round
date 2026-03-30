# AGENTS.md

Agentic coding guidelines for the Korvage Practica project.

## Project Overview

- **Framework**: Next.js 16.2.1 with App Router
- **UI Library**: React 19.2.4
- **Styling**: Tailwind CSS v4
- **Path Alias**: `@/*` maps to `./src/*`
- **React Compiler**: Enabled (babel-plugin-react-compiler)

## Build Commands

```bash
# Development server (http://localhost:3000)
npm run dev

# Production build
npm run build

# Start production server
npm run start
```

**Note**: There is currently no linting, type checking, or testing framework configured. Consider adding ESLint, Prettier, and a testing framework (Vitest/Jest) for production use.

## Code Style Guidelines

### File Extensions
- Use `.jsx` for React components
- Use `.js` for utility functions, hooks, and non-component files
- Use `.mjs` for configuration files (next.config.mjs, postcss.config.mjs)
- Use `.css` for stylesheets

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase, descriptive | `Card.jsx`, `PostDescription.jsx` |
| Hooks | camelCase, prefix with `use` | `use-query.js` |
| Utils | camelCase, noun | `index.js`, `constants.js` |
| Pages | lowercase or kebab-case | `page.jsx`, `posts/page.jsx` |
| CSS Classes | kebab-case with Tailwind | `text-gray-700`, `flex-col` |

### Component Structure

```jsx
"use client";

import React from "react";
import { useRouter } from "next/navigation";

const ComponentName = ({ prop1, prop2 }) => {
  // Hooks first
  const router = useRouter();
  
  // Handler functions
  const handleClick = () => {
    router.push(`/path`);
  };
  
  // Early returns for loading/error states
  if (loading) return <LoadingComponent />;
  if (error) return <ErrorComponent error={error} />;
  
  // Main render
  return (
    <div className="...">
      {/* JSX content */}
    </div>
  );
};

export default ComponentName;
```

### Import Conventions

1. **React imports**: `"react"` for hooks, `"next/navigation"` or `"next/link"` for routing
2. **Path aliases**: Use `@/` for src-relative imports
3. **Relative imports**: Use `../` for sibling directories
4. **Group order**:
   1. React/Next.js imports
   2. Third-party libraries
   3. Internal components
   4. Internal hooks/utils

```jsx
// Correct import patterns
import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Card from "@/components/Card";
import { PAGE_LIMIT } from "@/utils/index";
import useQuery from "@/hooks/use-query";
```

### Client/Server Components

- Add `"use client"` directive at the top of interactive components (useState, useEffect, event handlers)
- Server components are the default in App Router
- Use async/await for data fetching in server components

```jsx
// Client component
"use client";
import { useState } from "react";
```

```jsx
// Server component with async params (Next.js 15+)
const Page = async ({ params }) => {
  const { id } = await params;
  // Data fetching...
};
```

### Error Handling

- Return `{ data, loading, error }` pattern from custom hooks
- Handle errors in components with early returns
- Show user-friendly error messages with recovery actions

```jsx
// Custom hook error pattern
const useQuery = ({ url }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch logic
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [url]);

  return { data, loading, error };
};
```

### Styling Guidelines

- Use Tailwind CSS utility classes exclusively
- Prefer semantic class names: `min-h-screen`, `flex-col`, `text-gray-700`
- Use responsive prefixes: `md:grid-cols-2`, `lg:grid-cols-3`
- Apply hover/transition states: `hover:bg-blue-700`, `transition duration-300`

### React Compiler Notes

The project uses `reactCompiler: true` in next.config.mjs. This enables automatic memoization and eliminates the need for manual `useMemo`/`useCallback` in most cases. Write idiomatic React code and let the compiler optimize.

### File Organization

```
src/
├── app/                    # Next.js App Router pages (Server Components)
│   ├── layout.js          # Root layout
│   ├── page.js            # Home page
│   └── posts/
│       ├── page.jsx       # Posts list (Server Component with data fetching)
│       └── [postId]/
│           └── page.jsx   # Dynamic post detail (Server Component)
├── components/            # Reusable UI components (Client Components)
│   ├── Card.jsx
│   ├── Loader.jsx
│   └── feature-name/
│       └── Component.jsx
├── context/               # React Context for global state
│   └── AppContext.jsx
├── hooks/                 # Custom React hooks
│   ├── use-async.js       # Enhanced async hook
│   └── use-query.js
├── lib/                   # API functions and utilities
│   └── api.js
└── utils/                 # Utility functions and constants
    └── index.js
```

### Data Fetching Patterns

**Server Components (Recommended for initial data)**:
```jsx
// app/posts/page.jsx - Server Component
import { getPosts } from "@/lib/api";

async function PostsPage() {
  const posts = await getPosts({ revalidate: 60 }); // ISR
  return <PostList initialPosts={posts} />;
}
```

**Client Components (For mutations/interactive updates)**:
```jsx
// Using enhanced use-async hook
const { data, loading, error, execute } = useAsync(fetchFn, { immediate: false });
```

### Caching Strategies

| Strategy | Use Case | Implementation |
|----------|----------|-----------------|
| `force-cache` | Static data, rarely changes | Default for fetch |
| `revalidate: N` | ISR, data updates periodically | `{ next: { revalidate: 60 } }` |
| `no-store` | Real-time data, user-specific | `{ cache: "no-store" }` |

### State Management Approach

1. **Server State**: Use Server Components with props
2. **Cross-component State**: React Context (`@/context/AppContext`)
3. **Local UI State**: `useState` in Client Components
4. **Form State**: Consider React Hook Form for complex forms

### Props and State

- Destructure props in function signature
- Use meaningful variable names (avoid single letters except for loop indices)
- Initialize state with appropriate defaults

```jsx
// Good
const Card = ({ data, onClick }) => { ... }

// Avoid
const Card = (props) => { const { data } = props; ... }
```

### Navigation

- Use `next/link` for internal links (avoids full page reload)
- Use `next/navigation` hooks (`useRouter`, `usePathname`) for programmatic navigation
- Handle `router.back()` for "go back" functionality

### Performance Considerations

- Components with state/effects require `"use client"` directive
- Server components fetch data with async/await
- Client components use custom hooks with loading/error states
- Avoid unnecessary re-renders by keeping client components focused

### Common Patterns

**Loading State**:
```jsx
if (loading) return <Loader />;
```

**Error State with Recovery**:
```jsx
if (error) {
  return (
    <div>
      <p>{error?.message}</p>
      <Link href="/">Go to home</Link>
    </div>
  );
}
```

**Conditional Rendering**:
```jsx
{data?.length > 0 ? (
  items.map(item => <Card key={item.id} data={item} />)
) : null}
```

**Null-Safe Data Access**:
```jsx
{data?.title}  // Safe navigation
posts?.length  // Returns undefined if posts is null
```

## Working with this Repository

1. Run `npm install` after pulling changes
2. Use `npm run dev` for local development
3. Pages auto-update on file save
4. Check `http://localhost:3000` for changes
5. The `.next/` directory is auto-generated; do not edit it directly

## Environment Variables

- Use `.env.local` for local environment variables
- Never commit `.env` files with secrets
- Access env vars via `process.env.VARIABLE_NAME`
