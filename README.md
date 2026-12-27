# IndiaBIX Clone

## Getting started

1. Install Node.js 20.9 or newer and install dependencies:

   ```powershell
   npm install
   ```

2. Start MongoDB locally or use a MongoDB Atlas database, then create the environment file:

   ```powershell
   Copy-Item .env.example .env
   ```

   Set `MONGODB_URI` in `.env` to your connection string. The example file uses:

   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/indiabix
   ```

3. Seed the database and start the development server:

   ```powershell
   npm run db:seed
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

The seeder creates 8 categories, 18 topics, and 90 multiple-choice questions (5 per topic). It is safe to run repeatedly. `npm run dev` and `npm run build` also seed automatically before starting/building.

## Database seeding

- Dedicated command: `npm run db:seed`
- Alias: `npm run seed`
- Source content: `scripts/seed-data.mjs`
- Seeder implementation: `scripts/seed.mjs`
- Full setup, data structure, and repeatability details: [Database seeding guide](docs/database-seeding.md)

Exercise examples:

- [Chemical Process](http://localhost:3000/topics/chemical-process)
- [Heat Transfer](http://localhost:3000/topics/heat-transfer)
- [Arithmetic Aptitude](http://localhost:3000/topics/arithmetic-aptitude)

## Production

```powershell
npm run build
npm run start
```
