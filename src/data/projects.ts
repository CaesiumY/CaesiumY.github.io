export interface Project {
  title: string;
  description: string;
  githubUrl?: string;
  liveUrl?: string;
  ogImage?: string;
  techStack: string[];
  date: Date;
  featured?: boolean;
  category?: "outsourced" | "side" | "personal";
}

export const projects: Project[] = [
  // 외주 프로젝트
  {
    title: "교육 지원 플랫폼",
    description:
      "AI-Native 워크플로우 기반 교육 지원 서비스. MSW 선제 스키마로 백엔드 의존성을 제거해 예상 개발 공수 2개월 → 1개월 단축.",
    liveUrl: "https://www.chungbook-e.com/",
    ogImage: "/projects/chungbooke.webp",
    techStack: [
      "Next.js",
      "TypeScript",
      "MSW",
      "Orval",
      "TanStack Query",
      "AI Agents",
    ],
    date: new Date("2025-05-01"),
    featured: true,
    category: "outsourced",
  },
  {
    title: "한국 기술 마켓",
    description:
      "Turborepo 기반 모노레포로 다중 브랜드 서비스 운영. AI 디자인 시스템 자동화로 신규 브랜드 출시를 3주 → 3일로 단축하고, API 클라이언트를 엔드포인트 단위 테스트 검증과 함께 점진 이관.",
    liveUrl: "https://kotechmarket.com/",
    techStack: [
      "Next.js",
      "TypeScript",
      "Turborepo",
      "FSD",
      "Orval",
      "Storybook",
    ],
    date: new Date("2024-05-01"),
    featured: true,
    category: "outsourced",
  },
  // 개인 블로그
  {
    title: "CaesiumY Blog",
    description:
      "Astro 기반 정적 기술 블로그. 멀티 에이전트 번역 파이프라인, 에이전트용 llms.txt와 원본 마크다운(.md) 경로, GitHub Actions 단일 머지 게이트(린트, 무결성 검사, 빌드, Playwright E2E)를 갖춰 운영한다.",
    githubUrl: "https://github.com/CaesiumY/CaesiumY.github.io",
    liveUrl: "https://caesiumy.dev",
    techStack: ["Astro", "TypeScript", "TailwindCSS", "Playwright"],
    date: new Date("2025-12-01"),
    featured: true,
    category: "personal",
  },
  {
    title: "claude-interview-agents",
    description:
      "프론트엔드 이직 전 과정(이력서 리뷰, 기술 면접 질문지 생성, 임원 모의면접, 포트폴리오 작성, 오퍼 협상)을 8개 커맨드와 9개 전담 에이전트로 다루는 Claude Code 플러그인. 기술 평가자와 커뮤니케이션 평가자가 독립 채점한 뒤 조율자가 종합하는 3단 구조로 단일 모델의 편향을 줄였다.",
    githubUrl: "https://github.com/CaesiumY/claude-interview-agents",
    techStack: ["Claude Code", "Plugin", "Subagents", "Skill"],
    date: new Date("2025-12-29"),
    featured: true,
    category: "personal",
  },
  {
    title: "dding-dong",
    description:
      "Claude Code 알림 플러그인. 작업 완료·에러·입력 요청 시 사운드 및 OS 알림 제공. AI 음성 합성(TTS) 커스텀 팩 지원.",
    githubUrl: "https://github.com/CaesiumY/dding-dong",
    liveUrl: "https://caesiumy.dev/dding-dong/",
    techStack: ["Claude Code", "Plugin", "Astro", "TTS"],
    date: new Date("2026-02-28"),
    featured: true,
    category: "personal",
  },
  {
    title: "e2e-flow-skill",
    description:
      "QA 인력 없는 프론트엔드 팀을 위한 E2E 자동화 스킬. 자연어 시나리오로 Playwright 테스트를 생성하고, 실패 trace를 UI 변경·테스트 버그·앱 버그·환경 이슈 4종으로 분류해 자가 복구하는 4단계 파이프라인.",
    githubUrl: "https://github.com/CaesiumY/e2e-flow-skill",
    techStack: ["Playwright", "TypeScript", "Claude Code", "Skill"],
    date: new Date("2026-05-25"),
    featured: true,
    category: "personal",
  },
  {
    title: "agents-md-optimizer",
    description:
      "AI 에이전트 컨텍스트 파일(CLAUDE.md 등)을 agents-md 방법론으로 최적화하는 스킬. 발견 가능성 필터와 8가지 Gotcha 마이닝으로 에이전트 성능 향상.",
    githubUrl: "https://github.com/CaesiumY/agents-md-optimizer",
    techStack: ["JavaScript", "Claude Code", "Skill"],
    date: new Date("2026-03-01"),
    featured: true,
    category: "personal",
  },
  {
    title: "harness-optimizer",
    description:
      "Anthropic의 하네스 설계 원칙 8가지를 기반으로 멀티 에이전트 아키텍처를 평가·개선하는 Claude Code 스킬. 0~100점 건강도 진단 제공.",
    githubUrl: "https://github.com/CaesiumY/harness-optimizer",
    techStack: ["JavaScript", "Claude Code", "Skill"],
    date: new Date("2026-03-01"),
    featured: true,
    category: "personal",
  },
  {
    title: "cc-youtube-sub",
    description:
      "YouTube 영상 자막을 Claude Code CLI로 실시간 번역해 영상 위에 한국어 오버레이로 보여주는 Tauri 데스크톱 앱. 청크 단위 사전 버퍼링과 SQLite 캐시로 긴 영상도 매끄럽게 처리.",
    githubUrl: "https://github.com/CaesiumY/cc-youtube-sub",
    ogImage:
      "https://raw.githubusercontent.com/CaesiumY/cc-youtube-sub/main/docs/assets/readme/hero.png",
    techStack: ["Tauri", "Rust", "React", "TypeScript", "Claude Code"],
    date: new Date("2026-04-07"),
    featured: true,
    category: "personal",
  },
  {
    title: "rocky-skills",
    description:
      "Andy Weir 소설 『Project Hail Mary』의 외계 생명체 Rocky 화법을 LLM 출력 스타일로 패키징한 스킬 모음. 결과 우선·단편적·군더더기 없는 응답으로 출력 토큰을 평균 54% 절감하며, Claude Code·Cursor·Windsurf·Cline·Codex·Gemini CLI 등 6개 플랫폼을 지원한다.",
    githubUrl: "https://github.com/CaesiumY/rocky-skills",
    techStack: ["Claude Code", "AI Skills", "Python", "Shell", "PowerShell"],
    date: new Date("2026-05-05"),
    featured: true,
    category: "personal",
  },
  {
    title: "ko/design.md",
    description:
      "한국 주요 서비스(토스·배달의민족·원티드·KRDS 등)의 디자인 시스템을 LLM 프롬프트 컨텍스트용 마크다운으로 정리한 오픈 카탈로그. 한 번의 클릭으로 design.md 전체 복사 지원.",
    githubUrl: "https://github.com/CaesiumY/ko-design-md",
    liveUrl: "https://www.getdesign.kr/",
    techStack: ["TanStack Start", "TypeScript", "Vite", "Satori"],
    date: new Date("2026-05-10"),
    featured: true,
    category: "personal",
  },
  {
    title: "undraw-plugin",
    description:
      "코딩 에이전트에서 unDraw 일러스트와 손그림 요소를 검색해 프로젝트에 바로 저장하는 플러그인. 스타일시트에서 테마 primary 색상을 읽어 SVG를 자동 리컬러하며, npm 의존성 없이 Claude Code, Codex, Cursor, Gemini CLI 등 Agent Plugins 1.0 규격 호스트를 지원한다.",
    githubUrl: "https://github.com/CaesiumY/undraw-plugin",
    techStack: ["Claude Code", "Plugin", "JavaScript", "SVG"],
    date: new Date("2026-08-15"),
    featured: true,
    category: "personal",
  },
  // 사이드 프로젝트
  {
    title: "Notion API 블로그",
    description:
      "Next.js App Router와 ISR을 활용한 노션 연동 블로그. 페이지 로딩 속도 최적화.",
    githubUrl: "https://github.com/CaesiumY/notion-blog-v2",
    liveUrl: "https://notion-blog-v2-dusky.vercel.app/",
    techStack: ["Next.js", "TypeScript", "Notion API", "ISR"],
    date: new Date("2023-05-01"),
    category: "side",
  },
  {
    title: "마치 무비 나잇",
    description:
      "Firebase Realtime Database를 활용한 실시간 좌석 예매 시스템. 풀스택 1인 개발.",
    liveUrl: "https://mrch-movie-night.vercel.app/",
    techStack: ["Next.js", "Firebase", "Realtime Database"],
    date: new Date("2023-02-01"),
    category: "side",
  },
  {
    title: "마헤 뮤지컬 사이트",
    description:
      "웹 폰트 최적화를 통한 Lighthouse 성능 점수 100점(All Green) 달성.",
    githubUrl: "https://github.com/CaesiumY/mahe-musical",
    liveUrl: "https://musical-ticketing.vercel.app/",
    techStack: ["Next.js", "TypeScript"],
    date: new Date("2022-04-01"),
    category: "side",
  },
];
