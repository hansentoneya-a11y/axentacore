import { Link } from "react-router-dom";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";
import { ArrowRight } from "lucide-react";

const process = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We deep dive into your business model, auditing current performance and identifying gaps.",
  },
  {
    step: "02",
    title: "Strategy",
    description:
      "We architect a bespoke roadmap focusing on high-impact channels and measurable KPIs.",
  },
  {
    step: "03",
    title: "Execution",
    description:
      "Our creative and technical teams launch campaigns with precision and agility.",
  },
  {
    step: "04",
    title: "Scale",
    description:
      "We analyze data loops to optimize performance and aggressively scale winning tactics.",
  },
];

export default function HowWeWorkSection() {
  return (
    <SectionLayout>
      <SectionHeader
        subtitle="The Process"
        title="From Concept to Conversion"
        description="Our workflow is transparent, agile, and focused entirely on your bottom line."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative mt-20">
        {/* Connecting Line */}
        <div className="hidden lg:block absolute top-12 left-0 w-full h-[1px] bg-[var(--color-border)] z-0"></div>

        {process.map((item, index) => (
          <div key={index} className="relative z-10 group">
            {/* Circle Marker */}
            <div className="w-6 h-6 rounded-full bg-[var(--color-primary)] border-4 border-[var(--color-background)] mb-8 transition-transform group-hover:scale-150"></div>

            <div className="pr-4">
              {/* Big Number */}
              <div className="text-8xl font-bold text-[var(--color-border)]/40 absolute -top-10 -right-4 z-[-1] select-none group-hover:text-[var(--color-secondary)] transition-colors">
                {item.step}
              </div>

              <h3 className="text-2xl font-bold text-[var(--color-foreground)] mb-4 mt-2">
                {item.title}
              </h3>
              <p className="text-[var(--color-muted-foreground)] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 flex justify-center">
        <div className="p-1 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] shadow-lg hover:shadow-xl transition-shadow">
          <Link
            to="/contact-us"
            className="flex items-center gap-4 px-8 py-4 rounded-full bg-[var(--color-foreground)] text-white font-bold hover:bg-[var(--color-primary)] transition-colors"
          >
            Start Your Project <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </SectionLayout>
  );
}
