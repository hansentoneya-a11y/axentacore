import { ArrowUpRight, TrendingUp } from "lucide-react";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";
import { Link } from "react-router-dom";

const successStories = [
  {
    company: "TechNova Systems",
    industry: "Enterprise SaaS",
    challenge: "Legacy architecture unable to handle scaling global user base.",
    solution: "Full-stack migration to modern React & Node.js microservices.",
    metrics: [
      { value: "400%", label: "Speed" },
      { value: "99.9%", label: "Uptime" },
      { value: "50%", label: "Cost Cut" },
    ],
  },
  {
    company: "GlobalPay Inc.",
    industry: "FinTech",
    challenge: "Insecure payment flows and monolithic database bottlenecks.",
    solution: "Secure cloud infrastructure and custom API development.",
    metrics: [
      { value: "10x", label: "Scale" },
      { value: "0", label: "Breaches" },
      { value: "2M+", label: "Tx/Day" },
    ],
  },
];

export default function SuccessStoriesSection() {
  return (
    <SectionLayout>
      <SectionHeader
        subtitle="Proven Impact"
        title="Engineering Success"
        description="We don't deal in fluff. We engineer robust, scalable web solutions that fundamentally transform your business operations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {successStories.map((story, index) => (
          <div
            key={index}
            className="group relative flex flex-col justify-between bg-[var(--color-card)] rounded-3xl border border-[var(--color-border)] p-1 overflow-hidden hover:border-[var(--color-foreground)] transition-colors duration-300"
          >
            {/* Top Bar Decoration */}
            <div className="h-2 w-full bg-[var(--color-secondary)] rounded-t-2xl group-hover:bg-[var(--color-primary)] transition-colors" />

            <div className="p-8 lg:p-10 flex flex-col h-full">
              {/* Header */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-3xl font-bold text-[var(--color-foreground)] mb-2">
                    {story.company}
                  </h3>
                  <div className="inline-block px-3 py-1 bg-[var(--color-secondary)]/30 rounded-md text-xs font-bold uppercase tracking-wider text-[var(--color-muted-foreground)]">
                    {story.industry}
                  </div>
                </div>
                <Link
                  to="/contact-us"
                  className="w-12 h-12 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-foreground)] hover:bg-[var(--color-foreground)] hover:text-white transition-all transform hover:rotate-45"
                >
                  <ArrowUpRight size={24} />
                </Link>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-2 mb-10">
                {story.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="bg-[var(--color-background)] p-4 rounded-xl border border-[var(--color-border)] text-center group-hover:border-[var(--color-primary)]/30 transition-colors"
                  >
                    <div className="text-2xl lg:text-3xl font-extrabold text-[var(--color-primary)] mb-1">
                      {metric.value}
                    </div>
                    <div className="text-[10px] font-bold uppercase tracking-wide text-[var(--color-muted-foreground)]">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Context */}
              <div className="mt-auto space-y-6">
                <div className="relative pl-6 border-l-2 border-[var(--color-border)]">
                  <span className="block text-xs font-bold text-[var(--color-primary)] uppercase mb-1">
                    Challenge
                  </span>
                  <p className="text-sm font-medium text-[var(--color-muted-foreground)]">
                    {story.challenge}
                  </p>
                </div>
                <div className="relative pl-6 border-l-2 border-[var(--color-foreground)]">
                  <span className="block text-xs font-bold text-[var(--color-primary)] uppercase mb-1">
                    Engineered Solution
                  </span>
                  <p className="text-sm font-medium text-[var(--color-foreground)]">
                    {story.solution}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionLayout>
  );
}
