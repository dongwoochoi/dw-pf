"use client";

import { useEffect, useRef, useState } from "react";

// TODO: 확인용. 확인이 끝나면 false로 되돌릴 것.
const ALWAYS_NOTIFY = true;

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

/**
 * mailto 링크를 연 뒤, 일정 시간 안에 창이 포커스를 잃지 않으면
 * 연결된 메일 앱이 없다고 보고 주소를 복사했다는 알림을 띄운다.
 * (브라우저는 메일 앱 연결 여부를 알려주지 않으므로 포커스 변화로 추정한다.)
 */
export function MailButton({ email, className }: { email: string; className?: string }) {
  const [toast, setToast] = useState<string | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const handleClick = () => {
    // 사용자 클릭 직후에 복사해 둔다(지연 후에는 브라우저가 복사를 막을 수 있음).
    const copied = copyText(email);
    let appOpened = false;
    const markOpened = () => {
      appOpened = true;
    };
    const onVisibility = () => {
      if (document.hidden) markOpened();
    };
    window.addEventListener("blur", markOpened);
    document.addEventListener("visibilitychange", onVisibility);

    const t = window.setTimeout(async () => {
      window.removeEventListener("blur", markOpened);
      document.removeEventListener("visibilitychange", onVisibility);
      if (appOpened && !ALWAYS_NOTIFY) return;
      const ok = await copied;
      setToast(
        ok
          ? "연결된 메일 앱이 없어 메일 주소를 복사했습니다."
          : `연결된 메일 앱이 없습니다. ${email} 로 메일을 보내 주세요.`,
      );
      const hide = window.setTimeout(() => setToast(null), 4000);
      timers.current.push(hide);
    }, 1200);
    timers.current.push(t);
  };

  return (
    <>
      <a href={`mailto:${email}`} onClick={handleClick} className={className}>
        메일 보내기
      </a>
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
      >
        {toast && (
          <p className="flex items-center gap-2.5 rounded-xl bg-white px-5 py-3.5 text-[15px] font-semibold text-slate-900 shadow-2xl ring-1 ring-slate-200">
            <span
              aria-hidden="true"
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[12px] font-bold text-white"
            >
              ✓
            </span>
            {toast}
          </p>
        )}
      </div>
    </>
  );
}
