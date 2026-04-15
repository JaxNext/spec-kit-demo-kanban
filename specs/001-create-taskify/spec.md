# Feature Specification: Create Taskify Core

**Feature Branch**: `001-create-taskify`  
**Created**: 2026-04-15  
**Status**: Draft  
**Input**: User description: "Develop Taskify, a team productivity platform. It should allow users to create projects, add team members, assign tasks, comment and move tasks between boards in Kanban style. In this initial phase for this feature, let's call it 'Create Taskify,' let's have multiple users but the users will be declared ahead of time, predefined. I want five users in two different categories, one product manager and four engineers. Let's create three different sample projects. Let's have the standard Kanban columns for the status of each task, such as 'To Do,' 'In Progress,' 'In Review,' and 'Done.' There will be no login for this application as this is just the very first testing thing to ensure that our basic features are set up."

## Clarifications

### Session 2026-04-15
- Q: Clarify task card details (status, comments, assignments) → A: Users can change task status between columns from the card, leave unlimited comments per card, and assign valid users from the card UI.
- Q: Clarify task creation/deletion → A: Users can both create new tasks and delete existing ones.
- Q: Clarify project/user dynamism → A: Projects and users are predefined and fixed; UI only manages tasks within them.
- Q: Clarify data persistence → A: Persist task changes in browser localStorage.
- Q: Clarify launch flow and permissions → A: Launch shows user picker (no password). Main view shows project list. Kanban supports drag-and-drop. Logged-in user's tasks are highlighted. Comment editing/deletion restricted to owner.
- Q: Clarify simulated logout → A: Add a visible "Logout" or "Switch User" button in the navigation.
- Q: Clarify implementation directory → A: Use subdir taskify-core/ in repo root to contain the implementation code.
- Q: Clarify logout state persistence → A: Preserved. Switching users simply changes the "active actor" view; localStorage state remains shared.
- Q: Clarify visual highlighting for self-tasks → A: 2px indigo border with a vertical side-accent bar on the left.
- Q: Clarify state reconciliation → A: Server wins; PostgreSQL data overwrites localStorage on each refresh to ensure consistency.
- Q: Clarify notification triggers → A: Notify on Task Move, Task Assignment, and New Comment using visual toast messages.
- Q: Clarify task deletion conflict → A: Force Close & Toast. Automatically close modal and show error toast: "Task was deleted by another user."
- Q: Clarify storage namespace → A: Use `taskify_v1_store` for localStorage to prevent origin collisions.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Project Navigation & Kanban Management (Priority: P1)

Users start at a user picker screen, log in as one of the 5 predefined users, and then browse a list of projects. Within a project, they manage tasks using a drag-and-drop Kanban board.

**Why this priority**: Core navigation and task management flow.

**Independent Test**: Can be tested by picking a user, selecting a project, and dragging a task from "To Do" to "In Progress".

**Acceptance Scenarios**:

1. **Given** the application is launched, **When** a user is selected from the picker, **Then** the project list view is displayed.
2. **Given** the project list, **When** a project is clicked, **Then** the corresponding Kanban board is displayed.
3. **Given** a Kanban board, **When** a task card is dragged to a new column, **Then** the task's status is updated instantly.
4. **Given** the Kanban board, **When** a task assigned to the current user is displayed, **Then** it is visually highlighted (different color).

---

### User Story 2 - Collaboration & Permissions (Priority: P2)

Users can view task details, assign team members, and manage their own comments.

**Why this priority**: Ensures accountability and secure collaboration.

**Acceptance Scenarios**:

1. **Given** a selected task, **When** a user adds a comment, **Then** they see options to Edit and Delete that comment.
2. **Given** a task with comments from multiple users, **When** the current user views the task, **Then** They cannot see Edit/Delete options for others' comments.

---

- **Project Switching**: (Merged into User Story 1).

---

### Edge Cases

- **Task Reassignment**: What happens when an engineer is removed from a project but still assigned to tasks? (Default: Keep assignment but mark as 'Inactive' or 'External').
- **Empty Columns**: How does the board look when a status has no tasks? (Default: Empty state with "No tasks").
- **Concurrent Moves**: (Out of scope for this phase since it's a "testing thing" without real-time sync).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide three FIXED predefined projects: Project Alpha, Project Beta, and Project Gamma.
- **FR-002**: System MUST support five FIXED predefined users: 1 Product Manager (Alice), 4 Engineers (Bob, Charlie, Dave, Eve).
- **FR-003**: System MUST implement a Kanban board with four columns: To Do, In Progress, In Review, Done.
- **FR-004**: Users MUST be able to move tasks between columns via drag-and-drop.
- **FR-005**: System MUST provide a user picker at launch to simulate "login" without a password.
- **FR-006**: System MUST highlight tasks assigned to the current user with a 2px indigo border and a vertical side-accent bar on the left.
- **FR-007**: System MUST allow users to edit and delete their own comments only.
- **FR-008**: System MUST validate all user inputs (task titles, comments) to prevent injection and data corruption (Constitution: Security-First).
- **FR-009**: All public interfaces and non-trivial logic MUST be fully documented (Constitution: Documentation Excellence).
- **FR-010**: Users MUST be able to create and delete tasks.
- **FR-011**: System MUST provide a "Logout" or "Switch User" button to return to the simulation's user picker, preserving current localStorage state for shared team simulation.
- **FR-012**: System MUST notify users of status changes, assignments, and new comments via visual toast messages.
- **FR-013**: System MUST automatically close the Task Modal and notify the user if the underlying task is deleted by another persona (Simulated Conflict).

### Key Entities

- **User**: Name and Role (Product Manager or Engineer).
- **Project**: Name and list of tasks and members.
- **Task**: Title, Description, Status, Assignee, and Comments.
- **Comment**: Text, User (Author), and Timestamp.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of predefined users and projects are loaded and accessible upon application launch.
- **SC-002**: Project switching completes in under 500ms.
- **SC-003**: 100% of task status moves are persisted during the session.
- **SC-004**: System MUST achieve 99.9% state recovery from `localStorage` across page refreshes after initial seed.

## Assumptions

- No authentication/login is required for this phase.
- All users have full permission to all projects (unrestricted access).
- Data persistence is handled via browser localStorage to maintain state across page refreshes.
- Target platform is a modern web browser.
- Projects and team memberships are static and cannot be created or modified in the UI.
