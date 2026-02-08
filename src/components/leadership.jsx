import { Mail, Phone, Quote, ArrowRight } from "lucide-react";
import SectionLayout from "./section-layout";
import { data } from "../data/data";

export default function LeadershipSection() {
  const { leadership } = data.about;

  return (
    <SectionLayout>
      <div className="max-w-5xl mx-auto">
        <div className="relative bg-[var(--color-card)] rounded-[3rem] p-10 md:p-20 shadow-2xl border border-[var(--color-border)] overflow-hidden">
          {/* Abstract Background Shapes */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30 pointer-events-none">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-[var(--color-primary)]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[var(--color-background)] to-transparent" />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-12 lg:gap-16">
            {/* Left: Avatar & Identity */}
            <div className="flex-shrink-0 flex flex-col items-center md:items-start text-center md:text-left space-y-6">
              <div className="relative">
                <div className="w-40 h-40 rounded-full bg-[var(--color-foreground)] flex items-center justify-center text-4xl font-bold text-[var(--color-primary-foreground)] shadow-xl ring-4 ring-[var(--color-background)]">
                  {leadership.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="absolute bottom-2 right-2 w-10 h-10 bg-[var(--color-primary)] rounded-full border-4 border-[var(--color-card)] flex items-center justify-center">
                  <Quote size={16} className="text-white" />
                </div>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-[var(--color-foreground)] leading-tight">
                  {leadership.name}
                </h2>
                <p className="text-lg font-medium text-[var(--color-primary)] tracking-wide uppercase mt-2">
                  {leadership.position}
                </p>
              </div>
            </div>

            {/* Right: Content & Contact */}
            <div className="flex-1 space-y-8">
              <div className="relative">
                <Quote
                  className="absolute -top-6 -left-8 text-[var(--color-secondary)]/50 fill-current transform rotate-180"
                  size={64}
                />
                <p className="text-2xl md:text-3xl text-[var(--color-muted-foreground)] leading-snug font-light italic relative z-10">
                  "{leadership.bio}"
                </p>
              </div>

              <div className="h-px w-full bg-[var(--color-border)]" />

              <div className="flex flex-wrap gap-4">
                <a
                  href={`mailto:${leadership.contact.email}`}
                  className="group flex items-center gap-3 px-6 py-3 rounded-xl border border-[var(--color-border)] hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] transition-all duration-300"
                >
                  <Mail
                    size={20}
                    className="text-[var(--color-primary)] group-hover:text-white transition-colors"
                  />
                  <span className="font-bold text-[var(--color-foreground)] group-hover:text-white">
                    Email Me
                  </span>
                </a>

                <a
                  href={`tel:${leadership.contact.phone}`}
                  className="group flex items-center gap-3 px-6 py-3 rounded-xl border border-[var(--color-border)] hover:bg-[var(--color-foreground)] hover:border-[var(--color-foreground)] transition-all duration-300"
                >
                  <Phone
                    size={20}
                    className="text-[var(--color-foreground)] group-hover:text-white transition-colors"
                  />
                  <span className="font-bold text-[var(--color-foreground)] group-hover:text-white">
                    Call Office
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
