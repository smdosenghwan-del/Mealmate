
import Link from 'next/link';

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/70 backdrop-blur">
      <div className="container py-3 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">🍳 MealMate</Link>
        <nav className="flex gap-4 text-sm">
          <Link href="/search" className="hover:text-brand-700">재료 검색</Link>
          <Link href="/plan" className="hover:text-brand-700">주간 식단표</Link>
          <Link href="/favorites" className="hover:text-brand-700">즐겨찾기</Link>
        </nav>
      </div>
    </header>
  );
}
