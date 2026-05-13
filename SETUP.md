# SETUP.md

처음 세팅하실 때 따라 하시면 되는 가이드입니다. 순서대로 진행하세요.

> 이 문서는 MDX-first 아키텍처(ADR 002) 기준으로 작성되었습니다. 초기 Supabase 기반 가이드와는 다릅니다.

---

## 1. 의존성 설치

```bash
npm install
```

## 2. 환경변수

루트에 `.env.local` 파일을 만드세요.

```bash
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

이게 끝입니다. DB도, OAuth도, API 키도 없습니다.

배포 후에는 프로덕션 URL로 변경하세요.

## 3. 개발 서버 실행

```bash
npm run dev
```

http://localhost:3000 으로 접속.

## 4. 첫 글 작성

`content/posts/<slug>.mdx` 파일을 만들고 다음 형식으로 작성:

```mdx
---
title: 글 제목
subject: 법인세법
chapter: 익금
examType: 공통
taxYearBasis: 2026년 개정 기준
status: published
publishedAt: 2026-05-13
updatedAt: 2026-05-13
excerpt: 한 줄 요약
tags: [법인세, 익금산입, 계산]
---

## 본문 시작

여기에 MDX로 작성. GFM 표, KaTeX 수식 모두 지원.
```

- 파일명이 곧 URL slug (한글 OK)
- `subject` 값은 [`content/subjects.ts`](./content/subjects.ts)의 slug
- `tags`는 자유롭게 — 설명은 [`content/tags.ts`](./content/tags.ts)에 등록 가능

## 5. 빌드 검증

```bash
npm run build
```

## 6. Git 커밋 & 푸시

```bash
git add .
git commit -m "chore: initial setup"
git push
```

## 7. Vercel 배포

1. https://vercel.com → Add New Project → Import GitHub repo (`tax-accountant-notes`)
2. Framework Preset: **Next.js** (자동 감지됨)
3. Environment Variables:
   - `NEXT_PUBLIC_SITE_URL` = 배포 후 받게 될 URL (`https://<your-project>.vercel.app` 또는 커스텀 도메인)
4. Deploy

배포 완료 후 환경변수 `NEXT_PUBLIC_SITE_URL`을 실제 URL로 업데이트하고 재배포하면, sitemap·OG 메타 등이 올바른 도메인을 사용합니다.

## 8. (선택) 커스텀 도메인

Vercel 프로젝트 → Settings → Domains 에서 도메인 추가.
DNS A 레코드를 Vercel이 안내하는 IP로 설정.

## 9. (선택) Google Search Console

배포된 사이트를 https://search.google.com/search-console 에 등록하면 색인 상태와 검색 트래픽을 볼 수 있습니다.

`/sitemap.xml`이 자동 생성되므로 Search Console에 사이트맵 URL 제출.

## 그 외

### 새 글 워크플로우

1. `content/posts/<slug>.mdx` 생성
2. `npm run dev`로 로컬 미리보기
3. 발행 준비되면 `status: published`로 변경
4. `git add . && git commit -m "content: ..." && git push`
5. Vercel이 자동 빌드·배포 (보통 1~2분)

### 과목·챕터·태그 추가

- 새 챕터: [`content/subjects.ts`](./content/subjects.ts)에 추가
- 새 태그 설명: [`content/tags.ts`](./content/tags.ts)에 추가 (등록 안 해도 글에서 태그 사용은 가능)

### 막히면

- 빌드 실패: `npm run lint`로 ESLint 에러 먼저 확인
- 글이 안 보임: `status: draft`인지 확인 (프로덕션은 published만 노출)
- 한글 slug 인코딩 문제: URL 인코딩은 자동, 파일명만 정확히
