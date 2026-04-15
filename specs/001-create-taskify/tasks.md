# Tasks: Create Taskify Core

**Input**: Design documents from `specs/001-create-taskify/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Tests are NOT requested for this phase; focusing on functional implementation and manual validation per spec.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Initialize Next.js 16 project with TailwindCSS and pnpm
- [ ] T002 [P] Install core dependencies: `@prisma/client`, `zod`, `lucide-react`, `@dnd-kit/core`, `zustand`, `clsx`, `tailwind-merge`
- [ ] T003 [P] Configure Prisma with PostgreSQL provider in taskify-core/prisma/schema.prisma

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Define database schema for `User`, `Project`, `Task`, `Comment`, `Membership` (Many-to-Many) in taskify-core/prisma/schema.prisma
- [ ] T005 Create seed script for 5 predefined users and 3 sample projects in taskify-core/prisma/seed.ts (Constitution: Documentation Excellence)
- [ ] T006 Initialize Prisma Client and shared database utilities in taskify-core/src/lib/prisma.ts
- [ ] T007 Implement shared Zod schemas for User, Task, and Comment validation in taskify-core/src/schemas/index.ts (Constitution: Security-First)
- [ ] T008 Implement simulated auth helper to extract `x-user-id` from request headers in taskify-core/src/lib/auth-sim.ts
- [ ] T009 Create base layout with global navigation skeleton in taskify-core/src/app/layout.tsx

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Project Navigation & Kanban Board (Priority: P1) 🎯 MVP

**Goal**: Implement the core navigation flow from user picker to board, supporting task moves via drag-and-drop.

**Independent Test**: Launch app, pick "Alice", select "Project Alpha", and drag a task to "In Progress".

### Implementation for User Story 1

- [ ] T010 [US1] Implement User Picker selection screen as root page in taskify-core/src/app/page.tsx
- [ ] T011 [US1] Implement Projects list view with member counts in taskify-core/src/app/projects/page.tsx
- [ ] T012 [P] [US1] Create Project service for fetching projects/members in taskify-core/src/services/projectService.ts
- [ ] T013 [P] [US1] Implement Project list API Route Handler in taskify-core/src/app/api/projects/route.ts
- [ ] T014 [US1] Implement Kanban board layout with To Do, In Progress, In Review, Done columns in taskify-core/src/app/projects/[slug]/page.tsx
- [ ] T015 [US1] Create draggable Task Card component with user highlighting logic in taskify-core/src/components/kanban/TaskCard.tsx (Constitution: Documentation Excellence)
- [ ] T016 [US1] Implement Kanban board drag-and-drop logic using `@dnd-kit/core` in taskify-core/src/components/kanban/Board.tsx
- [ ] T017 [US1] Implement "Logout / Switch User" button in common header in taskify-core/src/components/layout/Navbar.tsx
- [ ] T018 [US1] Implement Task Move API Route Handler with input validation in taskify-core/src/app/api/tasks/[id]/move/route.ts (Constitution: Security-First)

**Checkpoint**: User Story 1 functional - basic Kanban board works with simulated users.

---

## Phase 4: User Story 2 - Collaboration & Permissions (Priority: P2)

**Goal**: Allow users to manage tasks, assign members, and manage their own comments with strict permission checks.

**Independent Test**: Comment on a task, verify you can edit it, switch users, and verify you *cannot* edit the same comment.

### Implementation for User Story 2

- [ ] T019 [P] [US2] Create Task Details Modal with activity feed in taskify-core/src/components/kanban/TaskDetailsModal.tsx
- [ ] T020 [P] [US2] Create Task service for CRUD operations and comment management in taskify-core/src/services/taskService.ts
- [ ] T021 [US2] Implement Task Create/Delete API endpoints with strict validation in taskify-core/src/app/api/tasks/route.ts (Constitution: Security-First)
- [ ] T022 [US2] Implement Comment POST/PATCH/DELETE API endpoints in taskify-core/src/app/api/comments/[id]/route.ts
- [ ] T023 [US2] Implement ownership check logic in Comment API handlers to restrict Edit/Delete to the author (Constitution: Security-First)
- [ ] T024 [US2] Implement Task Assignment dropdown and API in taskify-core/src/app/api/tasks/[id]/assign/route.ts
- [ ] T025 [US2] Integrate Task Modal into the Kanban Board card clicks in taskify-core/src/components/kanban/Board.tsx

**Checkpoint**: User Story 2 complete - collaboration and permissions enforced.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Persistence and final refinements

- [ ] T026 [P] Implement localStorage sync to persist the "Simulated Session" user across refreshes in taskify-core/src/hooks/useUserSession.ts
- [ ] T027 [P] Final documentation pass for all API contracts and logic (Constitution: Documentation Excellence)
- [ ] T028 Validation of all Measurable Outcomes (SC-001 to SC-003) from Spec
- [ ] T029 Clean up any temporary "Hello World" or boilerplate files

---

## Dependencies & Execution Order

### Phase Dependencies
- **Setup (Phase 1)**: Can start immediately.
- **Foundational (Phase 2)**: Depends on T001-T003. BLOCKS all user story work.
- **User Story 1 (Phase 3)**: Depends on Phase 2 completion.
- **User Story 2 (Phase 4)**: Depends on Phase 2. Can run parallel to Story 1, but UI integration (T025) requires Board component from Story 1.

### Parallel Opportunities
- T002, T003 (Dependencies vs DB config)
- T012, T013 (Service vs API Route)
- Once Board (T014, T016) is stable, Story 2 implementation can proceed fully in parallel.

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete Setup and Foundational.
2. Complete User Story 1 (Navigation + DND).
3. **STOP and VALIDATE**: Verify users can move tasks across the board.

### Incremental Delivery
1. Foundation -> Taskify structure ready.
2. US1 -> Kanban board ready for viewing/moving.
3. US2 -> Collaboration features added to the board.
