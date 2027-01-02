import Link from "next/link";

const links = [
  { href: "/#projects", label: "프로젝트" },
  { href: "/#ai", label: "AI와 일하는 방식" },
  { href: "/#career", label: "경력" },
  { href: "/#contact", label: "연락처" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-8">
        <Link href="/" className="text-lg font-extrabold text-slate-900">
          최동우
        </Link>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium text-slate-700">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-accent">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
