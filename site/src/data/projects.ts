export type CaseSection = { title: string; problem: string; solution: string; result: string };

export type Project = {
  slug: string;
  name: string;
  role: string;
  period: string;
  metric: string;
  tint: string;
  image: string;
  summary: string;
  stack: string[];
  cases: CaseSection[];
};

export const projects: Project[] = [
  {
    slug: "popomon",
    name: "포포몬",
    role: "풀스택",
    period: "2025.07 – 현재 · 위더스콘텐츠",
    metric: "Lighthouse 21 → 62",
    tint: "bg-blue-100",
    image: "/images/popomon.png",
    summary:
      "인플루언서 매칭·체험단 모집 플랫폼. 메인 로딩 개선, SNS 채널 레지스트리화, PHP 백엔드 병행.",
    stack: ["Next.js", "TypeScript", "Zustand", "SWR", "Chart.js", "PHP", "MySQL"],
    cases: [
      {
        title: "메인페이지 초기 로딩 속도 개선",
        problem:
          "진입 시 여러 API가 의존 관계 구분 없이 동시에 호출되어, 특정 API가 늦으면 전체 렌더링이 지연됐습니다.",
        solution:
          "API를 렌더링 필수 / Skeleton 대체 가능 / 인터랙션 이후 호출로 분류해 필수 데이터만 우선 호출하고, 나머지는 비동기 로딩과 페이지 단위 조회로 전환했습니다.",
        result: "Lighthouse 성능 점수 21점 → 62점(+41점), 불필요한 재요청 제거.",
      },
      {
        title: "SNS 채널 확장 구조 개선 (채널 레지스트리화)",
        problem:
          "채널 분기 로직이 공통 모듈 없이 하드코딩되어 신규 채널마다 약 60개 파일을 수정해야 했고, 일부 화면은 신규 채널을 다른 채널로 잘못 처리했습니다.",
        solution:
          "채널별 설정을 단일 레지스트리로 통합하고 화면별 분기를 설정 조회 방식으로 전환했습니다. 변경 전·후를 비교하는 회귀 테스트 하네스로 약 6,700건을 검증했습니다.",
        result: "기존 결함 3건 함께 수정, 신규 채널 2종(Threads·TikTok) 추가, 추가 기간 7일 → 1~2일.",
      },
      {
        title: "PHP 백엔드 병행",
        problem:
          "해외 사용자가 늘면서 국내 SMS 업체만으로는 미국·중국·일본·대만 번호 인증을 처리할 수 없었습니다.",
        solution:
          "국가 코드에 따라 국내는 알리고, 해외는 네이버 클라우드 SENS로 보내도록 CodeIgniter 3 인증 API를 수정했습니다. 레거시 PHP 화면은 Next.js로 옮기고 있습니다.",
        result: "국가별 SMS 인증 라우팅 운영, 프론트와 관리자 페이지의 캠페인 등록 흐름 일치화 진행.",
      },
    ],
  },
  {
    slug: "sinple",
    name: "SINPLE",
    role: "프론트엔드",
    period: "2023.07 – 2025.03 · 크리스틴컴퍼니",
    metric: "리렌더링 −81%",
    tint: "bg-teal-100",
    image: "/images/sinple.jpg",
    summary:
      "AI 기반 신발 제조 B2B 플랫폼. 상태 구조 개선, React Query v5 대응, 견적 5단계 → 3단계.",
    stack: ["React", "TypeScript", "Recoil", "React Query", "Kakao Map API"],
    cases: [
      {
        title: "리렌더링 최적화",
        problem:
          "Context API 구조에서 값 하나가 바뀌면 관련 없는 입력·드롭다운까지 리렌더링됐습니다.",
        solution: "Recoil atom 단위로 상태를 분리해 필요한 컴포넌트만 구독하도록 바꿨습니다.",
        result: "리렌더링 81% 감소, Lighthouse 62점 → 77점.",
      },
      {
        title: "React Query v5 대응",
        problem: "v5에서 useQuery의 onError가 제거되어 기존 에러 처리 방식을 쓸 수 없었습니다.",
        solution:
          "컴포넌트 단위 에러와 QueryCache 레벨 Global Error Handler로 역할을 나눠 다시 설계했습니다.",
        result: "기능 변경 없이 v5 마이그레이션 완료.",
      },
      {
        title: "서비스 고도화",
        problem: "견적 요청 절차가 길어 이탈이 생기고, 공장 정보를 한눈에 보기 어려웠습니다.",
        solution: "견적 절차를 재구성하고 카카오맵 기반 공장지도·공장 매칭 페이지를 만들었습니다.",
        result: "견적 절차 5단계 → 3단계.",
      },
    ],
  },
  {
    slug: "kristag",
    name: "KRISTAG",
    role: "프론트엔드",
    period: "2023.07 – 2025.03 · 크리스틴컴퍼니",
    metric: "API 과호출 해결",
    tint: "bg-amber-100",
    image: "/images/kristag.png",
    summary:
      "사내 데이터 라벨링 툴. 단축키 디바운스로 서버 과부하 해결, useBlocker 기반 이탈 방지.",
    stack: ["React", "TypeScript", "Jotai", "React Query"],
    cases: [
      {
        title: "서버 과부하 해결",
        problem: "페이지 이동 단축키를 누르고 있으면 조회 API가 계속 호출되어 서버에 부하가 걸렸습니다.",
        solution: "디바운스 후 최종 이동할 페이지를 계산해 한 번만 호출하도록 바꿨습니다.",
        result: "연속 입력 시 API 호출 1회로 축소.",
      },
      {
        title: "React Router v6 대응",
        problem: "v6에서 history 객체가 사라져 기존 페이지 이탈 방지 기능이 동작하지 않았습니다.",
        solution: "useBlocker와 blockingAtom 기반 커스텀 훅으로 다시 구현하고, 입력값이 바뀐 경우에만 차단했습니다.",
        result: "작업 중 데이터 유실 방지.",
      },
    ],
  },
  {
    slug: "maru",
    name: "MARU",
    role: "개인 프로젝트",
    period: "2026.09 – 진행 중",
    metric: "역할별 에이전트 팀",
    tint: "bg-violet-100",
    image: "/images/maru.svg",
    summary:
      "LLM 기반 주식 자동매매. 역할별 AI 에이전트 팀으로 개발하고, 로그·DB 교차검증으로 운영.",
    stack: ["Python", "Claude Code"],
    cases: [
      {
        title: "AI 에이전트 개발팀 운영",
        problem: "혼자서 백엔드·프론트·디자인을 모두 진행하면 속도와 품질을 함께 유지하기 어려웠습니다.",
        solution:
          "팀장·백엔드·프론트·디자이너 역할의 Claude Code 세션을 나누고, 팀장이 지시·검토·병합을 맡게 했습니다. 역할별 git worktree로 작업을 분리하고 커밋은 팀장 검토 후에만 하도록 규칙화했습니다.",
        result: "대시보드 API(pytest 69개)와 모바일 대시보드를 실데이터 재시험으로 검증.",
      },
      {
        title: "데이터 기반 교차검증",
        problem: "에이전트가 만든 코드는 겉으로 맞아 보여도 실거래에서만 드러나는 버그가 있었습니다.",
        solution: "실거래 로그와 DB로 원인부터 진단하게 하는 루틴을 정착시켰습니다.",
        result: "캐시 오염, 주말 오작동, 잔고조회 크래시 등 버그 발견·수정.",
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
