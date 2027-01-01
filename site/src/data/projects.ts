export type CaseSection = { title: string; problem: string; solution: string; result: string };

export type GalleryItem = { src: string; caption: string };
export type Extra = { title: string; desc: string };

export type Project = {
  slug: string;
  name: string;
  role: string;
  period: string;
  tagline: string;
  keywords: string[];
  thumb: string;
  tint: string;
  image: string;
  summary: string;
  stack: string[];
  cases: CaseSection[];
  extras?: Extra[];
  gallery?: GalleryItem[];
  galleryNote?: string;
};

export const projects: Project[] = [
  {
    slug: "popomon",
    name: "포포몬",
    role: "풀스택",
    period: "2025.07 – 현재 · 위더스콘텐츠",
    tagline: "인플루언서와 광고주를 잇는 체험단 모집·매칭 플랫폼",
    keywords: ["SNS 채널 구조 개선", "외부 데이터 신뢰성", "선정 취소 흐름"],
    thumb: "/images/popomon-logo.jpg",
    tint: "bg-blue-100",
    image: "/images/popomon-logo.jpg",
    summary:
      "인플루언서 매칭·체험단 모집 플랫폼. SNS 채널 레지스트리화, 외부 데이터 신뢰성 확보, 선정 취소 흐름 재설계, PHP 백엔드 병행.",
    stack: ["Next.js", "TypeScript", "Zustand", "SWR", "Chart.js", "PHP", "MySQL"],
    extras: [
      { title: "인플루언서 자동 매칭·선정 시스템(커넥트)", desc: "광고주가 카테고리·지역·등급·우대사항을 설정하면 예약 시간에 조건에 맞는 지원자를 자동 추천·선정하는 기능의 프론트엔드 전체 설계·구현. 선정 결과에 따라 캠페인 진행 상태가 자동 갱신됩니다." },
      { title: "결제 서비스 개선", desc: "헥토 파이낸셜 연동 결제 프로세스 개선." },
      { title: "다국어 자동 번역", desc: "gTranslate 연동, 헤더 언어 선택 UI 신규 개발(한/영/일/중). 배포 없이 번역이 멈췄을 때 웹 아카이브의 과거 스크립트와 비교해 외부 스크립트의 언어 설정 저장 위치가 바뀐 날짜를 특정하고, 화면마다 복사돼 있던 언어 변경 코드를 공통 함수로 합쳤습니다." },
      { title: "카카오 SDK 통합 관리 · 하이브리드 앱 대응", desc: "카카오 JS SDK 공용 로더로 중복 초기화 방지, 공유하기·간편가입·알림톡 유지보수. Android/iOS 앱(Cordova 래핑) 환경을 감지해 브릿지를 로드하는 구조를 실험적으로 구현·검증." },
      { title: "일정 관리(스케줄러)", desc: "방문 일정 등록·조회용 캘린더 기반 스케줄 관리 페이지 신규 설계·구현." },
      { title: "데이터 시각화", desc: "Chart.js 기반 선형 + 중첩 바형 복합 그래프 컴포넌트 구현." },
      { title: "신규 SNS 플랫폼(샤오홍슈) 연동", desc: "SNS 등록 폼, 압축 URL 포함 유효성 검증, 모집현황 반영까지 전체 플로우 구현." },
    ],
    gallery: [
      { src: "/images/gallery/popomon-campaign.jpg", caption: "캠페인 상세 화면" },
      { src: "/images/gallery/popomon-connect.jpg", caption: "커넥트 관리 화면" },
      { src: "/images/gallery/popomon-applicants.jpg", caption: "지원자 관리 페이지" },
    ],
    cases: [
      {
        title: "SNS 채널 확장 구조 개선 (채널 레지스트리화)",
        problem:
          "채널 분기 로직이 공통 모듈 없이 하드코딩되어 신규 채널마다 약 60개 파일을 수정해야 했고, 일부 화면은 신규 채널을 다른 채널로 잘못 처리했습니다.",
        solution:
          "채널별 설정을 단일 레지스트리로 통합하고 화면별 분기를 설정 조회 방식으로 전환했습니다. 변경 전·후를 비교하는 회귀 테스트 하네스로 약 6,700건을 검증했습니다. 이후 채널 추가 절차를 Claude Code 스킬로 만들어, 다음 채널부터는 스킬로 추가하게 했습니다.",
        result: "기존 결함 3건 함께 수정. 스킬로 신규 채널 2종(Threads·TikTok)을 기존 동작 변경 없이 추가하며 채널 추가 기간 7일 → 1~2일.",
      },
      {
        title: "외부 SNS 데이터 신뢰성 확보",
        problem:
          "직접 계정을 바꿔 보다가, 채널 주소를 바꾸면 일부 화면에서만 인증이 풀리고 다른 화면에는 예전 계정의 인증 배지가 남는 것을 발견했습니다. 오래 갱신되지 않은 수치가 선정 판단에 쓰이는 문제도 있었습니다.",
        solution:
          "'최근 수집한 데이터가 현재 등록된 계정의 것일 때만 인정'하는 공통 기준을 만들어 여러 화면에 적용했습니다. 지원 시 30일이 지난 수치는 자동 갱신하되 실패해도 지원은 막지 않고, 외부 서비스가 값을 주지 않으면 0으로 덮지 않고 마지막 정상 값을 유지했습니다. 재시도 제한 장치는 만들었다가, 외부 조회가 조금 늘더라도 단순한 구조가 낫다고 판단해 뺐습니다.",
        result: "화면 간 인증 기준 통일, 갱신 성공·실패를 모두 시험한 뒤 운영 반영.",
      },
      {
        title: "선정 취소 흐름·이력 정책 재설계",
        problem:
          "선정 취소를 한쪽만 요청할 수 있어 광고주는 취소를 요청할 방법이 없었고, 취소 이력이 누구 책임인지 구분하기 어려웠습니다.",
        solution:
          "새 상태값을 추가하는 방법은 기존 상태값이 약 150곳에 직접 쓰여 있어 집계 누락·초과 선정 위험이 있었기 때문에, '요청자' 컬럼을 추가하는 방식을 택했습니다. 기획과 함께 이력은 취소 사유가 있는 쪽에 남기고 사전 합의 여부는 이력이 남지 않는 쪽이 확인하도록 정해, 스스로 이력을 면제할 수 없게 했습니다. 새 기준은 시행일 이후 요청에만 적용했습니다.",
        result: "양방향 취소 요청 지원, 과거 데이터 해석을 바꾸지 않고 운영 반영.",
      },
      {
        title: "메인페이지 초기 로딩 속도 개선",
        problem:
          "진입 시 여러 API가 의존 관계 구분 없이 동시에 호출되어, 특정 API가 늦으면 전체 렌더링이 지연됐습니다.",
        solution:
          "API를 렌더링 필수 / Skeleton 대체 가능 / 인터랙션 이후 호출로 분류해 필수 데이터만 우선 호출하고, 나머지는 비동기 로딩과 페이지 단위 조회로 전환했습니다.",
        result: "Lighthouse 성능 점수 21점 → 62점(+41점), 불필요한 재요청 제거.",
      },
      {
        title: "백엔드 병행 (PHP · MySQL)",
        problem:
          "기능 하나를 끝내려면 화면뿐 아니라 API와 데이터 구조까지 함께 바뀌어야 하는 경우가 많았습니다.",
        solution:
          "화면부터 API·DB까지 직접 맡고 있습니다. CodeIgniter 3로 API를 새로 만들거나 수정하고, 필요한 테이블·컬럼을 설계·추가·변경하며, MySQL 쿼리를 작성하고 느린 쿼리를 최적화합니다. 해외 번호 인증은 국가 코드에 따라 국내는 알리고, 해외는 네이버 클라우드 SENS로 보내도록 인증 API를 수정했고, 선정 취소 흐름에서는 요청자 컬럼을 추가했습니다. 레거시 PHP 화면은 Next.js로 옮기고 있습니다.",
        result: "API·DB·화면을 기능 단위로 직접 완결. 국가별 SMS 인증 라우팅 운영, 프론트와 관리자 페이지의 캠페인 등록 흐름 일치화 진행.",
      },
    ],
  },
  {
    slug: "sinple",
    name: "SINPLE",
    role: "프론트엔드",
    period: "2023.07 – 2025.03 · 크리스틴컴퍼니",
    tagline: "AI 견적부터 공장 매칭까지 잇는 신발 제조 B2B 플랫폼",
    keywords: ["상태 구조 개선", "견적 흐름 재설계", "React Query v5"],
    thumb: "/images/gallery/sinple-factory-map.jpg",
    tint: "bg-teal-100",
    image: "/images/sinple.jpg",
    summary:
      "AI 기반 신발 제조 B2B 플랫폼. 상태 구조 개선, React Query v5 대응, 견적 5단계 → 3단계.",
    stack: ["React", "TypeScript", "Recoil", "React Query", "Kakao Map API"],
    extras: [
      { title: "견적·공장 매칭 플로우 설계", desc: "카테고리에 따라 AI 즉시 견적과 매니저 검토 견적으로 자동 분기하고, 가견적서부터 공장 매칭·샘플 제작·최종 결제까지 상태 탭으로 추적하도록 설계." },
      { title: "공장관리 플로우", desc: "코디네이터가 지역·작업형태·작업품목으로 공장을 필터링하고 작업 단계별로 직접 매칭하는 화면 구현." },
      { title: "구조와 반응형", desc: "5단계 Atomic Design 패턴으로 폴더 구조화, react-responsive 기반 모바일·데스크톱 반응형." },
      { title: "지속적인 UI/UX 개선", desc: "메인페이지 리뉴얼, 피드백·수정사항 반영." },
    ],
    gallery: [
      { src: "/images/gallery/sinple-estimate.jpg", caption: "견적 신청 화면" },
      { src: "/images/gallery/sinple-factory-map.jpg", caption: "공장지도 화면" },
      { src: "/images/gallery/sinple-estimate-list.jpg", caption: "견적 목록" },
    ],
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
    tagline: "사내 AI 학습용 이미지 데이터 라벨링 툴",
    keywords: ["API 과호출 해결", "이탈 방지", "줌 뷰어"],
    thumb: "/images/gallery/kristag-labeling.jpg",
    tint: "bg-amber-100",
    image: "/images/kristag.png",
    summary:
      "사내 데이터 라벨링 툴. 단축키 디바운스로 서버 과부하 해결, useBlocker 기반 이탈 방지.",
    stack: ["React", "TypeScript", "Jotai", "React Query"],
    extras: [
      { title: "라벨링 워크플레이스", desc: "페이지당 이미지 10장 분할, 단축키, 썸네일 목록 방향키 선택, 필드 타입(텍스트/단일·다중선택/카테고리/태그)별 메타데이터 입력 폼. 저장 시 변경된 값만 반영하고 다음 이미지로 자동 이동." },
      { title: "Zoom Viewer", desc: "커서 좌표 기준으로 범위를 확대해 보여 주는 이미지 줌 뷰어 구현." },
      { title: "구조", desc: "3단계 Atomic Design 패턴으로 폴더 구조화." },
    ],
    gallery: [
      { src: "/images/gallery/kristag-labeling.jpg", caption: "라벨링 작업 화면" },
      { src: "/images/gallery/kristag-zoom.jpg", caption: "줌 뷰어 작동 화면" },
      { src: "/images/gallery/kristag-metadata.jpg", caption: "메타데이터 화면" },
    ],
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
    tagline: "LLM이 판단하는 개인 주식 자동매매 봇",
    keywords: ["역할별 에이전트 팀", "AI 판단 검증", "모델 대항전"],
    thumb: "/images/maru/dashboard-home.jpg",
    tint: "bg-violet-100",
    image: "/images/maru/dashboard-home.jpg",
    gallery: [
      { src: "/images/maru/arena.jpg", caption: "LLM 모델 대항전 리더보드 (2026.04~08, 15런 실제 결과)" },
      { src: "/images/maru/mobile.jpg", caption: "모바일 홈 · 매매 · 타임라인" },
      { src: "/images/maru/trades.jpg", caption: "PC 매매 내역" },
      { src: "/images/maru/trade-detail.jpg", caption: "거래 상세 · 매수·매도 판단 근거" },
    ],
    galleryNote: "대시보드 화면의 종목·금액은 대시보드 시험용 샘플 데이터이며 실제 계좌가 아닙니다.",
    summary:
      "LLM 기반 주식 자동매매. 역할별 AI 에이전트 팀으로 개발하고, AI 판단도 데이터로 검증하며 운영.",
    stack: ["Python", "Claude Code"],
    extras: [
      { title: "LLM 모델 대항전", desc: "Claude·Gemini·GPT에 같은 과거 시세를 주고 모의매매로 경쟁시켜 수익률 리더보드 산출. LLM은 목표 보유 비중(JSON)만 답하고 수량·체결·손익은 코드가 계산하도록 설계해, 반복 편차를 최대 33%p에서 0.0%p로 줄였습니다. 전날 종가까지만 입력해 미래 정보를 차단했습니다." },
      { title: "라이브 운영", desc: "단기(4일 로테이션)·단타(장중 실시간) 전략을 독립 스케줄로 병행 운영(현재 단타 집중). 모의계좌 실주문을 거쳐 12월부터 실계좌로 운영 중이며, 실계좌 매수 스위치는 직접 엽니다." },
      { title: "재개 전 멀티 에이전트 리뷰", desc: "큰 수정 뒤 재개 전에 리뷰 에이전트 7개를 병렬로 돌려 치명 3건(강제 청산 불가, 장 시작 매수 실패, 사이징 오류) 포함 10건을 발견·수정했습니다." },
    ],
    cases: [
      {
        title: "AI 에이전트 개발팀 운영",
        problem: "매매 코어만 있던 상태에서 대시보드의 디자인·프론트·백엔드를 혼자 붙여야 했고, 그동안에도 장중 실주문은 계속 나가고 있었습니다.",
        solution:
          "팀장·디자이너·프론트·백엔드로 Claude Code 세션을 나누고 역할별 git worktree와 쓰기 폴더를 분리했습니다. 매매 코어는 팀장만 고치고, 커밋은 내가 요청할 때만, 하위 결과는 팀장이 diff 검토 후 병합하게 했습니다. 팀장이 바로 시안 작업을 지시했을 때는 디자인을 멈추고 기획 회의부터 하도록 바로잡았습니다.",
        result: "기획부터 디자인, API, 프론트 구현, 실데이터 통합 시험까지 하루에 완료(커밋 약 25개, 병합 10회). 대시보드 API pytest 69개.",
      },
      {
        title: "AI 판단을 검증하고 매수 판단에서 제외",
        problem:
          "손실이 날 때마다 진입 조건·문턱·매도 방식을 바꿨지만 나아지지 않았습니다. 돌아보니 그 시도들이 공통으로 건드리지 않은 것은 AI가 내는 확률 자체였습니다.",
        solution:
          "기존 기록을 보수적으로 다시 채점해 AI 확률의 변별력을 검증했습니다. 그 결과에 따라 매수는 코드 규칙만으로 하고, AI 평가는 기록 전용으로 남겨 계속 채점하게 했습니다. 성패는 사전 등록한 순차검정으로 판정합니다.",
        result: "AI 확률이 '항상 같은 값'으로 답하는 것보다 22% 부정확함을 확인하고 매수 판단에서 제외. 외부 검토 지적 30개를 처리표로 관리.",
      },
      {
        title: "실주문 전 장부 구조 재설계",
        problem: "모의 매매 중 '실계좌에서는 주문이 바로 체결되지 않을 수도 있지 않나?'라는 의문이 들었습니다.",
        solution:
          "'실제로 체결된 만큼만 장부에 기록하고, 실패는 인지해 후처리한다'는 원칙을 정했습니다. 확인해 보니 주문 접수 응답만 보고 체결로 기록하고, 거부돼도 장부가 바뀌고 있어서 체결 확인·부분 체결·불명 판정, 주문 저널, 장부↔계좌 대사를 만들었습니다.",
        result: "가짜 브로커로 5개 시나리오 시험 후 실주문 전환. 체결 불명이면 알림을 보내고 그 종목 재매수를 차단.",
      },
      {
        title: "데이터 기반 교차검증",
        problem: "에이전트가 만든 코드는 겉으로 맞아 보여도 실거래에서만 드러나는 버그가 있었습니다.",
        solution: "실거래 로그와 DB로 원인부터 진단하게 하고, 고칠 때는 같은 위험을 지나는 다른 경로가 있는지도 함께 확인했습니다.",
        result: "캐시 오염, 주말·휴장일 오작동, 잔고조회 크래시, 재진입 금지가 반대로 동작하던 버그 등 발견·수정.",
      },
    ],
  },
];

export type OtherProject = { name: string; type: string; desc: string; stack: string[]; image: string };

export const otherProjects: OtherProject[] = [
  {
    name: "LG 제품 리뷰 라벨링 툴",
    type: "산학 프로젝트",
    desc: "LG 제품 리뷰·댓글을 대상·현상·카테고리별로 라벨링하는 툴. Django로 프론트·백엔드를 모두 맡은 첫 풀스택 프로젝트로, 드래그 앤 드롭 라벨링 UX 개선과 모델명·코드 필터링을 구현했습니다.",
    stack: ["Django", "AWS", "HTML", "CSS"],
    image: "/images/gallery/lg-labeling.jpg",
  },
  {
    name: "(주)서르 홈페이지",
    type: "프리랜서",
    desc: "의뢰받은 기업 홈페이지 제작. 고화질 이미지·영상 때문에 Lighthouse 60점대였던 성능을 이미지 압축, Lazy import, CSS·JS 재사용으로 80점대까지 개선했습니다. EmailJS 문의 메일, 반응형 구현.",
    stack: ["React", "TypeScript", "EmailJS"],
    image: "/images/gallery/seoreu-main.jpg",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
