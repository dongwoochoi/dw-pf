export const profile = {
  name: "최동우",
  role: "FULL-STACK WEB DEVELOPER · 4년차",
  email: "dong99woo@gmail.com",
  github: "https://github.com/dongwoochoi",
  location: "부산",
  resumeUrl: "/resume.pdf",
};

export const heroPoints = [
  { title: "팀에 AI를 들여오고 있습니다", desc: "개발팀 AI 에이전트 하네스를 직접 설계·구축하고 있습니다. 사람마다 달랐던 AI 사용 기준을 개발자 3명이 함께 쓰는 공용 환경으로 통일하고, 운영 DB·푸시처럼 위험한 지점은 사람이 통제하도록 팀 합의 57개 항목으로 정했습니다.", source: "위더스콘텐츠 · 개발팀" },
  { title: "바꿀 때 깨뜨리지 않습니다", desc: "운영 중인 서비스를 바꿀 때는 기존 동작을 지킬 장치부터 둡니다. 채널 구조를 개편할 땐 회귀 검증 6,700건으로 결함 3건까지 찾았고, 취소 정책은 시행일 이후 요청에만 적용했으며, 외부 데이터 갱신은 실패해도 지원을 막지 않게 했습니다.", source: "위더스콘텐츠 · 포포몬" },
  { title: "사용자 흐름부터 다시 설계합니다", desc: "이탈이 생기던 견적 요청을 5단계에서 3단계로 줄이고, 카테고리에 따라 AI 즉시 견적과 매니저 검토로 자동으로 나뉘게 설계했습니다.", source: "크리스틴컴퍼니 · SINPLE" },
  { title: "쉬운 해결보다 맞는 해결을 고릅니다", desc: "단축키를 누르고 있으면 조회 API가 계속 호출되던 문제를, 서버를 바꾸는 대신 입력이 끝난 시점에 한 번만 호출하도록 고쳐 작업 경험은 그대로 두고 서버 부하를 없앴습니다.", source: "크리스틴컴퍼니 · KRISTAG" },
];

export const careers = [
  {
    company: "위더스콘텐츠",
    role: "풀스택",
    period: "2025.07 – 현재",
    summary:
      "인플루언서 매칭 플랫폼 포포몬의 프론트엔드 + PHP(CodeIgniter 3)·MySQL 백엔드, 커넥트 자동 매칭, 국가별 SMS 인증 라우팅, 선정 취소 흐름 재설계, 개발팀 AI 에이전트 하네스 설계·도입",
    highlight: true,
  },
  {
    company: "크리스틴컴퍼니",
    role: "프론트엔드",
    period: "2023.07 – 2025.03",
    summary:
      "인턴 → 프론트엔드 주임. SINPLE 유지보수·고도화, KRISTAG 라벨링 툴, React Query v5 · React Router v6 대응",
    highlight: false,
  },
];

export const skills = [
  { group: "Frontend", items: ["React", "TypeScript", "Next.js", "JavaScript"] },
  { group: "State · Data", items: ["Zustand", "Recoil", "Jotai", "React Query", "SWR"] },
  { group: "Backend", items: ["PHP (CodeIgniter 3)", "MySQL", "AWS RDS"] },
  { group: "AI · Tools", items: ["Claude Code", "Python", "Git", "Figma"] },
];

export const education = [
  { title: "동의대학교 산업ICT기술공학과 학사 졸업", period: "2018.03 – 2024.02", note: "C·Java·Python 기반 프로그래밍, 자료구조·알고리즘 등 CS 기초" },
  { title: "GDSC DEU 멤버", period: "2022.09 – 2024.02", note: "React·Spring 스터디, 2023 Winter 해커톤" },
  { title: "창업동아리 DEU_Dev 부대표", period: "2023.03 – 2023.07", note: "제3회 부산진구 대학연합 창업아이디어 경진대회 우수상" },
  { title: "전문하사 복무", period: "2020.08 – 2021.02", note: "" },
];
