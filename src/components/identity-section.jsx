import SectionLayout from "./section-layout";
import { data } from "../data/data";

export default function IdentitySection() {
  return (
    <SectionLayout className="bg-[var(--color-background)]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.about.identity.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="group relative p-8 bg-[var(--color-card)] rounded-3xl border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-all duration-500 hover:shadow-xl overflow-hidden"
            >
              {/* Background Glow on Hover */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary)]/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -translate-y-1/2 translate-x-1/2" />

              <div className="relative z-10 flex flex-col h-full">
                <div className="w-16 h-16 bg-[var(--color-secondary)]/30 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[var(--color-primary)] group-hover:scale-110 transition-all duration-500">
                  <Icon
                    size={32}
                    className="text-[var(--color-foreground)] group-hover:text-[var(--color-primary-foreground)] transition-colors"
                  />
                </div>

                <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-3 group-hover:translate-x-1 transition-transform duration-300">
                  {item.title}
                </h3>

                <p className="text-[var(--color-muted)] text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </SectionLayout>
  );
}
