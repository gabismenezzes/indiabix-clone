# IndiaBIX Clone

A responsive interview and exam-practice application for browsing learning topics, answering multiple-choice questions, and tracking practice progress. Users can register and sign in with a username, manage a profile, and save questions for later.

## Contents

- [Features](#features)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Requirements](#requirements)
- [Installation and setup](#installation-and-setup)
- [Environment variables](#environment-variables)
- [MongoDB and Redis](#mongodb-and-redis)
- [Database seeding](#database-seeding)
- [Available commands](#available-commands)
- [API documentation](#api-documentation)
- [Deployment](#deployment)

## Features

- Browse categories and topics and practice questions by topic and section.
- Review multiple-choice answers with explanations.
- Register and sign in using a username and password.
- Edit profile information and change the account password.
- Save and remove favorite questions.
- Track submitted answers, accuracy, and topic-level progress.
- Cache the home-page category list with optional Upstash Redis.

## Technology stack

| Area | Technology |
| --- | --- |
| Web framework | Next.js 16 App Router |
| UI | React 19, TypeScript, Tailwind CSS 4 |
| Database and models | MongoDB, Mongoose |
| Optional shared cache | Upstash Redis REST API |
| UI and motion utilities | Lucide React, Motion, Lenis |
| Runtime and package manager | Node.js, npm |

The application uses React Server Components and server-side MongoDB queries for page data. The JSON API is implemented with Next.js Route Handlers.

## Architecture

```text
app/
  api/
    auth/
      {login,logout,me,register}/route.ts
    favorites/route.ts
    profile/route.ts
    profile/password/route.ts
    progress/answers/route.ts
  login/page.tsx            # Sign-in page
  profile/
    page.tsx                # Account and progress page
    profile-experience.tsx  # Profile editing UI
  register/page.tsx         # Registration page
  topics/[topicSlug]/
    page.tsx                # Server-rendered practice page
    exercise-experience.tsx # Question-practice UI
    loading.tsx
  globals.css
  home-experience.tsx       # Home-page client experience
  layout.tsx                # Root layout, fonts, and theme provider
  page.tsx                  # Home page
lib/
  auth.ts                  # Password hashing and cookie-backed sessions
  categories.ts            # Category types and fallback content
  category-store.ts        # MongoDB categories and optional Redis cache
  theme-provider.tsx       # Theme context
  use-dark-mode.ts         # Dark-mode hook
  db/
    models.ts              # Mongoose schemas and collections
    mongodb.ts             # MongoDB connection
    queries.ts             # Server-side category/topic/question queries
  request.ts               # JSON request validation helpers
scripts/
  seed-data.mjs            # Seed categories, topics, sections, and questions
  seed.mjs                 # Seed validation and MongoDB upserts
docs/
  database-seeding.md      # Detailed seeder guide
public/                    # Static assets
```

### Data model

- `categories` contains learning areas.
- `topics` references a category and stores its section list as embedded data.
- `questions` references a topic and stores a section slug, options, the correct answer, and an explanation.
- `users` stores account and profile fields; password hashes are excluded from normal queries.
- `sessions` stores hashed session tokens and their expiration.
- `questionAttempts` stores each authenticated answer submission.
- `favorites` stores each user's saved question slugs.

The home and topic pages load their content through server-side queries; there are no public JSON endpoints for listing categories or questions.

## Requirements

- Node.js 20.9 or newer.
- npm (the repository includes `package-lock.json`).
- MongoDB running locally or a reachable MongoDB Atlas database.
- Upstash Redis is optional.

## Installation and setup

From the project root:

```powershell
npm ci
Copy-Item .env.example .env
```

Edit `.env` and configure at least `MONGODB_URI` as described below. Start MongoDB locally or make sure the Atlas database is reachable from your machine.

Start the development server:

```powershell
npm run dev
```

The `predev` lifecycle script seeds the database before Next.js starts. You can also run the seeder directly with `npm run db:seed`. Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `MONGODB_URI` | Yes for seeding, accounts, practice progress, and MongoDB content | MongoDB connection string. |
| `UPSTASH_REDIS_REST_URL` | No | Upstash Redis REST endpoint for the shared home-category cache. |
| `UPSTASH_REDIS_REST_TOKEN` | No | Token for the Upstash Redis REST endpoint. Configure it together with the URL. |

The tracked `.env.example` contains a local MongoDB URI and commented optional Redis variables. The standalone seeder loads local environment files through `@next/env` and also accepts environment variables supplied by the host. `.env` is ignored by Git; keep database credentials and Redis tokens out of source control.

Example local configuration:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/indiabix

# Optional; configure both values to enable the shared category cache.
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

When Redis is not configured, the application reads categories from MongoDB without the shared cache. If MongoDB category data is unavailable, the home page can use its built-in fallback categories. Authentication, seeding, and persistent progress still require MongoDB.

## MongoDB and Redis

### MongoDB

Use the local URI shown above for a local MongoDB server. For Atlas, replace it with the database's connection string and ensure the database user has the required read/write access and the application host can reach the cluster.

The application connects through a shared Mongoose connection. The seeder creates or updates category, topic, and question records. User accounts, sessions, attempts, and favorites are stored separately.

### Redis (optional)

Create an Upstash Redis database and set both `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in `.env`. Redis is used only to cache the home-page category list for five minutes; it is not required for login, question storage, or progress tracking. The seeder clears the category cache after updating category data.

## Database seeding

Run either dedicated command from the project root:

```powershell
npm run db:seed
# Alias:
npm run seed
```

The current seed dataset contains **8 categories, 18 topics, and 90 multiple-choice questions** (5 per topic). Every question has unique options, one correct answer, and an explanation. Sections are embedded in topics and each question refers to one of its topic's section slugs.

Seeding is repeatable: records are upserted by stable slugs. For each topic managed by the seed data, questions absent from the current seed are removed; unrelated topics and user records are not pruned. Source data is validated before the database is modified.

`npm run dev` and `npm run build` also seed automatically through their `predev` and `prebuild` scripts. See the [database seeding guide](docs/database-seeding.md) for details.

## Available commands

| Command | Description |
| --- | --- |
| `npm ci` | Install locked project dependencies. |
| `npm run dev` | Seed the database, then start the Next.js development server. |
| `npm run db:seed` | Run the MongoDB seeder directly. |
| `npm run seed` | Alias for `npm run db:seed`. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Seed the database, then create a production build. |
| `npm run start` | Start the production server from the existing build. |

There is no test command defined in `package.json`.

## API documentation

All endpoints are served from the same origin under `/api`. Send and receive JSON for request bodies and responses. Error responses use an `{ "error": "..." }` shape. Authenticated endpoints use the `indiabix_session` HTTP-only cookie, set at sign-in or registration; it expires after 30 days. Browser clients should use same-origin credentials when making requests.

### Authentication

| Method and path | Authentication | Request | Success response |
| --- | --- | --- | --- |
| `POST /api/auth/register` | No | `{ "username": "learner_1", "displayName": "Learner", "email": "learner@example.com", "password": "..." }` (`email` is optional.) | `201` — `{ "user": { "username": "...", "displayName": "..." } }`; sets the session cookie. |
| `POST /api/auth/login` | No | `{ "username": "learner_1", "password": "..." }` | `200` — `{ "user": { "username": "...", "displayName": "..." } }`; sets the session cookie. |
| `POST /api/auth/logout` | Session optional | No body | `200` — `{ "success": true }`; clears the session cookie. |
| `GET /api/auth/me` | Session optional | No body | `200` — `{ "user": { "id": "...", "username": "..." } }` or `{ "user": null }`. |

Username is normalized to lowercase and must contain 3–24 letters, digits, or underscores. Registration passwords must be 8–128 characters. Duplicate usernames return `409`; invalid input returns `400`; incorrect login credentials return `401`.

### Profile and progress

| Method and path | Authentication | Request | Success response |
| --- | --- | --- | --- |
| `PATCH /api/profile` | Required | All fields are required and must be strings: `username`, `displayName`, `email`, `phone`, `gender`, `birthDate`, `city`, `country`, `bio`. Empty strings are allowed where applicable. Use `YYYY-MM-DD` for `birthDate`. | `200` — `{ "user": { ... } }` with the updated public profile. |
| `PATCH /api/profile/password` | Required | `{ "currentPassword": "...", "newPassword": "..." }` | `200` — `{ "success": true }`. |
| `POST /api/progress/answers` | Required | `{ "questionSlug": "topic-question-slug", "optionIndex": 0 }` | `200` — `{ "saved": true }`; records an attempt and whether it was correct. |

The new password must be 8–128 characters. `optionIndex` is a zero-based index into the question's options. These endpoints return `401` when no valid session is present, `400` for invalid input, and `404` when the referenced question or option does not exist. Profile username conflicts return `409`.

### Favorites

| Method and path | Authentication | Request | Success response |
| --- | --- | --- | --- |
| `GET /api/favorites` | Required | No body | `200` — `{ "favorites": ["topic-question-slug"] }`. |
| `PUT /api/favorites` | Required | `{ "questionSlug": "topic-question-slug", "favorite": true }` | `200` — `{ "favorite": true }`. Set `favorite` to `false` to remove the saved question. |

Adding a favorite for a missing question returns `404`. A missing session returns `401`. Missing MongoDB configuration returns `503` on database-backed endpoints; connection and query failures return the endpoint's appropriate `500` or `503` response. The profile page displays progress summaries; there is not a separate JSON endpoint for reading the summary.

## Deployment

The application can be deployed to a Node.js host or a Next.js platform such as Vercel.

1. Provision a persistent MongoDB database and, if desired, an Upstash Redis database.
2. Configure `MONGODB_URI` in the deployment environment. Set both Redis variables only if using Upstash. Do not commit `.env` or production credentials.
3. Ensure the deployment build environment can reach MongoDB. The `prebuild` hook runs `npm run db:seed` before `next build`, so `MONGODB_URI` must be available to the build process and the database must allow the connection. The seeder can read the host-provided variable directly; a physical `.env` file is not required in deployment.
4. Review `scripts/seed-data.mjs` before deployment: each build re-applies the seed data and removes questions not in the source for the 18 seeded topics.
5. Build and start the app using the platform's Node.js workflow, or run:

   ```powershell
   npm ci
   npm run build
   npm run start
   ```

For Vercel, use the project root as the root directory and configure the environment variables for the relevant deployment environments. Because the build seeds MongoDB, configure appropriate network access from the build environment rather than relying on a developer's local database.
