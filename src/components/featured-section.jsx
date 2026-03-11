import {
  Check,
  ArrowUpRight,
  BarChart3,
  PieChart,
  Activity,
  Layers,
} from "lucide-react";
import SectionLayout from "./section-layout";

const featuredServices = [
  {
    category: "Custom Web Architecture",
    title: "Scalable Web Applications",
    description:
      "We build robust, high-performance web applications tailored to your exact business logic. From dynamic frontends to complex backend APIs.",
    benefits: [
      {
        title: "Modern Stacks",
        description: "React, Node.js, Next.js architecture.",
      },
      { title: "Database Design", description: "Optimized schema & indexing." },
      {
        title: "API Integration",
        description: "Seamless third-party connectivity.",
      },
    ],
    stat: { value: "100%", label: "Uptime SLA" },
  },
  {
    category: "Cloud Native",
    title: "Enterprise Cloud Solutions",
    description:
      "Migrate, optimize, and scale your infrastructure in the cloud. We ensure your platforms are secure, highly available, and ready for global traffic.",
    benefits: [
      {
        title: "AWS / Azure / GCP",
        description: "Multi-cloud operational excellence.",
      },
      { title: "CI/CD Pipelines", description: "Automated testing & deployments." },
      {
        title: "Security Audits",
        description: "Enterprise-grade data protection.",
      },
    ],
    stat: { value: "99.9%", label: "Availability" },
  },
];

export default function FeaturedServicesDeep() {
  return (
    <SectionLayout className="bg-[var(--color-background)]">
      <div className="space-y-32">
        {featuredServices.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={index}
              className={`flex flex-col lg:flex-row gap-16 lg:gap-24 items-center ${
                !isEven ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Content Side */}
              <div className="flex-1 space-y-10">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-2 text-[var(--color-primary)] font-bold tracking-[0.2em] uppercase text-sm">
                    <Layers size={14} /> // {service.category}
                  </span>

                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-foreground)] leading-[1.05]">
                    {service.title}
                  </h2>

                  <p className="text-xl text-[var(--color-muted-foreground)] leading-relaxed max-w-lg">
                    {service.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {service.benefits.map((benefit, idx) => (
                    <div
                      key={idx}
                      className="group flex items-start gap-4 p-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[var(--color-primary)] transition-all duration-300 hover:shadow-lg"
                    >
                      <div className="mt-1 w-6 h-6 rounded-full bg-[var(--color-secondary)] flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-primary)] transition-colors">
                        <Check
                          size={12}
                          className="text-[var(--color-primary)] group-hover:text-white"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-[var(--color-foreground)] text-base mb-1">
                          {benefit.title}
                        </h4>
                        <p className="text-sm text-[var(--color-muted-foreground)] font-medium">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visual Side: Abstract Data Interface */}
              <div className="flex-1 w-full perspective-[1000px]">
                <div
                  className={`relative aspect-square md:aspect-[4/3] bg-[var(--color-card)] rounded-3xl border border-[var(--color-border)] p-8 overflow-hidden transition-transform duration-700 hover:rotate-y-2 hover:rotate-x-2 shadow-2xl ${
                    isEven ? "rotate-y-[-5deg]" : "rotate-y-[5deg]"
                  }`}
                >
                  {/* Grid Background */}
                  <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:24px_24px]" />

                  <div className="relative z-10 h-full flex flex-col justify-between">
                    {/* Header */}
                    <div className="flex justify-between items-start">
                      <div className="w-14 h-14 bg-[var(--color-primary)] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-[var(--color-primary)]/30">
                        {index === 0 ? (
                          <BarChart3 size={28} />
                        ) : (
                          <PieChart size={28} />
                        )}
                      </div>
                      <div className="text-right">
                        <div className="text-5xl font-extrabold text-[var(--color-foreground)] tracking-tight">
                          {service.stat.value}
                        </div>
                        <div className="text-sm font-bold text-[var(--color-muted-foreground)] uppercase tracking-wider">
                          {service.stat.label}
                        </div>
                      </div>
                    </div>

                    {/* Dynamic Chart Bars */}
                    <div className="space-y-6 mt-auto pr-12">
                      {[1, 2, 3].map((_, i) => (
                        <div key={i} className="space-y-2 group/bar">
                          <div className="flex justify-between text-xs font-bold text-[var(--color-muted-foreground)] uppercase">
                            <span>Data Point 0{i + 1}</span>
                            <span>{85 + i * 5}%</span>
                          </div>
                          <div className="h-3 w-full bg-[var(--color-secondary)] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[var(--color-foreground)] rounded-full transition-all duration-1000 group-hover/bar:bg-[var(--color-primary)] group-hover/bar:w-[95%]"
                              style={{ width: `${60 + i * 15}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionLayout>
  );
}
