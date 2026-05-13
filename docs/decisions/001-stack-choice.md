# ADR 001: 기술 스택 선택

- **상태**: Accepted
- **날짜**: 2026-05-05

## 컨텍스트

세무사 시험 공부를 정리하는 개인 블로그/지식 저장소를 만들려고 한다. 요구사항:

1. 본인이 직접 CRUD (velog 같은 인터랙션)
2. 수시로 들어가서 수정/검색 가능
3. Claude에게 위임해서 글 초안 받을 수 있는 워크플로우
4. SEO 잘 되어 다른 수험생도 검색으로 찾을 수 있음
5. 세법 개정 이력 추적 (언제 어떻게 바뀌었는지)
6. 띄엄띄엄 사용해도 문제 없어야 함 (몇 주 공백 가능)

## 검토한 옵션

### 데이터베이스

**Supabase Postgres** (선택)
- 장점: Auth + DB + Storage 통합, Postgres 풍부한 기능, Drizzle 호환
- 단점: 무료 티어가 7일 미사용 시 일시정지

**Turso (libSQL/SQLite)**
- 장점: 휴면 없음, 무료 티어 매우 후함, 엣지 복제
- 단점: Auth/Storage 별도 구성 필요, SQLite 한계 (복잡한 쿼리)

**Cloudflare D1**
- 장점: 휴면 없음, Cloudflare 생태계 통합
- 단점: 베타 단계, 마이그레이션 도구 미숙

### 프레임워크

**Next.js (App Router)** (선택)
- 장점: SSR/ISR/SSG 자유 조합, SEO 최강, Vercel과 통합
- 대안 Remix/Astro: 검토했으나 Next.js가 가장 표준적

## 결정

**Stack**: Next.js 15 + Supabase (Postgres + Auth + Storage) + Drizzle ORM + Vercel

### Supabase를 선택한 이유

Turso가 기술적으로 더 우아한 선택일 수 있지만, 다음 이유로 Supabase를 채택:

1. **통합성**: Auth + DB + Storage가 한 콘솔에서 관리됨. 사이드 프로젝트의 인지 부하 최소화.
2. **휴면 문제는 운영 가능**: 본인이 운영 중인 사이트라 주 1회 접속은 자연스러움. 필요 시 GitHub Actions cron으로 keep-alive ping 5분이면 세팅 가능.
3. **Postgres의 풍부함**: 풀텍스트 검색, JSON 연산, 트리거 등 나중에 활용 여지 많음.
4. **본질에 집중**: 본인이 "추가 고려사항이 본질을 흐린다"고 명시했음. 통합된 스택이 학습 시간을 더 보호함.

## 결과

- 월 비용 $0 시작 가능
- 글 100~200개 수준에서는 무료 티어 안에서 운영
- 휴면 문제는 사이트가 정상 운영되면 자연스럽게 해소
- 트래픽 폭증 시 Pro 플랜($25/월)로 점프 — 결정 시점은 무료 한도 초과 시

## 회고 트리거

다음 중 하나 발생 시 이 결정 재검토:

- DB egress가 무료 한도 초과
- 휴면 정책으로 실제 가용성 문제 발생
- 검색 기능이 Postgres만으로 부족
- 글 500개 이상으로 늘어나 다른 아키텍처가 더 적합

## 관련 문서

- [`docs/architecture.md`](../architecture.md) — 현재 시스템 구조
- [SETUP.md](../../SETUP.md) — 세팅 가이드
