
const BASE = "https://api.spoonacular.com";

function hasKey() {
  return !!process.env.SPOONACULAR_API_KEY;
}

export async function fetchRandomRecipes(count = 3) {
  if (!hasKey()) {
    // Fallback demo data
    return [
      {
        id: 1,
        title: "김치볶음밥",
        image: "https://images.unsplash.com/photo-1604908176740-f34b2a6a4b64?q=80&w=800&auto=format&fit=crop",
        readyInMinutes: 20,
        sourceUrl: "https://example.com/kimchi-fried-rice",
      },
      {
        id: 2,
        title: "계란말이",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=800&auto=format&fit=crop",
        readyInMinutes: 15,
        sourceUrl: "https://example.com/egg-roll",
      },
      {
        id: 3,
        title: "된장찌개",
        image: "https://images.unsplash.com/photo-1603133872878-684f2e8a4760?q=80&w=800&auto=format&fit=crop",
        readyInMinutes: 30,
        sourceUrl: "https://example.com/doenjang-jjigae",
      },
    ];
  }

  const res = await fetch(`${BASE}/recipes/random?number=${count}&apiKey=${process.env.SPOONACULAR_API_KEY}`, { cache: "no-store" });
  const data = await res.json();
  return data.recipes ?? [];
}

export async function searchByIngredients(ingredients: string, number = 24) {
  if (!hasKey()) {
    // minimal demo search output
    const list = [
      { id: 4, title: "토마토 달걀볶음", image: "https://images.unsplash.com/photo-1495195134817-aeb325a55b65?q=80&w=800&auto=format&fit=crop", usedIngredientCount: 1, missedIngredientCount: 2 },
      { id: 5, title: "양파 스크램블", image: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?q=80&w=800&auto=format&fit=crop", usedIngredientCount: 1, missedIngredientCount: 1 }
    ];
    return list;
  }
  const url = new URL(`${BASE}/recipes/findByIngredients`);
  url.searchParams.set("ingredients", ingredients);
  url.searchParams.set("number", String(number));
  url.searchParams.set("ranking", "1");
  url.searchParams.set("ignorePantry", "true");
  url.searchParams.set("apiKey", process.env.SPOONACULAR_API_KEY as string);
  const res = await fetch(url.toString(), { cache: "no-store" });
  return res.json();
}

export async function getRecipeInformation(id: number) {
  if (!hasKey()) {
    return {
      id,
      title: "데모 레시피",
      image: "https://picsum.photos/seed/demo/800/600",
      readyInMinutes: 25,
      servings: 2,
      extendedIngredients: [
        { original: "달걀 2개" },
        { original: "양파 1/2개" },
      ],
      analyzedInstructions: [
        { steps: [{ number: 1, step: "달걀을 풀어 준비한다." }, { number: 2, step: "팬에 기름을 두르고 볶는다." }] }
      ],
      sourceUrl: "https://example.com/demo"
    };
  }
  const res = await fetch(`${BASE}/recipes/${id}/information?includeNutrition=false&apiKey=${process.env.SPOONACULAR_API_KEY}`, { cache: "no-store" });
  return res.json();
}
