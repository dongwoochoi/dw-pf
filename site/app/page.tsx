import Link from "next/link";
import { Section } from "@/components/Section";
import { careers, education, heroPoints, profile, skills } from "@/data/profile";
import { otherProjects, projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto flex max-w-5xl flex-col gap-7 px-6 pt-20 pb-16 sm:px-8 sm:pt-28">
        <p className="font-mono text-sm font-bold tracking-wide text-accent">{profile.role}</p>
        <h1 className="max-w-3xl text-4xl leading-tight font-extrabold tracking-tight sm:text-[52px]">
          화면부터 API·DB까지
          <br />
          끝까지 책임지는 개발자입니다.
        </h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-[19px]">
          React·TypeScript로 운영 중인 서비스를 만들어 왔고, 현 회사의 포포몬부터는 PHP·MySQL 백엔드까지 함께
          맡고 있습니다. 개선은 항상 전후 수치로 확인합니다.
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <a
            href={profile.resumeUrl}
            className="inline-flex min-h-12 items-center rounded-[10px] bg-accent px-6 font-bold text-white hover:bg-accent-dark"
          >
            이력서 PDF 받기
          </a>
          <a
            href={profile.github}
            className="inline-flex min-h-12 items-center rounded-[10px] border border-slate-300 px-6 font-bold hover:border-slate-500"
          >
            GitHub
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-12 items-center rounded-[10px] border border-slate-300 px-6 font-bold hover:border-slate-500"
          >
            연락하기
          </a>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {heroPoints.map((m) => (
            <li key={m.title} className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <p className="text-[13px] font-bold text-accent">{m.source}</p>
              <p className="text-xl font-extrabold tracking-tight sm:text-[22px]">{m.title}</p>
              <p className="text-[15px] leading-relaxed text-slate-600">{m.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Projects */}
      <Section
        id="projects"
        title="프로젝트"
        description="카드를 누르면 문제 → 해결 → 성과 순서의 케이스 스터디로 이어집니다."
        muted
      >
        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/projects/${p.slug}/`}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="aspect-[16/9] overflow-hidden border-b border-slate-200 bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.thumb}
                    alt={`${p.name} 화면`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2.5 px-7 pt-6 pb-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[22px] font-extrabold group-hover:text-accent">{p.name}</h3>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[13px] font-bold text-slate-700">
                      {p.role}
                    </span>
                  </div>
                  <p className="text-[13px] font-bold text-accent">{p.period}</p>
                  <p className="text-[16.5px] leading-relaxed font-medium">{p.tagline}</p>
                  <ul className="flex flex-wrap gap-1.5" aria-label="주요 작업">
                    {p.keywords.map((k) => (
                      <li key={k} className="rounded-lg border border-slate-300 px-2.5 py-1 text-[13.5px] text-slate-700">
                        {k}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto pt-2 font-mono text-[13px] text-slate-500">{p.stack.join(" · ")}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-5">
          <h3 className="text-xl font-extrabold">그 밖의 프로젝트</h3>
          <ul className="grid gap-5 md:grid-cols-2">
            {otherProjects.map((o) => (
              <li key={o.name} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={o.image}
                  alt={`${o.name} 화면`}
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-xl border border-slate-200 object-cover object-top sm:w-40 sm:shrink-0"
                />
                <div className="flex min-w-0 flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-lg font-extrabold">{o.name}</h4>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[13px] font-bold text-slate-700">{o.type}</span>
                  </div>
                  <p className="text-[15px] leading-relaxed text-slate-600">{o.desc}</p>
                  <p className="font-mono text-[13px] text-slate-500">{o.stack.join(" · ")}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* AI */}
      <Section
        id="ai"
        title="AI와 일하는 방식"
        description="회사에서는 개발팀의 AI 에이전트 하네스를 만들고, 개인 프로젝트 MARU에서는 역할을 나눈 에이전트 팀을 운영합니다."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <article className="flex flex-col gap-3.5 rounded-[18px] border border-slate-200 p-8">
            <p className="text-[13px] font-bold text-accent">위더스콘텐츠 · 개발팀 · 도입 중</p>
            <h3 className="text-[22px] font-extrabold">개발팀 AI 에이전트 하네스</h3>
            <p className="leading-relaxed text-slate-600">
              한 사람의 PC에만 있던 규칙·스킬·테스트를 개발자 3명이 함께 쓰는 공용 환경으로 옮겼습니다.
              팀 회의에서 57개 항목을 확정하고 검토 의견 44건의 수용 여부를 정했으며, 규칙마다 이유와 버린
              대안을 결정 기록 23건으로 남겼습니다.
            </p>
            <ul className="flex flex-col gap-2.5 text-[15px] leading-relaxed text-slate-600">
              {[
                ["한 저장소에 모으기", "AI는 별도 플러그인 저장소를 권했지만, 3명 규모에서는 저장소를 하나 더 관리하는 비용이 더 크다고 판단"],
                ["운영 DB는 지시할 때만", "전면 금지하면 원인 분석을 못 하고, 자율에 맡기면 위험해서 사람이 연결을 바꾸고 지시할 때만 읽기"],
                ["자유와 강제의 기준", "코드는 자유롭게, DB는 확인 후에, 푸시는 사람만. 기계가 판별할 수 있는 규칙은 문장 대신 훅으로 차단"],
              ].map(([t, d]) => (
                <li key={t} className="border-l-2 border-slate-300 pl-3">
                  <span className="font-bold text-slate-900">{t}</span> · {d}
                </li>
              ))}
            </ul>
            <p className="text-[15px] leading-relaxed text-slate-600">
              운영 문의 대응과 디버깅 절차도 스킬로 만들었습니다. 오래 막혔던 번역 로딩 버그에서 에이전트가 특정 가능성을
              암묵적으로 배제한 채 같은 범위만 맴도는 것을 보고, &lsquo;실패한 시도들이 공통으로 건드리지 않은 것
              찾기&rsquo;를 지시해 풀었습니다. 이 방법을 디버깅 스킬로 만들었습니다.
            </p>
          </article>
          <article className="flex flex-col gap-4 rounded-[18px] border border-slate-200 p-8">
            <p className="text-[13px] font-bold text-accent">MARU · 개인 프로젝트</p>
            <h3 className="text-[22px] font-extrabold">역할별 에이전트 팀</h3>
            <figure className="flex flex-col items-center gap-2.5" aria-label="팀장 아래 백엔드, 프론트, 디자이너 에이전트가 있는 구조">
              <div className="rounded-[10px] bg-slate-900 px-5 py-2.5 text-[15px] font-bold text-white">
                팀장 · 지시 · 검토 · 병합
              </div>
              <div className="h-5 w-0.5 bg-slate-300" aria-hidden="true" />
              <div className="flex flex-wrap justify-center gap-2.5">
                {["백엔드", "프론트", "디자이너"].map((r) => (
                  <div key={r} className="rounded-[10px] border border-slate-300 px-4 py-2 text-sm font-medium">
                    {r}
                  </div>
                ))}
              </div>
            </figure>
            <p className="text-[15px] leading-relaxed text-slate-600">
              역할별 git worktree 분리. 커밋은 내가 요청할 때만, 하위 결과는 팀장이 diff 검토 후 병합.
            </p>
            <ul className="flex flex-col gap-2.5 text-[15px] leading-relaxed text-slate-600">
              {[
                ["AI 판단도 숫자로 검증", "AI 확률이 '항상 같은 값'보다 22% 부정확한 걸 확인하고 매수 판단에서 제외. 지금은 기록만 하며 계속 채점"],
                ["비교할 수 있게 실험부터 설계", "모델 대항전에서 LLM은 목표 비중만, 체결·손익은 코드가 계산. 반복 편차 33%p → 0.0%p"],
                ["실돈이 나가는 문은 사람이", "실계좌 매수 스위치는 직접 열고, 장부는 '체결된 만큼만 기록' 원칙으로"],
              ].map(([t, d]) => (
                <li key={t} className="border-l-2 border-slate-300 pl-3">
                  <span className="font-bold text-slate-900">{t}</span> · {d}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </Section>

      {/* Career + Skills */}
      <Section id="career" title="경력" muted>
        <ol className="ml-2 border-l-2 border-slate-300">
          {careers.map((c) => (
            <li key={c.company} className="relative flex flex-col gap-2 pb-10 pl-8 last:pb-0">
              <span
                className={`absolute top-1.5 -left-[7px] h-3 w-3 rounded-full ${c.highlight ? "bg-accent" : "bg-slate-400"}`}
                aria-hidden="true"
              />
              <p className="font-mono text-sm text-slate-600">{c.period}</p>
              <h3 className="text-[21px] font-extrabold">
                {c.company}{" "}
                <span className={`text-[15px] font-bold ${c.highlight ? "text-accent" : "text-slate-600"}`}>
                  · {c.role}
                </span>
              </h3>
              <p className="leading-relaxed text-slate-600">{c.summary}</p>
            </li>
          ))}
        </ol>
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-extrabold">학력 · 활동</h3>
          <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {education.map((e) => (
              <li key={e.title} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-6 py-4">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <p className="font-bold">{e.title}</p>
                  {e.note && <p className="text-sm text-slate-600">{e.note}</p>}
                </div>
                <p className="font-mono text-sm text-slate-600">{e.period}</p>
              </li>
            ))}
          </ul>
        </div>
        <h3 className="-mb-4 text-xl font-extrabold">기술 스택</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s) => (
            <div key={s.group} className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="mb-3 text-sm font-bold text-slate-600">{s.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <li key={i} className="rounded-md bg-slate-100 px-2.5 py-1 text-sm font-medium">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
