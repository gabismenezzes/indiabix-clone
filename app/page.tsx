import { Suspense } from "react";
import { connection } from "next/server";
import HomeExperience from "./home-experience";
import { defaultCategories } from "../lib/categories";
import { getHomeCategories } from "../lib/category-store";

async function HomeContent() {
  await connection();
  const categories = await getHomeCategories();
  return <HomeExperience categories={categories} />;
}

export default function Home() {
  return (
    <Suspense fallback={<HomeExperience categories={defaultCategories} />}>
      <HomeContent />
    </Suspense>
  );
}
