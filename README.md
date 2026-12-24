# IndiaBIX Clone

## Running the application with questions

The application uses MongoDB for categories, topics, sections, and MCQ questions. Without the database connection or seed, an exercise page will show `No questions are available yet`.

### 1. Install and start MongoDB

Check whether MongoDB is already running:

```bash
pgrep -a mongod
```

You should see a process ending with `/usr/bin/mongod`. To start MongoDB on Linux:

```bash
sudo systemctl start mongod
sudo systemctl enable mongod
```

Confirm the database port:

```bash
ss -ltnp | grep 27017
```

### 2. Create the environment file

```bash
cp .env.example .env
```

The default local MongoDB connection is:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/indiabix
```

For MongoDB Atlas, replace it with the Atlas connection string. Redis variables are optional.

### 3. Seed the database

```bash
npm run db:seed
```

A successful seed prints:

```text
Seed complete: 8 categories, 18 topics, 65 questions (65 upserts).
```

The seeder is repeatable. Stable slugs and `upsert` update existing records instead of creating duplicates.

### 4. Start Next.js

Stop an existing development server before starting a new one:

```bash
pkill -f "next dev" || true
npm run dev
```

`npm run dev` automatically runs `npm run db:seed` before startup. Open:

```text
http://localhost:3000
```

Seeded exercise examples:

```text
http://localhost:3000/topics/chemical-process
http://localhost:3000/topics/heat-transfer
http://localhost:3000/topics/arithmetic-aptitude
```

### Troubleshooting

If `No questions are available yet` appears:

1. Confirm MongoDB is running: `pgrep -a mongod`.
2. Confirm `.env` contains a valid `MONGODB_URI`.
3. Run `npm run db:seed`.
4. Restart Next.js and reload the exercise URL.

If port 3000 is occupied, stop the previous server:

```bash
pkill -f "next dev" || true
npm run dev
```

Production build:

```bash
npm run build
npm run start
```

## Database structure

- `categories` contains the major learning areas.
- `topics` references a category and contains sections.
- `sections` identifies a checklist folder inside a topic.
- `questions` references a topic and section and stores MCQ options, one correct answer, and an explanation.

The seed script is in `scripts/seed.mjs`, with source data in `scripts/seed-data.mjs`.
