import Link from "next/link";
import GlowResetSignup from "@/components/GlowResetSignup";

export default function Footer() {
  return (
    <footer className="w-full border-t border-border mt-auto py-8 bg-white/50">
      <div className="max-w-5xl mx-auto px-4">
        <GlowResetSignup source="footer" compact />
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">✨</span>
            <span className="text-sm font-medium text-foreground">
              GlowGuide
            </span>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
            <Link href="/quiz" className="hover:text-primary transition-colors">
              Skin Quiz
            </Link>
            <Link href="/guides" className="hover:text-primary transition-colors">
              Guides
            </Link>
            <Link href="/dupes" className="hover:text-primary transition-colors">
              Dupes
            </Link>
            <Link href="/routines" className="hover:text-primary transition-colors">
              Routines
            </Link>
            <Link
              href="/ingredients"
              className="hover:text-primary transition-colors"
            >
              Ingredients
            </Link>
            <Link href="/tools" className="hover:text-primary transition-colors">
              Tools
            </Link>
            <Link href="/about" className="hover:text-primary transition-colors">
              About
            </Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Terms
            </Link>
          </nav>
        </div>
        <div className="mt-4 text-center">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} GlowGuide. Affiliate disclosure: we
            earn commissions on qualifying purchases. Not medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
