# Implementation Plan: Create Taskify Core

**Branch**: `001-create-taskify` | **Date**: 2026-04-15 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `specs/001-create-taskify/spec.md`

## Summary
Implement the core Taskify platform as a Next.js microservice. Features include a user picker for simulated login, a project list, and a drag-and-drop Kanban board with real-time updates and localStorage persistence.

## Technical Context

**Language/Version**: TypeScript, Node.js (LTS), Next.js 16
**Primary Dependencies**: Next.js, TailwindCSS, Lucide React, Zod (Validation), Prisma (ORM), pnpm
**Storage**: PostgreSQL
**Testing**: Jest, Vitest, Playwright (DND verification)
**Target Platform**: Modern Web Browsers
**Project Type**: Microservice (Core Service)
**Performance Goals**: Project switching in < 500ms, DND moves < 100ms
**Constraints**: No password auth, session persistence via localStorage (cached DB state)
**Scale/Scope**: 5 predefined users, 3 sample projects, 4 Kanban columns

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### I. Security-First
- [x] Every input boundary has validation (Zod schemas for all API routes).
- [x] No direct injection vulnerabilities (Prisma parameterized queries).

### II. Microservices Architecture
- [x] Feature is decoupled from other services (Encapsulated in taskify-core).
- [x] API contracts are defined and versioned (REST API v1).

### III. Documentation Excellence
- [x] Documentation plan includes all public interfaces (OpenAPI/Swagger docs).

## Project Structure (Microservice Architecture)

```text
taskify-core/
├── src/
│   ├── app/           # Next.js App Router
│   │   └── api/       # Route Handlers (REST v1)
│   ├── components/    # Board, Card, UserPicker, etc.
│   ├── schemas/       # Zod validation schemas (Security-First)
│   ├── services/      # Business logic (Project/Task management)
│   └── lib/           # Shared utils and Prisma client
├── prisma/            # Database schema
└── tests/
    ├── contract/
    ├── integration/
    └── unit/
```

**Structure Decision**: A single Next.js microservice `taskify-core` will handle the initial boards, tasks, and notifications APIs to satisfy the "Security-First" and "Microservices" principles while maintaining quick feedback for the testing phase.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Microservice for POC | Mandated by Constitution | Monolith would violate Principle II. |

## Phase 0: Outline & Research

### Research Tasks
1. **DND Implementation**: Identify the best stable DND library for Next.js App Router (e.g., `@dnd-kit/core`).
2. **Real-time Updates**: Evaluate WebSockets (Socket.io) vs. Supabase Realtime vs. SSE for task board sync.
3. **Database Schema**: Map the predefined 5 users and 3 projects to a relational schema that supports the localStorage sync requirement.

## Phase 1: Design & Contracts

**Artifacts Generated**:
- [data-model.md](./data-model.md): Unified schema for Users, Projects, Tasks, and Comments.
- [contracts/api-v1.md](./contracts/api-v1.md): REST v1 API for Kanban operations.
- [quickstart.md](./quickstart.md): Developer onboarding and project setup instructions.

### Design Decisions
- **ORM**: Prisma for type-safe database access and automated migrations.
- **REST v1**: Standardized resource-based endpoints for scalability.
- **Unified Auth Simulation**: Middleware to detect "simulated user" from headers.
