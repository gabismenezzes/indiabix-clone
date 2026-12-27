# Database seeding

The question bank is stored in the IndiaBIX MongoDB Atlas database. Configure its connection string before running the seeder.

## Configure the connection

From the project root, create `.env` from the example:

```powershell
Copy-Item .env.example .env
```

Set `MONGODB_URI` in `.env` to the Atlas connection string. Replace `<db_password>` with the database user's password:

```env
MONGODB_URI=mongodb+srv://mariagabriellasilvamenezes_db_user:<db_password>@cluster0.lhqxqcu.mongodb.net/indiabix?retryWrites=true&w=majority
```

If the password contains URI-reserved characters, percent-encode them. Keep the real password in `.env`; do not commit that file.

## Run the seeder

Run the dedicated seeding command from the project root:

```powershell
npm run db:seed
```

`npm run seed` is an alias for the same command. The seeder can run independently of the web server. The `predev` and `prebuild` package scripts also seed automatically before `npm run dev` and `npm run build`.

## Seeded content and relationships

The source data currently contains:

- 8 learning categories
- 18 topics related to those categories
- 5 original multiple-choice questions per topic, for 90 questions total
- Topic sections embedded in each topic document

Each topic stores its category's MongoDB ID. Each question stores its topic's MongoDB ID and a section slug that matches one of that topic's embedded sections. Every question has unique options, one correct answer, and an explanation.

To update the question bank, edit `scripts/seed-data.mjs`. The seeder validates category/topic references, section membership, question counts, option uniqueness, answer membership, explanations, and generated slugs before connecting to MongoDB.

## Repeatability

Categories, topics, and questions are upserted using stable slugs. Re-running the command updates the seeded records instead of inserting duplicates. For each seeded topic, questions not present in the current source data are removed; other topics and user records are not pruned.

The script verifies that every seeded topic has exactly five questions and that question slugs are unique after seeding.

## Troubleshooting

- If the command reports missing `MONGODB_URI`, create `.env` and set the connection string.
- If MongoDB cannot be reached, check that the Atlas URI, network access, and credentials are correct.
- If a question page has no questions, run `npm run db:seed` and reload the page.
