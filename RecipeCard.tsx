
'use client';
import Image from 'next/image';
import { Heart, CalendarPlus, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

type Props = {
  recipe: any;
  onFavorite?: (r: any) => void;
  onAddToPlan?: (r: any) => void;
  onAddToShopping?: (r: any) => void;
};

export default function RecipeCard({ recipe, onFavorite, onAddToPlan, onAddToShopping }: Props) {
  const [favLoading, setFavLoading] = useState(false);

  async function toggleFavorite() {
    if (!onFavorite) return;
    setFavLoading(true);
    await onFavorite(recipe);
    setFavLoading(false);
  }

  return (
    <div className="card overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative w-full aspect-video">
        <Image src={recipe.image} alt={recipe.title} fill className="object-cover" />
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-semibold text-lg line-clamp-2">{recipe.title}</h3>
        {recipe.readyInMinutes && (
          <p className="text-sm text-gray-600">⏱ 준비 시간: {recipe.readyInMinutes}분</p>
        )}
        <div className="flex gap-2">
          <button onClick={toggleFavorite} className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 bg-brand-600 text-white rounded-xl disabled:opacity-60">
            <Heart className="w-4 h-4" />
            {favLoading ? '저장 중...' : '즐겨찾기'}
          </button>
          <button onClick={() => onAddToPlan?.(recipe)} className="px-3 py-2 bg-gray-100 rounded-xl border flex items-center gap-2">
            <CalendarPlus className="w-4 h-4" /> 식단표
          </button>
          <button onClick={() => onAddToShopping?.(recipe)} className="px-3 py-2 bg-gray-100 rounded-xl border flex items-center gap-2">
            <ShoppingCart className="w-4 h-4" /> 쇼핑
          </button>
        </div>
        {recipe.sourceUrl && (
          <a href={recipe.sourceUrl} target="_blank" className="inline-block text-sm text-brand-700 hover:underline">레시피 원문 보기</a>
        )}
      </div>
    </div>
  );
}
