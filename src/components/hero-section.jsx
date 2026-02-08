import SectionLayout from "./section-layout";
import { Link } from "react-router-dom";
import { ArrowUpRight, PlayCircle, Trophy, Users } from "lucide-react";
import contactInfo from "../data/contactInfo";

export default function HeroSection() {
  const { tagline, description } = contactInfo;

  return (
    <SectionLayout className="pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Content */}
        <div className="lg:col-span-7 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/5 mb-8">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-primary)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[var(--color-primary)]"></span>
            </span>
            <span className="text-sm font-bold text-[var(--color-primary)] tracking-wide uppercase">
              #1 Digital Agency 2026
            </span>
          </div>

          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tighter text-[var(--color-foreground)] leading-[0.95] mb-8">
            {tagline.split(" ")[0]}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-muted)]">
              {tagline.split(" ").slice(1).join(" ")}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-[var(--color-muted-foreground)] max-w-xl leading-relaxed mb-10 border-l-4 border-[var(--color-primary)] pl-6">
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/contact-us"
              className="h-14 px-8 flex items-center justify-center text-base font-bold text-[var(--color-primary-foreground)] bg-[var(--color-foreground)] rounded-xl hover:bg-[var(--color-primary)] transition-all shadow-xl hover:shadow-[var(--color-primary)]/30 hover:-translate-y-1"
            >
              Start Your Growth
              <ArrowUpRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/service"
              className="h-14 px-8 flex items-center justify-center text-base font-bold text-[var(--color-foreground)] bg-transparent border-2 border-[var(--color-foreground)] rounded-xl hover:bg-[var(--color-foreground)] hover:text-[var(--color-background)] transition-all"
            >
              <PlayCircle className="mr-2 h-5 w-5" />
              How We Work
            </Link>
          </div>
        </div>

        {/* Visual Content */}
        <div className="lg:col-span-5 relative">
          {/* Main Hero Image */}
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700 ease-out border-4 border-[var(--color-card)]">
            <img
              // Corrected Direct Image URL below
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
              alt="Digital Team Strategy"
              className="w-full h-[600px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-foreground)]/80 to-transparent"></div>

            {/* Content overlaid on image */}
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <p className="text-lg font-medium opacity-90">
                Revenue Generated
              </p>
              <h3 className="text-5xl font-bold mt-2">$40M+</h3>
            </div>
          </div>

          {/* Floating Card 1 */}
          <div className="absolute -left-12 top-20 bg-[var(--color-card)] p-5 rounded-2xl shadow-xl border border-[var(--color-border)] animate-bounce duration-[4000ms]">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 text-green-600 rounded-xl">
                <Trophy size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--color-muted)]">
                  Awards Won
                </p>
                <p className="text-xl font-bold text-[var(--color-foreground)]">
                  15+ Global
                </p>
              </div>
            </div>
          </div>

          {/* Floating Card 2 */}
          <div className="absolute -right-6 bottom-32 bg-[var(--color-card)] p-5 rounded-2xl shadow-xl border border-[var(--color-border)] animate-bounce duration-[5000ms] delay-700">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden"
                  >
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 20}`}
                      alt="user"
                    />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--color-foreground)]">
                  500+ Clients
                </p>
                <div className="flex text-[var(--color-primary)] text-xs">
                  ★★★★★
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
