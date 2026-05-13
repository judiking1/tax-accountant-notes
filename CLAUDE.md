# CLAUDE.md

이 파일은 Claude(Claude Code, Claude.ai)가 이 저장소에서 작업할 때 참고하는 컨텍스트입니다.

## 프로젝트: 세무사 저장소 (tax-accountant-notes)

세무사 시험(63회) 공부 노트와 다른 수험생을 위한 공개 자료를 모아두는 개인 블로그.

두 가지 사용자:
1. **Owner**: 본인. 노트 작성, AI 보조 초안 작성, Git push로 발행
2. **Visitors**: 구글 검색으로 글을 찾아 읽는 다른 수험생. SEO 중요

## 현재 아키텍처 (MDX-first)

> 자세한 결정 근거는 [`docs/decisions/002-mdx-first-defer-supabase.md`](docs/decisions/002-mdx-first-defer-supabase.md) 참조.

- **Framework**: Next.js 16+ (App Router, Turbopack) + TypeScript strict
- **Styling**: Tailwind CSS v4 + `@tailwindcss/typography`
- **Content**: `content/posts/*.mdx` (파일명 = slug)
- **렌더링**: `next-mdx-remote-client` + `remark-gfm` + `rehype-slug` + `rehype-katex`
- **Frontmatter 파서**: `gray-matter`
- **데이터 인덱스**: `lib/content.ts` (빌드 타임 파싱)
- **배포**: Vercel
- **인증**: 없음 (git push 권한 = 발행 권한)
- **검색**: 미구현 (글이 쌓이면 Pagefind 검토)

### Next.js 16 주의사항

`AGENTS.md` 참조. 핵심 변경:
- `middleware.ts` → `proxy.ts` (export 함수도 `proxy`로 명명)
- `cookies()`, dynamic route `params` 등 async API (`await` 필수)
- 본 프로젝트는 현재 미들웨어/쿠키 미사용

## 프로젝트 구조

```
app/
  layout.tsx              # 루트 레이아웃 (Nav + Footer)
  page.tsx                # 홈
  posts/
    page.tsx              # 전체 글 목록
    [slug]/page.tsx       # 글 상세
  subjects/[slug]/page.tsx # 과목별 페이지
  tags/
    page.tsx              # 태그 목록
    [slug]/page.tsx       # 태그별 글
  about/page.tsx
  not-found.tsx
  sitemap.ts, robots.ts
  globals.css

components/
  nav.tsx, footer.tsx
  post-card.tsx
  post-content.tsx        # MDX 렌더러 (RSC)

content/
  subjects.ts             # 과목·챕터 정의 (single source of truth)
  tags.ts                 # 태그 사전
  posts/*.mdx             # 실제 글들

lib/
  content.ts              # frontmatter 파싱 + 색인
  db/schema.ts            # FUTURE REFERENCE — Drizzle 스키마 (tsconfig 제외)

docs/
  architecture.md
  conventions.md
  decisions/
    001-stack-choice.md   # 초기 결정 (Supabase 채택)
    002-mdx-first-defer-supabase.md  # 현재 결정 (MDX-first)
```

## 커맨드

```bash
npm run dev      # 로컬 개발 (Turbopack)
npm run build    # 프로덕션 빌드 (SSG)
npm run lint     # ESLint
```

DB 명령어는 현재 없음 (DB 미사용). 미래 마이그레이션 시 `lib/db/schema.ts` 활성화 → `drizzle-kit` 재설치.

## 핵심 컨벤션

### TypeScript & React

- **strict mode** 필수. `any` 금지.
- **Server Component가 기본**. `"use client"`는 정말 필요할 때만.
- 동적 라우트의 `params`는 `Promise<...>` 타입 (Next.js 15+).

### 포스트 frontmatter

```yaml
---
title: 글 제목                   # 필수
subject: 법인세법                # 필수, content/subjects.ts 의 slug
chapter: 익금                   # 선택, 해당 subject의 chapter slug
examType: 1차 | 2차 | 공통       # 선택
taxYearBasis: 2026년 개정 기준    # 권장 (세법은 매년 개정)
difficulty: 1-5                 # 선택
frequency: 1-5                  # 출제 빈도, 선택
tags: [익금산입, 계산, 함정]      # 선택
status: draft | published | archived  # 기본 draft
excerpt: 카드/메타에 보일 한 줄    # 권장
publishedAt: 2026-05-13         # YYYY-MM-DD
updatedAt: 2026-05-13
---
```

- **파일명**: kebab-case + 한글 OK (예: `법인세-익금산입.mdx`)
- **slug**: 파일명에서 `.mdx` 제거
- **status: draft** 는 개발 환경에서만 노출. 프로덕션은 published만 보임.

### 슬러그·디렉토리

- 컴포넌트 파일: `kebab-case.tsx`
- export 이름: `PascalCase`
- 라우트: Next.js 컨벤션 (`page.tsx`, `layout.tsx`, `route.ts`)
- import 순서: external → `@/...` → relative

### 커밋

[Conventional Commits](https://www.conventionalcommits.org/) — `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `content:` (글 작성).

## 중요 제약

- **세법 개정**: 모든 글은 `tax_year_basis`를 명시. 시험 직전 최신값 재확인 권장.
- **저작권**: 기출문제 원문·교재 본문 복제 **절대 금지**. 출처(연도·문번·조문)만 표기.
- **사용자 데이터 없음**: 현재 폼·로그인·댓글 없음.
- **AI 초안**: Claude Code 또는 Claude.ai에서 작성한 초안을 MDX 파일에 직접 붙여넣기. 자동 발행 없음.

## 새 글 작성 워크플로우

1. `content/posts/<slug>.mdx` 생성
2. frontmatter + 본문 작성
3. (선택) `status: draft`로 두고 `npm run dev`로 미리보기
4. 본문 다듬은 후 `status: published`로 변경, `updatedAt` 갱신
5. `git add ... && git commit -m "content: ..."` → `git push`
6. Vercel이 자동 빌드·배포

## 미래 마이그레이션 트리거 (Supabase 도입 재검토)

(ADR 002 회고 트리거)

- 글 200편 이상
- 모바일에서 글 수정 빈도 ↑
- 댓글·구독 기능 필요
- 공동 작성자
- 검색이 정적 인덱스로 부족

발생 시 `lib/db/schema.ts`를 활성화하고 Supabase 도입.

## 도움이 필요하면

- [docs/architecture.md](docs/architecture.md) — 시스템 구조
- [docs/conventions.md](docs/conventions.md) — 코딩 컨벤션
- [docs/decisions/](docs/decisions/) — 의사결정 기록
- [SETUP.md](SETUP.md) — 처음 세팅
