import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl">✨</span>
          <span className="text-xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
            GlowGuide
          </span>
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1">
          <Link
            href="/quiz"
            className="text-sm font-medium text-muted hover:text-primary transition-colors"
          >
            Take the Quiz
          </Link>
          <Link
            href="/routines"
            className="text-sm font-medium text-muted hover:text-primary transition-colors"
          >
            Routines
          </Link>
          <Link
            href="/guides"
            className="text-sm font-medium text-muted hover:text-primary transition-colors"
          >
            Guides
          </Link>
          <Link
            href="/dupes"
            className="text-sm font-medium text-muted hover:text-primary transition-colors"
          >
            Dupes
          </Link>
          <Link
            href="/ingredients"
            className="text-sm font-medium text-muted hover:text-primary transition-colors"
          >
            Ingredients
          </Link>
          <Link
            href="/tools"
            className="text-sm font-medium text-muted hover:text-primary transition-colors"
          >
            Tools
          </Link>
          <Link
            href="/about"
            className="text-sm font-medium text-muted hover:text-primary transition-colors"
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
