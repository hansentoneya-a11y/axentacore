import SectionLayout from "./section-layout";
import SectionHeader from "./section-header";
import { data } from "../data/data";
import contactInfo from "../data/contactInfo";

export default function NarrativeSection() {
  return (
    <SectionLayout className="bg-[var(--color-background)]">
      <SectionHeader
        subtitle="Our Philosophy"
        title="More Than Just Development"
        description="We don't just write code; we architect scalable web solutions that drive business growth."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 mt-16">
        {data.about.narrative.map((item, index) => (
          <div key={index} className="group relative h-full">
            {/* Card Content */}
            <div className="relative h-full bg-[var(--color-card)] rounded-[2rem] p-10 border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden flex flex-col justify-between">
              {/* Giant Watermark Number */}
              <div className="absolute -right-6 -top-10 text-[180px] font-black text-[var(--color-foreground)] opacity-[0.03] group-hover:opacity-[0.06] group-hover:text-[var(--color-primary)] transition-all duration-500 leading-none select-none pointer-events-none rotate-12 group-hover:rotate-0">
                {index + 1}
              </div>

              <div className="relative z-10">
                <div className="w-16 h-2 bg-[var(--color-secondary)] mb-8 group-hover:bg-[var(--color-primary)] group-hover:w-full transition-all duration-700 rounded-full" />

                <h3 className="text-3xl font-bold text-[var(--color-foreground)] mb-6 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-lg text-[var(--color-muted-foreground)] leading-relaxed font-medium">
                  {item.title === "Our Story" && (
                    <span className="font-bold text-[var(--color-primary)]">
                      {contactInfo.companyNameShort}{" "}
                    </span>
                  )}
                  {item.content}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
