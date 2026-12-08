# 번역 용어집

번역 글 작성 시 일관된 용어 사용을 위한 용어집입니다.

## 일반 규칙

1. **고유명사는 원문 유지**
   - 예: Next.js, React, TypeScript, Turbopack, Vercel

2. **기술 용어는 괄호 안에 원문 병기**
   - 예: 캐싱(Caching), 메모이제이션(Memoization)

3. **한국 개발자 커뮤니티에서 통용되는 표현 우선**
   - 예: "컴포넌트" (O) vs "구성요소" (X)

4. **번역하지 않는 용어**
   - API 이름, 함수명, 설정 키
   - 예: `useEffect`, `getServerSideProps`, `next.config.ts`

## 용어 목록

### 일반 기술 용어

| 원문 | 번역 | 비고 |
|------|------|------|
| Breaking Changes | 주요 변경사항 | 호환성 깨지는 변경 |
| Deprecate | 지원 종료 예정 | deprecated → 더 이상 사용되지 않는 |
| Opt-in | 선택적 활성화 | |
| Opt-out | 선택적 비활성화 | |
| Trade-off | 트레이드오프 | 원문 유지 가능 |
| Migration | 마이그레이션 | |
| Upgrade | 업그레이드 | |
| Dependency | 의존성 | 종속성이 아닌 의존성 사용 (개발자 커뮤니티 표준) |
| Suite | 모음 | evaluation suite → 평가 모음, test suite → 테스트 모음 |
| Nuance | 맥락, 의미, 어감 | 외래어 대신 한국어 표현 사용 |
| Frontend | 프론트엔드 | ❌ 프런트엔드 → ✅ 프론트엔드 (한국 개발자 커뮤니티 통용 표기) |
| Compaction | 압축(compaction) | ❌ 컴팩션 → ✅ 압축 (LLM 대화 이력 요약/압축 맥락) |

### React 관련

| 원문 | 번역 | 비고 |
|------|------|------|
| Component | 컴포넌트 | |
| Server Components | 서버 컴포넌트 | React 18+ |
| Client Components | 클라이언트 컴포넌트 | |
| Hooks | 훅 | |
| Memoization | 메모이제이션 | |
| Re-render | 리렌더링 | |
| State | 상태 | |
| Props | props | 원문 유지 권장 |
| Effect | Effect | useEffect 문맥에서 원문 유지 |
| Suspense | Suspense | 고유명사 |
| Hydration | 하이드레이션 | |

### Next.js 관련

| 원문 | 번역 | 비고 |
|------|------|------|
| App Router | App Router | 고유명사 |
| Pages Router | Pages Router | 고유명사 |
| Routing | 라우팅 | |
| Navigation | 네비게이션 | |
| Prefetch | 프리페치 | |
| Build | 빌드 | |
| Bundler | 번들러 | |
| Fast Refresh | Fast Refresh | 고유명사 |
| Turbopack | Turbopack | 고유명사 |
| Middleware | 미들웨어 | |
| Layout | 레이아웃 | |
| Template | 템플릿 | |
| Loading | 로딩 | |
| Error Boundary | 에러 바운더리 | |
| Streaming | 스트리밍 | |

### 캐싱 관련

| 원문 | 번역 | 비고 |
|------|------|------|
| Cache | 캐시 | |
| Caching | 캐싱 | |
| Revalidate | 재검증 | |
| Revalidation | 재검증 | |
| Stale-While-Revalidate | SWR 패턴 | 또는 원문 유지 |
| Invalidate | 무효화 | |
| TTL (Time To Live) | TTL | 원문 유지 |

### 성능 관련

| 원문 | 번역 | 비고 |
|------|------|------|
| Performance | 성능 | |
| Optimization | 최적화 | |
| Lazy Loading | 지연 로딩 | |
| Code Splitting | 코드 분할 | |
| Tree Shaking | 트리 쉐이킹 | |
| Bundle Size | 번들 크기 | |

### 빌드/배포 관련

| 원문 | 번역 | 비고 |
|------|------|------|
| Development | 개발 | 개발 환경 |
| Production | 프로덕션 | |
| Static Site Generation (SSG) | 정적 사이트 생성 | |
| Server Side Rendering (SSR) | 서버 사이드 렌더링 | |
| Incremental Static Regeneration (ISR) | 증분 정적 재생성 | |
| Partial Pre-Rendering (PPR) | 부분 사전 렌더링 | |
| critical path | 크리티컬 패스(critical path) | CI에서 전체 완료 시간을 좌우하는 잡 경로. 첫 등장 시 병기 후 "크리티컬 패스" |
| shard | 샤드 | 테스트를 나눠 병렬 실행하는 단위 |
| merge queue | 머지 큐 | GitHub merge queue 등 |
| change-detection job | 변경 감지 잡 | 바뀐 경로를 판별해 후속 잡 실행 여부를 정하는 잡 |
| composite action | 컴포짓 액션 | GitHub Actions 용어 |
| sticky disk | 스티키 디스크 | 러너 간 유지되는 디스크 |
| cache marker | 캐시 마커(cache marker) | 첫 등장 시 병기 후 "캐시 마커" |
| setup | 준비 작업 | 잡 본 작업 전의 체크아웃, 설치, DB 준비 등. 한 문서 내 통일 |
| runner time / machine time / runner-minutes | 러너 시간 / 머신 시간 / 러너 사용 시간 | 세 개념을 구분해 번역. PR 대기 시간(벽시계)과 별개로 비용에 비례하는 누적 사용량 |
| tail latency | 꼬리 지연(tail latency) | 첫 등장 시 병기 후 "꼬리 지연" |

### 의역 및 문체 관련 용어

| 원문 | 번역 | 비고 |
|------|------|------|
| compelling | 혹할 만한 / 설득력 있는 | 맥락에 따라 선택 |
| honeymoon period | 달콤한 시간 | 관용구로 번역 |
| prescriptive | 정해진 / 명시적인 | 기술 문맥에서 주로 "정해진" |
| risk averse | 보수적인 / 리스크를 꺼리는 | 문맥에 따라 선택 |
| convention-over-configuration | 관례 우선 | 원문 유지 가능 |
| brute force (migration context) | 전면 전환 / 한 번에 밀어붙이기 | 마이그레이션 맥락 |
| framework magic | 프레임워크가 뒤에서 부리는 '마법' / 암묵적 동작 | 음차 "프레임워크 매직" 지양 |
| sponsor | 후원 | 외래어 "스폰서"보다 한국어 선호 |
| war room | 워룸(war room) | 긴급 대응 상황실, 원문 병기 |
| dogfood | 직접 사용해보다 / 도그푸딩 | 내부 실사용 |
| bet (strategic context) | 승부수 | 전략적 베팅 의미; "도박"(도박장·중독 어감) 지양. 한 문서 내 일관 적용 |
| escape hatch | 탈출구 | 시스템 우회 수단 |
| styling pass | 스타일을 입히는 과정 | 음차 "패스" 지양 |
| opinionated convention | 저희 나름의 방침 | 저자 voice와 연결; 뒤의 "the opinion"→"방침"으로 연결 유지 |
| way around (something) | 빠져나갈 구멍 / 우회로 | "돌아갈 길"(되돌아가는 길 오독) 지양 |
| myth | 오해 | "통념"은 부정적 함의가 약해 지양. 한 문서 내 일관 적용 |

### 프레임워크/라이브러리

| 원문 | 번역 | 비고 |
|------|------|------|
| Tanstack Start | Tanstack Start | 프레임워크명 (한글화 불필요) |
| Deno Fresh | Deno Fresh | 프레임워크명 (한글화 불필요) |
| React Router | React Router | 프레임워크명 (한글화 불필요) |
| Remix | Remix | 프레임워크명 (한글화 불필요) |
| StyleX | StyleX | Meta 컴파일타임 타입 안전 스타일링, 원문 유지 |

### 고급 기술 용어

| 원문 | 번역 | 비고 |
|------|------|------|
| Deduplication | 중복 제거 | Layout deduplication |
| Agentic | 에이전트 기반 / 에이전틱 | AI 에이전트 관련 |
| Sub-agent | 서브에이전트 | |
| Context Engineering | 컨텍스트 엔지니어링 | |
| Read-your-writes | read-your-writes | 원문 유지 권장 |
| Stale-While-Revalidate | SWR 동작 / stale-while-revalidate | |
| Worktree | 워크트리 | Git 관련 |
| Headless | 헤드리스 | |
| Non-deterministic | 비결정적인 | |
| Skill | 스킬 | Claude Skills 문맥 |
| Frontmatter | frontmatter | YAML frontmatter |
| Workflow | 워크플로우 | 작업 흐름 |
| Instruction | 지시사항 | Skill.md의 내용 |
| Content Negotiation | 콘텐츠 협상 | HTTP 표준 메커니즘 |
| Changelog | 변경 내역 | 버전 기록 |
| Nitro | Nitro | 서버 레이어, 원문 유지 |
| Fastly | Fastly | CDN/엣지, 원문 유지 |
| content-hashed chunk | 콘텐츠 해시 청크 | Vite 에셋 모델 |
| ecosystem | 에코시스템 | "생태계"도 통용 (문맥에 따라 선택) |
| polymorphic | 다형적(polymorphic) | 괄호 병기 |
| design token | 디자인 토큰 | |
| light-dark() | light-dark() | CSS 네이티브 함수, 원문 유지 |
| Box (Orbit) | Box | Orbit의 polymorphic primitive, 원문 유지 |
| time to safe merge | 안전한 머지까지 걸리는 시간(time to safe merge) | 저자 고유 지표 프레임, 첫 등장 시 괄호 병기 후 축약 가능 |
| vibe coding / vibe coder | 바이브 코딩 / 바이브 코더 | 한국 개발자 커뮤니티 통용 표기 |
| contributor poker | 컨트리뷰터 포커(contributor poker) | Kelley의 code review 비유, 괄호 병기 + 필요 시 함축 풀어쓰기 |
| unhobbling | 발목 풀어주기 (Unhobbling) | AI 능력론 은어. 모델에 걸린 인위적 제약을 제거해 원래 역량을 발휘하게 함. 헤딩에서 첫 등장 시 영문 병기, 이후 "족쇄/제약을 풀다"로 서술 |
| progressive disclosure | 점진적 공개 | 첫 등장 시 괄호 병기(progressive disclosure) 후 이후 축약 |
| deferred loading | 지연 로딩 (deferred loading) | Lazy Loading("지연 로딩")과 구분이 필요할 때 괄호 병기 |
| rubric | 루브릭 (rubric) | 평가 기준표. 첫 등장 시 병기 후 "루브릭" |
| agent harness | 에이전트 하네스 (agent harness) | 프로젝트 문서에서도 "하네스" 표기 사용 |
| prefill | 프리필(prefill) | LLM 추론 1단계(입력 읽기). 첫 등장 시 병기 후 축약 |
| decode | 디코드(decode) | LLM 추론 2단계(출력 생성). 첫 등장 시 병기 후 축약 |
| effort level | effort 레벨 | Claude Code 고유 개념, 부분 음차 |
| thinking tokens | 생각(thinking) 토큰 | 첫 등장 시 병기 후 "생각 토큰" |
| quiet flag | quiet 플래그 | 출력 억제 플래그. 한 문서 내 표기 통일 |
| bust the cache | 캐시를 깨뜨리다 | 능동 주체가 있는 문맥. "캐시를 날리다"는 무주체 서술에만 |

### SDLC·거버넌스 관련

| 원문 | 번역 | 비고 |
|------|------|------|
| Build (SDLC 단계 이름) | 구현 | 사용자 확정. 빌드 산출물·빌드 명령 같은 일반적 build는 "빌드"(위 Next.js 표). 일괄 치환 금지, 출현마다 판단 |
| play | 플레이 | |
| stage | 단계 | step과 구분 |
| step | 걸음 / 절차 | stage("단계")와 겹치지 않게 선택. 둘 다 "단계"로 옮기면 뜻이 뭉개짐 |
| control band | 관리 범위(control band) | 첫 등장 시 병기 |
| approval gate | 승인 게이트 | |
| artifact | 산출물 | |
| audit trail | 감사 추적(audit trail) | 첫 등장 시 병기 |
| source of truth | 단일 진실 공급원(source of truth) | 첫 등장 시 병기 |
| system of record | 기록의 원천(system of record) | 첫 등장 시 병기 |
| managed settings | 관리형 설정 | |
| managed-only keys | 관리형 설정 전용 키 | "관리자 전용"은 오역 |
| evals | 평가 | |
| plan mode | 플랜 모드 | |
| 교차 참조 | N단계: 이름 | 예: 3단계: 구현 |
| Traditional / AI-native | 기존 방식 / AI 네이티브 | 비교 표 머리글 |
| Getting started | 시작하기 | 라벨 |
| Prerequisites | 전제 조건 | 라벨 |
| How to run it | 실행 방법 | 라벨. 반복 소제목은 h4 대신 굵은 라벨 |
| How to measure it | 측정 방법 | 라벨 |
| Leading / Lagging indicator | 선행 지표 / 후행 지표 | |
| Sidebar | 사이드바 | |
| Worked example | 실제 예시 | |

> hooks(훅), skills(스킬), subagent(서브에이전트), worktree(워크트리), headless(헤드리스)는 위 표에 이미 있어 중복 추가하지 않음.

---

## 업데이트 기록

| 날짜 | 변경 내용 |
|------|----------|
| 2025-12-18 | 초기 용어집 생성 |
| 2026-02-06 | "dependency" → "의존성"으로 변경 (한국 개발자 커뮤니티 표준) |
| 2026-02-07 | "suite" → "모음", "nuance" → "맥락/의미/어감" 추가 (외래어→한국어 선호) |
| 2026-02-11 | "Content Negotiation" → "콘텐츠 협상", "Changelog" → "변경 내역" 추가 |
| 2026-02-20 | 의역 관련 용어 추가 ("compelling", "honeymoon period", "prescriptive", "risk averse" 등), 프레임워크 용어 추가 ("Tanstack Start", "Deno Fresh" 등) |
| 2026-06-15 | Railway 번역 승인: framework magic, sponsor, war room, dogfood, Nitro, Fastly, content-hashed chunk, ecosystem 추가 |
| 2026-06-30 | LLM safe design system 번역 승인: bet→승부수, escape hatch→탈출구, styling pass, opinionated convention, way around, polymorphic, design token, light-dark(), Box (Orbit), StyleX 추가 |
| 2026-07-03 | Vibe Coder vs Software Engineer 번역 승인: time to safe merge, vibe coding/vibe coder, contributor poker 추가 |
| 2026-07-27 | Claude 5세대 컨텍스트 엔지니어링 번역 승인: unhobbling(발목 풀어주기), progressive disclosure(점진적 공개), deferred loading(지연 로딩), rubric(루브릭), agent harness(에이전트 하네스), myth→오해 추가. Context Engineering은 기존 등재 항목과 중복 확인되어 스킵 |
| 2026-08-22 | Maximizing Claude Code sessions 번역 승인: prefill(프리필), decode(디코드), effort level(effort 레벨), thinking tokens(생각 토큰), quiet flag(quiet 플래그), bust the cache(캐시를 깨뜨리다) 추가 |
| 2026-10-03 | Linear CI 병목 개선기 번역 승인 후 사용자 반영 요청: critical path, shard, merge queue, change-detection job, composite action, sticky disk, cache marker, setup(준비 작업), runner time/machine time/runner-minutes, tail latency 추가 (빌드/배포 관련). 기존 항목과 중복 없음 |
| 2026-10-11 | AI 네이티브 SDLC 플레이북 번역 승인: Build(SDLC 단계)→구현, play, stage/step 구분, control band, approval gate, artifact, audit trail, source of truth, system of record, managed settings/managed-only keys, evals, plan mode, "N단계: 이름" 교차 참조, 라벨 번역(Traditional/AI-native, Getting started, Prerequisites, How to run/measure it, Leading/Lagging indicator, Sidebar, Worked example) 추가. hooks·skills·subagent·worktree·headless는 기존 항목과 중복이라 스킵 |

---

**참고**: 새로운 용어 추가 시 이 파일을 업데이트해주세요.
