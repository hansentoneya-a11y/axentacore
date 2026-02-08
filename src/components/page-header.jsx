import { ChevronRight, Home, Slash } from "lucide-react";
import { Link } from "react-router-dom";

export default function PageHeader({ title, breadcrumb }) {
  return (
    <div className="relative pt-48 pb-24 bg-[var(--color-background)] overflow-hidden border-b border-[var(--color-border)]">
      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(var(--color-foreground) 1px, transparent 1px), linear-gradient(90deg, var(--color-foreground) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Radial Fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-background)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Technical Breadcrumb */}
          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-[var(--color-card)]/80 border border-[var(--color-border)] rounded-full backdrop-blur-md mb-10 shadow-sm animate-fade-in-up">
            <Link
              to="/"
              className="text-[var(--color-muted-foreground)] hover:text-[var(--color-primary)] transition-colors flex items-center gap-2"
            >
              <Home size={16} />
              <span className="text-xs font-bold uppercase tracking-widest">
                Home
              </span>
            </Link>
            <Slash
              size={12}
              className="text-[var(--color-border)] -rotate-12"
            />
            <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest">
              {breadcrumb || title}
            </span>
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-[var(--color-foreground)] tracking-tighter mb-8 max-w-4xl leading-[0.9]">
            {title}
          </h1>

          <div className="w-32 h-2 bg-[var(--color-primary)] rounded-full" />
        </div>
      </div>
    </div>
  );
}
