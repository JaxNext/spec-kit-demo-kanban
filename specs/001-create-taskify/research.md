# Research: Taskify Core Implementation

## Technical Decisions

### 1. Drag-and-Drop Library
- **Decision**: Use `@dnd-kit/core` and `@dnd-kit/sortable`.
- **Rationale**: Specifically designed for modern React, fully accessible, and works seamlessly with Next.js App Router and Concurrent Mode.
- **Alternatives considered**: 
  - `react-beautiful-dnd`: Deprecated, heavy, and has known bugs with React 18+.
  - `pragmatic-drag-and-drop`: High performance but steeper learning curve for a first iteration.

### 2. Real-time Communication
- **Decision**: Use `Socket.io` with a dedicated adapter or `Pusher` (Serverless).
- **Rationale**: `Socket.io` provides the most flexibility for a multi-user Kanban board. For this Next.js setup, we will use a custom WebSocket server or an API route integrated with a managed service to handle real-time board updates.
- **Alternatives considered**:
  - SSE (Server-Sent Events): Unidirectional; harder to implement bi-directional "is typing" or immediate DND lock indicators.
  - Periodic Polling: Too slow for a premium "real-time" feel.

### 3. State Management & Persistence
- **Decision**: Zustand + TanStack Query (React Query) + LocalStorage.
- **Rationale**: Zustand is lightweight for UI state (dragging states), while TanStack Query handles server state and caching. LocalStorage will store the "last known good" state for the no-login session simulation.
- **Alternatives considered**:
  - Redux Toolkit: Overkill for this project size.

### 4. Database & ORM
- **Decision**: PostgreSQL + Prisma.
- **Rationale**: Prisma provides excellent TypeScript safety (Constitution requirement) and handles migrations gracefully. Postgres is the standard for relational task data.
- **Alternatives considered**:
  - Drizzle: Very fast, but Prisma's developer experience and schema-first approach are better for rapid specification to implementation.

## Tech Stack Summary
- **Frontend**: Next.js 16, TailwindCSS, @dnd-kit
- **Backend**: Next.js API Routes (REST v1), Socket.io
- **Database**: PostgreSQL (Prisma)
- **Package Manager**: pnpm
