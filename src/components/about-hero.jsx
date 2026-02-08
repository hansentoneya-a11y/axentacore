import SectionLayout from "./section-layout";
import { Zap, Target, Hexagon } from "lucide-react";
import contactInfo from "../data/contactInfo";

export default function AboutHero() {
  const hero = {
    title: " reshaping the digital landscape",
    subtitle: `About ${contactInfo.companyNameShort}`,
    description:
      "We are a collective of strategists, engineers, and creatives who believe that data without imagination is noise, and creativity without data is art. We blend both to create commerce.",
  };

  return (
    <SectionLayout className="bg-[var(--color-card)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
        {/* Text Content */}
        <div className="relative z-10 order-2 lg:order-1">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-[var(--color-secondary)]/30 border-l-4 border-[var(--color-primary)] mb-8">
            <span className="text-[var(--color-foreground)] font-bold text-xs uppercase tracking-[0.2em]">
              {hero.subtitle}
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[var(--color-foreground)] mb-8 leading-[1] tracking-tight">
            We are{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]">
              {contactInfo.companyNameShort}
            </span>
            . <br />
            Engineers of Growth.
          </h2>

          <p className="text-xl text-[var(--color-muted-foreground)] mb-12 leading-relaxed max-w-xl font-medium">
            {hero.description}
          </p>

          <div className="flex gap-12 pt-10 border-t border-[var(--color-border)]">
            {[
              { val: "10+", label: "Years Exp" },
              { val: "500+", label: "Projects" },
              { val: "$50M", label: "Rev Gen" },
            ].map((stat, i) => (
              <div key={i}>
                <span className="block text-4xl font-extrabold text-[var(--color-foreground)] tracking-tight">
                  {stat.val}
                </span>
                <span className="text-xs font-bold text-[var(--color-muted-foreground)] uppercase tracking-wider mt-1 block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Grid */}
        <div className="relative order-1 lg:order-2 h-full min-h-[500px]">
          {/* Back Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--color-secondary)] rounded-full blur-[120px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-2 gap-6 w-full h-full">
            <div className="space-y-6 pt-12">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=600"
                alt="Team Strategy"
                className="w-full aspect-[3/4] object-cover rounded-[2rem] shadow-2xl border-4 border-[var(--color-card)] rotate-[-3deg] hover:rotate-0 transition-transform duration-500"
              />
              <div className="p-6 bg-[var(--color-background)] rounded-[2rem] rounded-tr-none shadow-xl">
                <Hexagon
                  className="text-[var(--color-primary)] mb-4"
                  size={32}
                />
                <p className="text-[var(--color-foreground)] text-sm font-bold">
                  Strategic Core
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-[var(--color-background)] border border-[var(--color-border)] rounded-[2rem] rounded-bl-none shadow-xl flex items-center justify-center aspect-square">
                <Target
                  className="text-[var(--color-primary)] w-16 h-16"
                  strokeWidth={1.5}
                />
              </div>
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600"
                alt="Planning Session"
                className="w-full aspect-[3/4] object-cover rounded-[2rem] shadow-2xl border-4 border-[var(--color-card)] rotate-[3deg] hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
