# Data Model: Taskify Core

## Entities

### User
Represents the predefined actors in the system.
- `id`: UUID (Primary Key)
- `name`: String
- `role`: Enum (PRODUCT_MANAGER, ENGINEER)
- `avatarUrl`: String (Optional)

### Project
A collection of team members and their associated tasks.
- `id`: UUID (Primary Key)
- `name`: String
- `slug`: String (Unique, for URL mapping)
- `description`: Text (Optional)

### Membership (Join Table)
Maps users to projects (Many-to-Many).
- `userId`: UUID (Foreign Key -> User)
- `projectId`: UUID (Foreign Key -> Project)

### Task
An individual item on the Kanban board.
- `id`: UUID (Primary Key)
- `title`: String
- `description`: Text (Optional)
- `status`: Enum (TODO, IN_PROGRESS, IN_REVIEW, DONE)
- `priority`: Enum (LOW, MEDIUM, HIGH) - Default: MEDIUM
- `assigneeId`: UUID (Foreign Key -> User, Optional)
- `projectId`: UUID (Foreign Key -> Project)
- `createdAt`: Timestamp
- `updatedAt`: Timestamp

### Comment
Collaborative discussion on a task.
- `id`: UUID (Primary Key)
- `text`: Text
- `taskId`: UUID (Foreign Key -> Task)
- `authorId`: UUID (Foreign Key -> User)
- `createdAt`: Timestamp
- `updatedAt`: Timestamp

## Validation Rules (Zod)
- `Task.title`: Min 3 chars, max 100.
- `Comment.text`: Non-empty.
- `Project.name`: Unique within the system.

## State Transitions (Task Status)
- Valid transitions: Any column to any column (Kanban flexibility requested).
- Move to DONE: Set `updatedAt` to now.
