
import RecipeCard from "@/components/RecipeCard";
import { fetchRandomRecipes } from "@/lib/spoonacular";
import { prisma } from "@/lib/db";

export const dynamic = 'force-dynamic';

async function saveFavorite(recipe: any) {
  "use server";
  await prisma.favorite.create({
    data: {
      recipeId: recipe.id,
      title: recipe.title,
      image: recipe.image ?? null,
      sourceUrl: recipe.sourceUrl ?? null,
      readyInMinutes: recipe.readyInMinutes ?? null,
    }
  });
}

async function addToPlan(recipe: any, mealType: 'BREAKFAST'|'LUNCH'|'DINNER') {
  "use server";
  await prisma.mealPlan.create({
    data: {
      date: new Date(),
      mealType,
      recipeId: recipe.id,
      title: recipe.title,
      image: recipe.image ?? null,
    }
  });
}

async function addToShopping(recipe: any) {
  "use server";
  // naive: from recipe info would parse ingredients. Here we just add a placeholder item.
  await prisma.shoppingItem.create({
    data: { name: `${recipe.title} 재료`, quantity: "확인", checked: false }
  });
}

export default async function Page() {
  const recipes = await fetchRandomRecipes(3);
  const [breakfast, lunch, dinner] = recipes;

  async function onFav(recipe: any) { "use server"; await saveFavorite(recipe); }
  async function onPlan(recipe: any, type: 'BREAKFAST'|'LUNCH'|'DINNER') { "use server"; await addToPlan(recipe, type); }
  async function onShopping(recipe: any) { "use server"; await addToShopping(recipe); }

  return (
    <div className="space-y-8">
      <section className="text-center space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold">오늘의 식단 추천</h1>
        <p className="text-gray-600">아침·점심·저녁 메뉴를 자동 추천합니다.</p>
      </section>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <h2 className="font-semibold mb-3">🥐 아침</h2>
          <RecipeCard recipe={breakfast} onFavorite={async (r) => { 'use server'; await onFav(r); }} onAddToPlan={async (r)=>{ 'use server'; await onPlan(r, 'BREAKFAST')}} onAddToShopping={async (r)=>{ 'use server'; await onShopping(r); }} />
        </div>
        <div>
          <h2 className="font-semibold mb-3">🍱 점심</h2>
          <RecipeCard recipe={lunch} onFavorite={async (r) => { 'use server'; await onFav(r); }} onAddToPlan={async (r)=>{ 'use server'; await onPlan(r, 'LUNCH')}} onAddToShopping={async (r)=>{ 'use server'; await onShopping(r); }} />
        </div>
        <div>
          <h2 className="font-semibold mb-3">🍲 저녁</h2>
          <RecipeCard recipe={dinner} onFavorite={async (r) => { 'use server'; await onFav(r); }} onAddToPlan={async (r)=>{ 'use server'; await onPlan(r, 'DINNER')}} onAddToShopping={async (r)=>{ 'use server'; await onShopping(r); }} />
        </div>
      </div>
    </div>
  );
}
