---
title: "윤창식"
description: "현업에서 AI 개발 워크플로우를 만들고 기업에서 생성형 AI와 에이전트 실무 교육을 진행하는 프론트엔드 개발자 윤창식입니다."
modDatetime: 2026-12-15
---

# 자랑하고 싶은 개발자, 윤창식입니다.

현업에서 AI 개발 워크플로우와 자동화 도구를 직접 설계해 쓰면서 기업 임직원에게 생성형 AI와 에이전트 실무를 가르치는 프론트엔드 개발자입니다.

| 항목         | 링크                                                                          |
| ------------ | ----------------------------------------------------------------------------- |
| **Email**    | [wise@caesiumy.dev](mailto:wise@caesiumy.dev)                                 |
| **GitHub**   | [github.com/caesiumy](https://github.com/caesiumy)                            |
| **LinkedIn** | [linkedin.com/in/chang-sik-yoon](https://www.linkedin.com/in/chang-sik-yoon/) |
| **Blog**     | [caesiumy.dev](https://caesiumy.dev/)                                         |

---

## AI-Native Development

- **멀티 에이전트 번역 파이프라인**: 단일 프롬프트 번역은 시도할 때마다 품질이 흔들렸습니다. 번역, 한국어 품질 검토, 원문 충실도 검증을 전담 에이전트로 나누고 단계별 승인 게이트를 두어 일정한 품질이 나오도록 재구성했습니다. ([관련 글](https://caesiumy.dev/posts/ai/ai-translation-orchestration))
- **MCP 기반 개발 환경 통합**: 디자인을 화면 코드로 옮기고 이슈를 PR로 잇는 반복 작업에 시간이 자주 샜습니다. Figma, Linear, Chrome DevTools를 MCP로 연동하고 사람이 판단할 지점에만 승인 게이트를 남겨 반복 수작업을 줄였습니다. ([Figma 연동](https://caesiumy.dev/posts/ai/mcp-figma-ui-generation) | [이슈→PR](https://caesiumy.dev/posts/ai/linear-mcp-slack-ticket-automation))
- **E2E 자동화 스킬(e2e-flow-skill)**: QA 전담 인력이 없어 E2E 테스트 도입이 계속 미뤄졌습니다. 자연어 시나리오 생성과 실패 로그(trace) 기반 자가 복구를 스킬로 묶어 외주 API 이관 검증에 실제 투입했습니다. ([GitHub](https://github.com/CaesiumY/e2e-flow-skill))
- **오픈소스 Claude Code 알림 플러그인(dding-dong)**: 여러 세션을 동시에 돌릴 때 작업 완료와 입력 요청 시점을 놓치지 않도록 크로스 플랫폼(macOS, Linux, WSL) 훅과 TTS 알림을 묶고 마켓플레이스, 설치 스킬, 랜딩 페이지와 함께 배포했습니다. ([랜딩](https://caesiumy.dev/dding-dong/) | [GitHub](https://github.com/CaesiumY/dding-dong))

---

## 주요 개발 경험

### 한국기술마켓 <a class="text-sm text-gray-500 dark:text-gray-400" href="https://kotechmarket.com/">kotechmarket.com</a> <span class="text-sm text-gray-500 dark:text-gray-400">|</span> <a class="text-sm text-gray-500 dark:text-gray-400" href="https://kotechhub.com/">kotechhub.com</a>

**프리랜서 | 유저 페이지, 관리자 페이지 프론트엔드 개발 (2024.05 ~ 2026.05, 2년)**

유저와 관리자 앱 전반의 개발과 공통 구조 설계를 맡아 고객마다 디자인과 기능이 다른 다중 브랜드 앱을 운영했습니다.

- **모노레포 아키텍처와 공통화 경계(Turborepo, FSD)**: 유저 모노레포(8+ 앱), 관리자, 대시보드 3개 레포에 중복되던 인증, 공통 UI, 테스트를 Core 패키지로 모으고 브랜드별 스타일은 앱 토큰 오버라이드로 분리했습니다. 재사용 E2E 모듈로 검증 범위를 넓혀 공통 수정 1회가 8+ 앱에 일괄 반영되게 만들고 신규 앱 셋업 시간을 줄였습니다.
- **API 클라이언트 마이그레이션(Orval)**: 수기로 맞추던 Swagger 타입을 엔드포인트 단위의 자동 생성, 호환성 대조, 테스트 검증(Vitest, RTL, Playwright) 루프로 옮겨 운영 중단 없이 약 100개 엔드포인트의 점진적인 마이그레이션을 진행했고 신규 연동은 명령어 1회로 대체했습니다.
- **스펙 인터뷰와 티켓 자동 실행**: 인터뷰로 요구사항 스펙을 정리해 작업 티켓으로 분류해 올리면 등록된 티켓에 맞춰 후속 개발이 자동으로 이어지는 워크플로우를 정착시켰습니다.
- **AI 기반 디자인 시스템 파이프라인**: Figma 노드를 단일 원본(SSOT) JSON으로 매핑해 Storybook과 디자인 토큰 생성을 자동화하고 정적 검사와 Playwright MCP 화면 확인을 거치는 검수 흐름을 세웠습니다. 공통 구조 재사용과 결합해 예상 3개월이던 신규 앱 구축을 3주에 마치고 신규 브랜드 출시 공수도 3주에서 3일로 줄였습니다.
- **위젯 단위 오류 격리**: Suspensive와 ErrorBoundary를 개별 위젯에 적용해 일부 API가 실패해도 해당 영역만 오류 화면으로 전환되게 하고 화면마다 수기로 달던 로딩과 에러 분기 코드를 걷어냈습니다.

### 교육 지원 플랫폼 <a class="text-sm text-gray-500 dark:text-gray-400" href="https://www.chungbook-e.com/">chungbook-e.com</a>

**프리랜서 | 유저 및 관리자 페이지 프론트엔드 개발 (2025.05 ~ 2026.01, 8개월)**

- **선제 스키마 기반 개발 파이프라인**: MSW로 API 스키마를 먼저 정의해 모킹하고 Orval과 TanStack Query 코드를 자동 생성해 백엔드 구현 대기 없이 개발한 뒤 유지보수까지 8개월 계약을 완수했습니다.
- **Linear 기반 진행도 공유**: 이슈 트래커에 MCP로 AI 티켓 관리를 연결하고 클라이언트가 로드맵에서 진행 상황을 직접 확인하게 해 반복 문의를 줄였습니다.
- **근거 기반 기술 조율**: ID 타입 논의에서 식별자의 도메인 의미와 JavaScript 정수 표현 한계를 짚어 데이터 손실 위험을 사전에 막았습니다.

### [KC Softmax(현 ML2)](https://www.kc-ml2.com/) <span class="text-sm text-gray-500 dark:text-gray-400">반도체 기업 AI 연구 조직</span>

**프론트엔드 엔지니어 (2022.03 ~ 2023.09, 1년 6개월)**

- **실시간 데이터 계약 단일화(gRPC, Protobuf)**: 프론트엔드와 백엔드가 각자 관리하던 바이너리 매핑을 Protobuf 스키마로 정의하고 S3와 CDN을 단일 공급원으로 두어 빌드 전 최신 스키마를 자동 동기화하게 만들었습니다.
- **실시간 상태관리 최적화**: 프레임마다 갱신되는 시뮬레이터 React HUD에서 Redux Toolkit 슬라이스를 갱신 주기 기준으로 분리해 비실시간 영역의 불필요한 리렌더를 없앴습니다.
- **번들러와 컴포넌트 전환**: craco로 덮어쓰던 비표준 CRA 환경을 Vite로 옮겨 개발 서버 시작과 빌드 시간을 줄이고 클래스형 컴포넌트를 함수형으로 전환했습니다.
- **다국어 리소스 배포 분리**: 레포 안에 묶여 있던 번역 파일을 S3와 CDN으로 분리해 비개발자도 개발자 배포 없이 문구를 즉시 반영할 수 있게 개선했습니다.
- **공통 컴포넌트와 협업 규칙 정착**: MUI 토큰 기반 공통 컴포넌트와 React Hook Form, Zod 폼 규칙을 통일하고 GitHub PR 템플릿과 필수 리뷰어 제도로 코드 리뷰 문화를 도입했습니다.
- **Notion API 사내 블로그**: 비개발자가 직접 글을 등록하고 수정할 수 있도록 Notion API CMS와 빌드 단계 이미지 최적화를 적용한 사내 블로그를 만들었습니다.

프리랜서 프로젝트는 일부 재직 및 교육 활동 기간과 병행했습니다.

---

## 오픈소스와 개인 프로젝트

### [ko-design-md](https://www.getdesign.kr/) (2026.05 ~ )

- LLM에 브랜드 디자인 언어를 매번 새로 설명하는 번거로움을 줄이려고 한국 주요 서비스의 디자인 규칙을 출처가 달린 `DESIGN.md` 한 장으로 표준화해 복사 한 번으로 주입하는 오픈 카탈로그로 묶었습니다. ([GitHub](https://github.com/CaesiumY/ko-design-md))

### [rocky-skills](https://github.com/CaesiumY/rocky-skills) (2026.05)

- LLM의 장황한 응답을 결과 우선의 압축 문체로 제어해 출력 토큰을 평균 54% 줄이고 Claude Code, Codex, Cursor, Gemini CLI 등 6개 에이전트 플랫폼을 지원하는 오픈소스 스킬 모음입니다. ([관련 글](https://caesiumy.dev/posts/ai/rocky-skills-output-token-optimization))

### [agents-md-optimizer](https://github.com/CaesiumY/agents-md-optimizer) & [harness-optimizer](https://github.com/CaesiumY/harness-optimizer) (2026.03)

- 에이전트 지침 문서(`AGENTS.md`, `CLAUDE.md`)에서 코드만 읽어도 알 수 있는 군더더기를 덜어내는 최적화 스킬과 멀티 에이전트 제어 구조(하네스)를 8가지 설계 원칙으로 진단하는 스킬입니다.

### [caesiumy.dev](https://caesiumy.dev/) (2019 ~ )

- Astro 기반 정적 기술 블로그입니다. 의존성 감사, 린트, 문서와 에셋 무결성 검사, 빌드, E2E 테스트를 단일 GitHub Actions 머지 게이트로 묶어 자동 배포하며 에이전트가 읽기 좋은 `llms.txt`와 원본 마크다운(`.md`) 경로를 함께 제공합니다.

[더 많은 프로젝트 보기 →](https://caesiumy.dev/projects)

---

## 교육과 지식 공유

### 강의 가능 주제

- **생성형 AI 리터러시와 직군별 실무 활용**: 비개발 직군부터 리더까지 프롬프트 설계, 리서치, 보고서와 기획 문서 작성에 AI를 바로 쓰는 업무 기본기
- **코딩 에이전트와 바이브 코딩 실습**: Claude Code 등 에이전트 도구로 업무 자동화를 설계하고 코딩 경험 없이도 대화로 실무 도구를 직접 만들어 보는 실습
- **LLM 기반 지식 베이스 구축과 문서 자동화**: 흩어진 업무 자료와 노트를 AI가 읽고 축적하는 지식 베이스(LLM Wiki 등)로 구조화하고 반복 문서 작업을 자동화하는 워크플로우

### 주요 출강 및 교육 이력

- **기업 및 기관 AI 실무 교육** (2026 ~ ): 임원, 리더, 개발자와 비개발 실무자를 대상으로 생성형 AI, Claude Code, 바이브 코딩 교육을 진행합니다.
  - **전자와 모빌리티**: 삼성전자, 삼성디스플레이, 삼성인력개발원, 현대자동차, 기아, 42dot
  - **금융과 플랫폼**: 삼성증권, 삼성선물, 카카오페이, KB국민카드
  - **제조, 유통, 바이오**: 포스코, 삼성바이오로직스, (주)GS, 신세계 외 다수 기업
  - **대학**: 고려대학교, 가톨릭대학교
- **[한양대학교] AI 활용 프로그래밍 정규 교과목 VOD 강의 제작** (2026)
  - 14주차 분량 강의 슬라이드를 AI 파이프라인(디자인 시스템, 요구사항 문서(PRD) 기반 구조화, 스크린샷 시각 검증)으로 제작하고 촬영해 납품했습니다. ([관련 글](https://caesiumy.dev/posts/ai/ai-playwright-slide-generation-system))
- **[오즈코딩스쿨] 프론트엔드 주강사** (2025.12 ~ 2026.06, 6개월): 실시간 정규 세션과 AI, GitHub 특강을 진행했습니다.
- **[팀스파르타 내일배움캠프](https://nbcamp.spartaclub.kr/) 리액트 트랙 튜터** (2023.12 ~ 2025.05, 1년 6개월)
  - 맞춤형 클래스를 맡아 라이브 강의를 80회 이상 진행하고 AI가 코드베이스를 분석해 피드백을 남기는 과제 자동 리뷰 파이프라인을 만들었습니다. 수강생 노션 페이지 구조(전 트랙 표준 템플릿 채택)와 최신 커리큘럼, 인턴십 과제를 설계하고 집필했습니다.
- **[프로그래머스] Next.js & Notion API 라이브 코딩 강사** (2022 ~ 2023, 8개월)

### 출판과 서적 검수

- **역서**: 『[자바스크립트 + 리액트 디자인 패턴](https://www.yes24.com/Product/Goods/129374961)』 (한빛미디어, 2023 ~ 2024)
- **베타 리더**: 『[모두의 깃 & 깃허브](https://www.yes24.com/Product/Goods/110795446)』, 『[혼자 공부하는 컴퓨터 구조 + 운영체제](https://www.yes24.com/Product/Goods/111378840)』 등 기술 서적 검수 참여

### 커뮤니티

- OpenAI Startup Meetup Seoul 스태프 (2026.04), 소문난 주니어 콘퍼런스 운영진 (2023), 파이콘 자원봉사자 (2023)
- [내공식탁] [프론트엔드 개발자 직무 멘토링](https://linkareer.com/activity/98159) (2022)

---

## 강의 및 교육 문의

기업과 기관 대상 생성형 AI 실무, 에이전트 활용, 바이브 코딩 강의와 워크숍 문의는 이메일([wise@caesiumy.dev](mailto:wise@caesiumy.dev))로 보내 주세요.

메일에 **교육 대상과 직군**, **예상 인원**, **희망 일정**, **다루고 싶은 주제**를 함께 적어 주시면 조직 상황에 맞는 구성으로 빠르게 회신드리겠습니다.
