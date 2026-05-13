# 세무사 저장소

세무사 시험(63회) 공부를 정리하는 개인 블로그이자 지식 저장소입니다. 본인의 학습 정리와 더불어, 다른 수험생들도 검색해서 발견할 수 있는 참고 자료를 목표로 합니다.

## 기술 스택 (MDX-first)

- Next.js 16+ (App Router, Turbopack) + TypeScript strict
- Tailwind CSS v4 + @tailwindcss/typography
- MDX (`next-mdx-remote-client` + remark/rehype + KaTeX)
- 콘텐츠는 `content/posts/*.mdx` 파일로 저장 (DB 없음)
- Vercel 배포

> 초기 설계는 Supabase + Drizzle 스택이었으나, MDX-first로 단순화. 이유는 [ADR 002](./docs/decisions/002-mdx-first-defer-supabase.md) 참조.

## 빠른 시작

```bash
npm install
npm run dev
```

http://localhost:3000 으로 접속.

## 명령어

| 명령어 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 (Turbopack) |
| `npm run build` | 프로덕션 빌드 (SSG) |
| `npm run lint` | ESLint |

## 글 추가하기

1. `content/posts/<slug>.mdx` 파일 생성
2. frontmatter (title, subject, chapter, tags, status 등) + 본문 작성
3. `git add . && git commit -m "content: ..." && git push`
4. Vercel이 자동 빌드·배포

frontmatter 스키마는 [CLAUDE.md](./CLAUDE.md) 또는 기존 글 참고.

## 폴더 구조

```
app/         Next.js 라우트
components/  UI 컴포넌트
content/     subjects.ts · tags.ts · posts/*.mdx
lib/         frontmatter 파서, 색인
docs/        설계 문서, 컨벤션, ADR
```

## 배포

[SETUP.md](./SETUP.md) 참조. 요약하면: GitHub push → Vercel "Import Project" → 환경변수 `NEXT_PUBLIC_SITE_URL`만 설정.

## 문서

- [CLAUDE.md](./CLAUDE.md) — Claude 작업용 컨텍스트
- [SETUP.md](./SETUP.md) — 처음 세팅
- [docs/architecture.md](./docs/architecture.md) — 시스템 구조
- [docs/conventions.md](./docs/conventions.md) — 코딩 컨벤션
- [docs/decisions/](./docs/decisions/) — 의사결정 기록 (ADR)

## 라이선스

본인 학습용 프로젝트입니다. 글 인용 시 출처를 표기해주세요.
타인의 저작물(기출문제·교재)은 본 사이트에서 인용하지 않습니다.
