"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const [wibTime, setWibTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setWibTime(formatted);
      } catch {
        setWibTime("");
      }
    };

    updateClock();
    const id = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(id);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-rule-200 bg-paper-50 py-10 pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-500">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
            <span className="font-bold text-ink-900 tracking-tight">
              Muhammad Mirza Fatih
            </span>
            <span className="hidden sm:inline text-rule-300">·</span>
            <span>© 2026. Portofolio UI/UX &amp; Front-End.</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-rule-200 font-mono text-[11px] text-ink-700 tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
              <span>
                Sidoarjo, ID{wibTime ? ` · ${wibTime} WIB` : ""}
              </span>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="px-3.5 py-2 rounded-lg bg-white hover:bg-paper-100 text-ink-700 hover:text-ink-900 border border-rule-200 transition-colors flex items-center gap-1.5 btn-squeeze min-h-[38px]"
              aria-label="Kembali ke bagian paling atas halaman"
              title="Kembali ke atas"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span className="text-[11px] font-medium">Ke Atas</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
