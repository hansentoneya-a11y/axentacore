import {
  ArrowUpRight,
  Target,
  TrendingUp,
  Users,
  Megaphone,
  BarChart3,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";

const services = [
  {
    id: 1,
    title: "SEO Optimization",
    description: "Dominate search rankings with data-backed strategies.",
    icon: TrendingUp,
    span: "md:col-span-2",
  },
  {
    id: 2,
    title: "Social Media",
    description: "Build a community that champions your brand.",
    icon: Users,
    span: "md:col-span-1",
  },
  {
    id: 3,
    title: "PPC Advertising",
    description: "Precision targeting for maximum ROI.",
    icon: Target,
    span: "md:col-span-1",
  },
  {
    id: 4,
    title: "Content Marketing",
    description: "Stories that convert readers into loyal customers.",
    icon: Megaphone,
    span: "md:col-span-2",
  },
  {
    id: 5,
    title: "Analytics",
    description: "Deep insights.",
    icon: BarChart3,
    span: "md:col-span-2",
  },
  {
    id: 6,
    title: "Brand Strategy",
    description: "Identity design.",
    icon: Zap,
    span: "md:col-span-1 lg:col-span-1",
  },
];

export default function ServicesSection() {
  return (
    <SectionLayout>
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
        <SectionHeader
          subtitle="Our Expertise"
          title="Digital Architecture"
          description="We build systems that scale. From organic growth to paid acquisition."
        />
        <Link
          to="/services"
          className="mb-24 hidden md:inline-flex items-center font-bold text-[var(--color-primary)] hover:underline decoration-2 underline-offset-4"
        >
          View All Services <ArrowUpRight className="ml-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.id}
              className={`${service.span} group relative overflow-hidden bg-[var(--color-card)] p-8 rounded-3xl border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-all duration-500 hover:shadow-2xl`}
            >
              <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <ArrowUpRight className="text-[var(--color-primary)] w-8 h-8" />
              </div>

              <div className="h-14 w-14 rounded-2xl bg-[var(--color-secondary)]/30 flex items-center justify-center mb-6 text-[var(--color-foreground)] group-hover:scale-110 transition-transform duration-500">
                <Icon size={28} strokeWidth={1.5} />
              </div>

              <h3 className="text-2xl font-bold text-[var(--color-foreground)] mb-3">
                {service.title}
              </h3>
              <p className="text-[var(--color-muted-foreground)] font-medium">
                {service.description}
              </p>

              <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--color-primary)] transition-all duration-500 group-hover:w-full" />
            </div>
          );
        })}
      </div>
    </SectionLayout>
  );
}
