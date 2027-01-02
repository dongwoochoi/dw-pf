# 최동우 포트폴리오 v2

Next.js 15 (정적 export) + TypeScript + Tailwind CSS v4 + Pretendard.

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # out/ 폴더에 정적 사이트 생성
```

## 내용 수정

- 소개·수치·경력·기술: `src/data/profile.ts`
- 프로젝트와 케이스 스터디(문제 → 해결 → 성과): `src/data/projects.ts`
- 이력서 PDF: `public/resume.pdf` 에 파일을 넣으면 "이력서 PDF 받기" 버튼이 연결됩니다.

## Netlify 배포

Site settings › Build & deploy 에서 Base directory 를 `site` 로 두면 `site/netlify.toml` 설정(`npm run build`, publish `out`)으로 배포됩니다.
