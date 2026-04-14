"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { getState } from "@/lib/store";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const state = getState();
    if (!state.user || !state.activeTrack) {
      router.replace("/onboarding");
      return;
    }
    setLoaded(true);
  }, [router]);

  if (!loaded) {
    return (
      <>
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-muted">로딩 중...</div>
        </main>
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="flex-1 bg-background">{children}</main>
    </>
  );
}
