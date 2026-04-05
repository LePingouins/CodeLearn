# CodeLearn — Programming Language Learning Platform

A polished, production-style SaaS learning platform for programming languages. Supports **HTML, CSS, JavaScript, Python, Java, C#, and C++** with theory lessons, interactive exercises, a sandboxed code runner, personal notes, and progress tracking.

---

## Tech Stack

| Layer       | Technology                                    |
| ----------- | --------------------------------------------- |
| Frontend    | Next.js 14, TypeScript, Tailwind CSS, Monaco Editor |
| Backend     | Node.js, Express, TypeScript, Prisma ORM      |
| Database    | PostgreSQL 16                                 |
| Code Runner | Isolated Docker containers per language       |
| Infra       | Docker Compose (all services)                 |

## Architecture

```
┌──────────┐   ┌──────────┐   ┌───────────┐
│ Frontend │──▶│ Backend  │──▶│ PostgreSQL│
│ :3000    │   │ :4000    │   │ :5432     │
└──────────┘   └────┬─────┘   └───────────┘
                    │
         ┌──────────┼──────────┐
         ▼          ▼          ▼
   ┌──────────┐┌──────────┐┌──────────┐ ...
   │ Python   ││JavaScript││  Java    │
   │ Runner   ││ Runner   ││ Runner   │
   │ :8080    ││ :8080    ││ :8080    │
   └──────────┘└──────────┘└──────────┘
   (isolated network: codelearn-runners)
```

Each code runner is a minimal HTTP server inside its own container, accepting code via POST and returning stdout/stderr. Runners are on a separate Docker network and are only accessible from the backend.

## Features

- **7 Languages** — HTML, CSS, JavaScript, Python, Java, C#, C++
- **Structured Lessons** — Modules → Lessons with rich Markdown content
- **4 Exercise Types** — Quiz, Fill-in-the-blank, Predict-the-output, Write code
- **Sandboxed Code Execution** — Run user code in isolated Docker containers with resource limits
- **Personal Notes** — Create, edit, and organize notes per language
- **Progress Tracking** — Per-lesson completion, per-language stats, overall dashboard
- **Profile & Stats** — Comprehensive view of learning progress
- **JWT Auth** — Secure registration and login
- **Dark Theme** — Premium SaaS-style UI with custom design system

## Quick Start

### Prerequisites

- [Docker](https://www.docker.com/) and **Docker Compose** installed
- Ports **3000**, **4000**, and **5432** available

### 1. Clone & configure

```bash
cd coding-practice
cp .env.example .env
```

Edit `.env` if you want to change the default database credentials or JWT secret.

### 2. Start everything

```bash
docker compose up --build
```

This will:
- Build the frontend, backend, and all 5 code runner images
- Start PostgreSQL and wait for it to be healthy
- Run Prisma migrations and seed the database with all lesson content
- Start the frontend on **http://localhost:3000**

### 3. Use the app

1. Open **http://localhost:3000**
2. Register a new account
3. Browse languages, read lessons, solve exercises, and run code

### Stop

```bash
docker compose down
```

Add `-v` to also remove the database volume:

```bash
docker compose down -v
```

## Project Structure

```
coding-practice/
├── docker-compose.yml
├── .env / .env.example
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   ├── prisma/
│   │   ├── schema.prisma      # Database models
│   │   └── seed.ts             # All lesson/exercise content
│   └── src/
│       ├── index.ts            # Express entry point
│       ├── middleware/auth.ts   # JWT middleware
│       └── routes/
│           ├── auth.ts         # Register, login, me
│           ├── languages.ts    # List & detail
│           ├── lessons.ts      # Lesson content + exercises
│           ├── exercises.ts    # Exercise submission
│           ├── runner.ts       # Code execution proxy
│           ├── notes.ts        # CRUD for notes
│           ├── progress.ts     # Lesson completion
│           └── profile.ts      # User stats
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── tailwind.config.ts
│   └── src/
│       ├── app/                # Next.js App Router pages
│       ├── components/         # Reusable components
│       ├── context/            # Auth context
│       └── lib/                # API client, types, utils
└── runners/
    ├── python/                 # Python 3.12
    ├── javascript/             # Node.js 20
    ├── java/                   # JDK 21
    ├── cpp/                    # GCC 13 (C++17)
    └── csharp/                 # .NET 8
```

## Adding a New Language

1. **Seed data** — Add language, modules, lessons, and exercises in `backend/prisma/seed.ts`
2. **Runner** — Create a new runner directory under `runners/` with a Dockerfile and HTTP server
3. **Docker Compose** — Add the new runner service to `docker-compose.yml` on the `codelearn-runners` network
4. **Backend** — Add the runner URL mapping in `backend/src/routes/runner.ts`
5. **Frontend** — Add the language icon in `frontend/src/lib/utils.ts`

## Adding Lessons & Exercises

All content lives in `backend/prisma/seed.ts`. Add new entries to the `modules` and `lessons` arrays for the target language. The seed script is idempotent — it uses `upsert` operations.

Exercise types:
- `quiz` — Multiple choice (set `options` as JSON array, `correctAnswer` as the right option text)
- `fill-blank` — Text input (set `correctAnswer`)
- `output-predict` — Predict console output (set `correctAnswer`)
- `code` — Write & run code (set `expectedOutput` for auto-grading)

## Environment Variables

| Variable        | Default                           | Description              |
| --------------- | --------------------------------- | ------------------------ |
| `DATABASE_URL`  | `postgresql://codelearn:...`      | PostgreSQL connection    |
| `JWT_SECRET`    | `change-me-in-production-...`     | JWT signing secret       |
| `API_URL`       | `http://localhost:4000/api`       | Backend URL for frontend |

## Security Notes

- Code runners are isolated in their own Docker network with CPU and memory limits
- Each execution has a timeout (10–20s depending on language)
- Runners use temporary files that are cleaned up after execution
- Rate limiting is applied globally and more strictly on the code execution endpoint
- Passwords are hashed with bcrypt (12 rounds)
- JWTs expire after 7 days

## License

MIT
