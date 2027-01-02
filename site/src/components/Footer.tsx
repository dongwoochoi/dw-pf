import { profile } from "@/data/profile";
import { MailButton } from "./MailButton";

export function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-6 px-6 py-16 sm:px-8">
        <div className="flex flex-col gap-2">
          <p className="text-2xl font-extrabold sm:text-3xl">함께 일할 팀을 찾고 있습니다.</p>
          <p className="text-slate-300">
            {profile.email} · {profile.location}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <MailButton
            email={profile.email}
            className="inline-flex min-h-12 items-center rounded-[10px] bg-white px-6 font-bold text-slate-900 hover:bg-slate-200"
          />
          <a
            href={profile.github}
            className="inline-flex min-h-12 items-center rounded-[10px] border border-slate-600 px-6 font-bold text-white hover:border-slate-400"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
