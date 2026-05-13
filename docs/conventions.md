# Conventions

코딩, 커밋, 파일 구조 컨벤션.

## TypeScript

- **strict mode** 켭니다. `tsconfig.json`에 `"strict": true`.
- `any` 사용 금지. 어쩔 수 없으면 주석으로 이유 명시.
- 함수 매개변수와 반환 타입은 명시 (특히 export 되는 함수).
- DB 쿼리 결과는 Drizzle의 `$inferSelect` / `$inferInsert` 타입 사용.

## React / Next.js

- **Server Component가 기본**. `"use client"`는 정말 필요할 때만 (state, effects, event handlers).
- 클라이언트 컴포넌트는 가능한 한 작은 단위로 분리 ("island" 패턴).
- 데이터 페칭은 Server Component 안에서 직접 (DB 호출 또는 fetch).
- `async` 컴포넌트 적극 활용.

## 파일/폴더 네이밍

- 컴포넌트 파일: `kebab-case.tsx` (예: `post-card.tsx`)
- 컴포넌트 이름 (export): `PascalCase` (예: `export function PostCard()`)
- 유틸 함수 파일: `kebab-case.ts`
- 라우트 폴더: Next.js 컨벤션 따르기 (`page.tsx`, `layout.tsx`, `route.ts`)

## 디렉토리 구조 원칙

- `app/(public)/`, `app/(admin)/`, `app/auth/` 처럼 라우트 그룹으로 영역 구분
- 공통 UI 프리미티브는 `components/ui/`
- 도메인 컴포넌트는 `components/` 직하 (예: `post-card.tsx`)
- 한 라우트에서만 쓰는 컴포넌트는 그 라우트 폴더 안에 (`app/posts/_components/`)

## DB 작업

- 모든 스키마 변경은 `lib/db/schema.ts` 먼저 수정 → `npm run db:generate` → 마이그레이션 파일 커밋
- 트랜잭션이 필요한 작업 (예: 포스트 업데이트 + revision 기록)은 Drizzle의 `db.transaction()` 사용
- N+1 쿼리 주의. relations와 join 적극 활용.
- 클라이언트에서 직접 DB 접근 금지. 항상 서버 경유.

## Supabase

- **service role key 보호**: 서버 환경변수에서만 사용. 절대 클라이언트 번들에 포함 금지.
- **RLS 활성화**: 모든 테이블에 RLS 켜기. 정책은 마이그레이션에 포함.
- **anon key**는 클라이언트 OK. RLS가 막아줌.

## 보안

- 사용자 입력은 항상 검증 (Zod 스키마 사용 권장)
- MDX 렌더 시 raw HTML 허용 신중히 결정 — 본인만 작성하므로 허용해도 되지만 주의
- 환경변수에 `NEXT_PUBLIC_` 접두사가 붙으면 클라이언트에 노출됨. secrets에 절대 붙이지 말 것.

## 커밋 메시지

[Conventional Commits](https://www.conventionalcommits.org/) 스타일:

```
<type>: <description>

[optional body]
```

자주 쓰는 type:
- `feat`: 새 기능
- `fix`: 버그 수정
- `chore`: 빌드/툴링/잡일
- `docs`: 문서만 수정
- `refactor`: 기능 변경 없는 리팩터링
- `style`: 코드 포맷팅
- `db`: 스키마/마이그레이션 변경

예시:
- `feat: add post detail page with MDX rendering`
- `db: add tax_year_basis column to posts`
- `chore: bump next to 15.1.0`
- `docs: update SETUP.md with Vercel steps`

## 브랜치

- 혼자 쓰는 프로젝트라 `main`에 직접 푸시해도 OK
- 큰 기능 작업 시 `feat/...` 브랜치 만들고 PR (Vercel preview 활용 위해)

## 포스트 작성 컨벤션

- **slug**: 한글 가능. 핵심 키워드 포함 (예: `법인세-익금산입-손금불산입`).
- **tax_year_basis**: 반드시 명시 (예: `2026년 개정 기준`).
- **출제 빈도/난이도**: 기출 분석 후 채워넣기. 비워둬도 됨.
- **태그**: 토픽 + 학습 유형 조합 (예: `#익금산입`, `#법인세`, `#계산`)
- **draft → published**: 한 번에 발행 X. 항상 draft로 저장 후 미리보기, 편집, 발행.

## 코드 스타일

- ESLint 룰 따름 (`eslint.config.mjs`)
- Prettier 도입은 보류 (Next.js 기본 ESLint 설정이 충분)
- import 순서: external → internal alias (`@/...`) → relative (`./`, `../`)
