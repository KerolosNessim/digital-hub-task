# Project Dashboard

A modern, responsive project management dashboard built with Next.js, TypeScript, and Tailwind CSS. This application allows teams to track project progress, manage budgets, and update statuses with a role-based permission system.

## Features

- **Project Overview**: View a comprehensive list of projects with details like start/end dates, progress, and budget.
- **Dynamic Filtering & Sorting**: Filter projects by status and sort by name, date, progress, or budget.
- **Role-Based Access Control (RBAC)**: Granular permissions for different user roles.
- **Interactive Editing**:
  - Update project status directly from the table.
  - Update project budget directly from the table.
- **Responsive Design**: Optimized for various screen sizes.
- **Server-Side Rendering (SSR)**: Initial data fetched on the server for faster page loads.
- **React Query Integration**: Advanced caching and data synchronization.
- **Optimistic UI Updates**: Instant feedback when editing project data.
- **Loading States**: Skeleton screens during data fetching.

## User Roles & Permissions

The application defines three main user roles, each with specific capabilities:

### 1. Admin

- **Full Access**: Has complete control over the system.
- **Capabilities**:
  - View all projects.
  - **Edit Project Status**: Allowed.
  - **Edit Project Budget**: Allowed.
  - Manage tasks (Add, Edit, Delete).

### 2. Project Manager

- **Management Access**: Can oversee project progress but has financial restrictions.
- **Capabilities**:
  - View all projects.
  - **Edit Project Status**: Allowed.
  - **Edit Project Budget**: ❌ **Restricted** (View only).
  - Manage tasks (Edit, Delete, Bulk Update).

### 3. Developer

- **Contributor Access**: Focused on task execution.
- **Capabilities**:
  - View all projects.
  - **Edit Project Status**: ❌ **Restricted** (View only).
  - **Edit Project Budget**: ❌ **Restricted** (View only).
  - Edit tasks (limited).

## Application Flow

1.  **Authentication**: Users log in with their credentials. The system assigns a role based on the account.
2.  **Dashboard View**: Upon login, users see the projects table.
    - **Visual Cues**: Editable fields (like Status dropdowns or Budget inputs) are rendered only if the user has the required permission. Otherwise, static text/badges are shown.
3.  **Data Updates**:
    - When a user changes a value (e.g., selects a new status), the UI updates immediately (optimistic update).
    - A request is sent to the API (`PATCH /api/projects/:id`).
    - The API verifies the user's role again on the server-side before committing the change.
    - If unauthorized, the change is reverted, and an error is logged.

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Mock Credentials

Use the following credentials to test different roles:

| Role                | Email            | Password |
| :------------------ | :--------------- | :------- |
| **Admin**           | `admin@test.com` | `123456` |
| **Project Manager** | `pm@test.com`    | `123456` |
| **Developer**       | `dev@test.com`   | `123456` |

## Technical Architecture

### Data Fetching Strategy

The application implements a hybrid data fetching approach that combines the benefits of Server-Side Rendering (SSR) with client-side interactivity:

#### Server-Side Data Fetching

1. **Initial Load**: When you navigate to `/dashboard`, the server fetches all project data using the `getProjects` service function.
2. **Suspense Boundary**: While data is being fetched, a `DashboardSkeleton` component is displayed to provide visual feedback.
3. **Data Hydration**: Once fetched, the data is passed as `initialData` to the client component, populating React Query's cache without an additional network request.

#### Client-Side Optimization

1. **Single Query**: The dashboard fetches all projects once (up to 1000 items) and caches them using React Query.
2. **Client-Side Filtering**: Pagination, filtering by status, and sorting are performed on the client-side for instant responsiveness.
3. **Stale Time**: Data is considered fresh for 1 hour (`staleTime: 60 * 60 * 1000`), reducing unnecessary refetches.

#### Optimistic Updates

When users edit project data (status or budget):

1. **Immediate UI Update**: The UI updates instantly using React Query's `onMutate` callback.
2. **API Request**: A PATCH request is sent to the server in the background.
3. **Rollback on Error**: If the request fails, the UI automatically reverts to the previous state.
4. **Cache Invalidation**: After success or failure, React Query invalidates the cache to ensure data consistency.

**Benefits:**

- ✅ Fast initial page load (SSR)
- ✅ Instant interactions (client-side filtering/sorting)
- ✅ Smooth editing experience (optimistic updates)
- ✅ Reduced server load (caching)
- ✅ Consistent data (automatic revalidation)

### File Structure

```
app/
├── dashboard/
│   ├── page.tsx              # Server Component (Suspense boundary)
│   ├── DashboardFetcher.tsx  # Server Component (data fetching)
│   └── DashboardClient.tsx   # Client Component (UI + interactions)
lib/
├── services/
│   └── projects.ts           # Shared service for data fetching
├── hooks/
│   ├── useProjects.ts        # React Query hook for fetching
│   └── useUpdateProject.ts   # React Query mutation for updates
components/
└── layout/
    ├── dashboard-skeleton.tsx        # Loading state
    ├── projects-table.tsx            # Table component
    └── projects-table-skeleton.tsx   # Table loading state
```

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit (for Auth state)
- **Data Fetching**: [TanStack Query (React Query)](https://tanstack.com/query) v5
- **UI Components**: Shadcn UI (Radix Primitives)
- **Icons**: Lucide React
