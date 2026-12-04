"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import BrandMark from "@/components/BrandMark";

const NAV = [
  { href: "/routines", label: "Routines" },
  { href: "/guides", label: "Guides" },
  { href: "/brands", label: "Brands" },
  { href: "/dupes", label: "Dupes" },
  { href: "/ingredients", label: "Ingredients" },
  { href: "/tools", label: "Tools" },
  { href: "/about", label: "About" },
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        menuButtonRef.current?.focus();
      }
    };

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const focusables = panel
      ? Array.from(
          panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        )
      : [];
    focusables[0]?.focus();

    const onTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("keydown", onTab);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("keydown", onTab);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open, close]);

  return (
    <header className="w-full border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <BrandMark className="h-11 w-11" priority />
          <span className="text-xl font-semibold tracking-tight text-foreground group-hover:text-primary-ink transition-colors">
            GlowGuide
          </span>
        </Link>

        <nav
          className="hidden md:flex flex-wrap items-center justify-end gap-x-4 gap-y-1"
          aria-label="Primary"
        >
          <Link
            href="/quiz"
            className="inline-flex items-center px-3.5 py-1.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the Quiz
          </Link>
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted hover:text-primary-ink transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex md:hidden items-center gap-2">
          <Link
            href="/quiz"
            className="inline-flex items-center px-3 py-1.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors"
          >
            Take the Quiz
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-border text-foreground hover:bg-card-hover transition-colors"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div
          className="md:hidden fixed inset-0 top-16 z-40"
          role="presentation"
          onClick={close}
        >
          <div className="absolute inset-0 bg-foreground/30" aria-hidden />
          <div
            ref={panelRef}
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute inset-x-0 top-0 bg-card border-b border-border shadow-lg animate-slide-up"
            onClick={(event) => event.stopPropagation()}
          >
            <nav className="max-w-5xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-3 rounded-xl text-base font-medium text-foreground hover:bg-primary-light/40 hover:text-primary-ink transition-colors"
                  onClick={close}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/quiz"
                className="mt-2 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-primary text-white text-base font-semibold hover:bg-primary-dark transition-colors"
                onClick={close}
              >
                Take the Quiz
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
