export const profile = {
  name: "최동우",
  role: "FULL-STACK WEB DEVELOPER · 4년차",
  email: "dong99woo@gmail.com",
  github: "https://github.com/dongwoochoi",
  location: "부산",
  resumeUrl: "/resume.pdf",
};

export const heroMetrics = [
  { label: "포포몬 메인 Lighthouse", before: "21", after: "62", note: "API 호출 순서 재설계" },
  { label: "SINPLE 리렌더링", before: "", after: "−81%", note: "Recoil atom 단위 상태 분리" },
  { label: "신규 SNS 채널 추가 기간", before: "7일", after: "1~2일", note: "채널 레지스트리 · 6,700건 회귀 검증" },
];

export const careers = [
  {
    company: "위더스콘텐츠",
    role: "풀스택",
    period: "2025.07 – 현재",
    summary:
      "포포몬 프론트엔드 + PHP(CodeIgniter 3)·MySQL 백엔드, 커넥트 자동 매칭, 국가별 SMS 인증 라우팅, 개발팀 AI 에이전트 하네스 구축",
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
