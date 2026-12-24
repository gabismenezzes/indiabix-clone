# IndiaBIX Clone

## Local development

1. Create an environment file:

```bash
cp .env.example .env
```

2. Set `MONGODB_URI` to a MongoDB database connection string. Redis variables are optional.

3. Seed the database:

```bash
npm run db:seed
```

You can also run the alias:

```bash
npm run seed
```

The seeder is repeatable. Categories, topics, and questions use stable slugs and `upsert`, so rerunning it updates seed records instead of creating duplicates. It adds realistic sample records for aptitude, reasoning, general knowledge, interviews, engineering, and programming.

4. Start the application:

```bash
npm run dev
```

Open `http://localhost:3000`.

## MongoDB setup

The project uses local MongoDB by default:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/indiabix
```

MongoDB is seeded automatically before `npm run dev` and `npm run build`:

```bash
npm run dev
npm run build
```

For a manual seed:

```bash
npm run db:seed
```

Copy `.env.example` to `.env` and replace `MONGODB_URI` with an Atlas or self-hosted connection string when needed. The Redis variables are optional.

## Database structure

- `categories` contains the major learning areas and their display metadata.
- `topics` references a category and contains a focused learning subject.
- `questions` references a topic and stores four MCQ options, exactly one correct answer, and an explanation.

The seed script is in `scripts/seed.mjs`, with source data in `scripts/seed-data.mjs`.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
