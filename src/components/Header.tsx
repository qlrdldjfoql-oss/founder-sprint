"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith("/dashboard");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white text-sm">
            FS
          </span>
          <span className="hidden sm:inline">Founder Sprint</span>
        </Link>

        <nav className="flex items-center gap-1">
          {isDashboard ? (
            <>
              <NavLink href="/dashboard" label="대시보드" />
              <NavLink href="/dashboard/missions" label="미션" />
              <NavLink href="/dashboard/artifacts" label="산출물" />
              <NavLink href="/dashboard/coach" label="AI 코치" />
              <NavLink href="/dashboard/frameworks" label="YC 툴킷" />
              <NavLink href="/dashboard/reflection" label="주간 업데이트" />
            </>
          ) : (
            <>
              <Link
                href="/onboarding"
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary-dark"
              >
                무료 진단 시작
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
        isActive
          ? "bg-primary/10 text-primary"
          : "text-muted hover:bg-surface-2 hover:text-foreground"
      }`}
    >
      {label}
    </Link>
  );
}
