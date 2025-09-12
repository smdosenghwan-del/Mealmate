
# MealMate — 가정 주부를 위한 아침·점심·저녁 완벽 식단 사이트

완성형 풀스택(Next.js + Prisma(SQLite) + Tailwind).  
**Spoonacular API 키가 없더라도** 데모 데이터로 바로 실행됩니다.

## ✨ 주요 기능
- 오늘의 **아침/점심/저녁 자동 추천**
- **재료 입력** → 해당 재료가 **최소 1개 이상 포함**된 레시피만 노출
- **즐겨찾기**, **주간 식단표**, **쇼핑리스트**
- 모바일 우선, 모던 미니멀 UI
- 간단한 골프 미니게임 `/golf`

## ⚙️ 실행 방법
```bash
# 1) 의존성 설치
npm install

# 2) DB 준비(Prisma SQLite)
npm run db:push

# 3) 개발 서버
npm run dev
# http://localhost:3000 접속
```

### (선택) Spoonacular API 연동
1. https://spoonacular.com/food-api 에서 API Key 발급
2. 프로젝트 루트에 `.env` 파일 생성
```
SPOONACULAR_API_KEY=YOUR_KEY_HERE
```
3. 서버 재시작. 이제 실제 레시피가 제공됩니다.

## 📁 구조
- `app/` — Next.js App Router 페이지 & API 라우트
- `lib/` — Prisma 클라이언트, Spoonacular 헬퍼
- `prisma/schema.prisma` — DB 스키마 (SQLite)
- `components/` — UI 컴포넌트
- `styles/` — 전역 스타일(Tailwind)

## 🧼 데이터 초기화
개발 중 데이터 초기화가 필요하면 `prisma/dev.db` 파일을 삭제하고 `npm run db:push` 를 재실행하세요.

## 🔒 주의
- 본 예시는 로그인 없이 단일 사용 시나리오에 최적화되어 있습니다.
- 프로덕션 배포 시 Vercel + Prisma Accelerate 또는 PlanetScale/Neon 등으로 확장하세요.
