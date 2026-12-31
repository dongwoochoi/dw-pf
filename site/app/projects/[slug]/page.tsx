import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: `${p.name} | 최동우 포트폴리오`, description: p.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const total = projects.length;
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx < total - 1 ? projects[idx + 1] : null;

  return (
    <article>
      <header className={`${p.tint}`}>
        <div className="mx-auto flex max-w-5xl flex-col gap-5 px-6 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link href="/#projects" className="text-sm font-bold text-slate-700 hover:text-accent">
              ← 프로젝트 목록
            </Link>
            <p className="font-mono text-sm font-bold text-slate-700">
              <span className="sr-only">전체 {total}개 중 </span>
              {idx + 1} / {total}
            </p>
          </div>
          <nav aria-label="프로젝트 바로가기">
            <ol className="flex flex-wrap gap-2">
              {projects.map((x, i) => {
                const current = x.slug === p.slug;
                return (
                  <li key={x.slug}>
                    <Link
                      href={`/projects/${x.slug}/`}
                      aria-current={current ? "page" : undefined}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-bold ${
                        current ? "bg-slate-900 text-white" : "bg-white/70 text-slate-700 hover:bg-white"
                      }`}
                    >
                      <span className={`font-mono ${current ? "text-slate-300" : "text-slate-500"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {x.name}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{p.name}</h1>
            <span className="rounded-full bg-white/70 px-3 py-1 text-sm font-bold text-slate-700">{p.role}</span>
          </div>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-700">{p.summary}</p>
          <p className="font-mono text-sm text-slate-700">{p.period}</p>
          <ul className="flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <li key={s} className="rounded-md bg-white/70 px-2.5 py-1 text-sm font-medium">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-16 sm:px-8 sm:py-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.image}
          alt={`${p.name} 서비스 화면`}
          className="max-h-[420px] w-full rounded-2xl border border-slate-200 bg-slate-50 object-contain"
        />

        {p.cases.map((c, i) => (
          <section key={c.title} className="flex flex-col gap-6">
            <h2 className="text-2xl font-extrabold sm:text-[28px]">
              <span className="mr-2 font-mono text-accent">{String(i + 1).padStart(2, "0")}</span>
              {c.title}
            </h2>
            <dl className="grid gap-4 md:grid-cols-3">
              {[
                { k: "문제", v: c.problem, cls: "border-slate-200 bg-white" },
                { k: "해결", v: c.solution, cls: "border-slate-200 bg-white" },
                { k: "성과", v: c.result, cls: "border-blue-200 bg-blue-50" },
              ].map((row) => (
                <div key={row.k} className={`flex flex-col gap-2 rounded-2xl border p-6 ${row.cls}`}>
                  <dt className="text-sm font-bold text-slate-600">{row.k}</dt>
                  <dd className="leading-relaxed text-slate-800">{row.v}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}

        {p.extras && p.extras.length > 0 && (
          <section className="flex flex-col gap-6">
            <h2 className="text-2xl font-extrabold sm:text-[28px]">그 밖의 작업</h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {p.extras.map((x) => (
                <li key={x.title} className="flex flex-col gap-2 rounded-2xl border border-slate-200 p-6">
                  <h3 className="text-[17px] font-bold">{x.title}</h3>
                  <p className="leading-relaxed text-slate-600">{x.desc}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {p.gallery && p.gallery.length > 0 && (
          <section className="flex flex-col gap-6">
            <h2 className="text-2xl font-extrabold sm:text-[28px]">화면</h2>
            {p.galleryNote && <p className="-mt-3 text-sm text-slate-600">{p.galleryNote}</p>}
            <ul className="grid gap-6 md:grid-cols-2">
              {p.gallery.map((g) => (
                <li key={g.src}>
                  <figure className="flex flex-col gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.src}
                      alt={g.caption}
                      loading="lazy"
                      className="aspect-[16/9] w-full rounded-2xl border border-slate-200 bg-slate-50 object-contain"
                    />
                    <figcaption className="text-sm font-medium text-slate-600">{g.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        )}

        <nav aria-label="이전·다음 프로젝트" className="grid gap-4 sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}/`}
              className="flex flex-col gap-1 rounded-2xl border border-slate-200 p-6 hover:border-accent"
            >
              <span className="text-sm font-bold text-slate-600">← 이전 프로젝트 · {idx} / {total}</span>
              <span className="text-xl font-extrabold">{prev.name}</span>
            </Link>
          ) : (
            <Link
              href="/#projects"
              className="flex flex-col gap-1 rounded-2xl border border-slate-200 p-6 hover:border-accent"
            >
              <span className="text-sm font-bold text-slate-600">← 첫 번째 프로젝트입니다</span>
              <span className="text-xl font-extrabold">프로젝트 목록</span>
            </Link>
          )}
          {next ? (
            <Link
              href={`/projects/${next.slug}/`}
              className="flex flex-col items-end gap-1 rounded-2xl border border-slate-200 p-6 text-right hover:border-accent"
            >
              <span className="text-sm font-bold text-slate-600">
                다음 프로젝트 · {idx + 2} / {total} (남은 {total - idx - 1}개) →
              </span>
              <span className="text-xl font-extrabold">{next.name}</span>
            </Link>
          ) : (
            <Link
              href="/#projects"
              className="flex flex-col items-end gap-1 rounded-2xl border border-accent bg-blue-50 p-6 text-right hover:bg-blue-100"
            >
              <span className="text-sm font-bold text-slate-600">마지막 프로젝트까지 보셨습니다 →</span>
              <span className="text-xl font-extrabold">전체 프로젝트 보기</span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
