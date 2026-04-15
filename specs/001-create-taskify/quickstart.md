# Quickstart: Taskify Core

## Overview
This microservice provides the core Kanban board experience for Taskify.

## Environment Setup
1. **Prerequisites**: Node.js 20+, PostgreSQL 15, `pnpm`.
2. **Install Dependencies**:
   ```bash
   pnpm install
   ```
3. **Database Configuration**:
   Create a `.env` file with:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/taskify_core"
   ```
4. **Push Schema**:
   ```bash
   npx prisma db push
   ```
5. **Seed Initial Data** (5 users, 3 projects):
   ```bash
   npx prisma db seed
   ```

## Development
Run the development server:
```bash
pnpm dev
```
The app will be available at `http://localhost:3000`.

## Key Commands
- `pnpm test`: Run unit and integration tests.
- `npx prisma studio`: View database records in UI.
- `pnpm build`: Create production bundle.
