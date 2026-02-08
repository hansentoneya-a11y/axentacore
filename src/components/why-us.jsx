import SectionHeader from "./section-header";
import { CheckCircle2 } from "lucide-react";
import SectionLayout from "./section-layout";

const features = [
  "10+ Years of Market Mastery",
  "Data-First Methodology",
  "Proprietary Tech Stack",
  "24/7 Strategic Support",
];

export default function WhyUsSection() {
  return (
    <SectionLayout className="bg-[var(--color-foreground)] text-white overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
        {/* Left: Content */}
        <div>
          <h2 className="text-[var(--color-primary)] font-bold tracking-widest uppercase mb-4">
            Why Partner With Us
          </h2>
          <h3 className="text-5xl lg:text-7xl font-bold mb-8 leading-tight">
            We Don't Guess. <br /> We{" "}
            <span className="text-[var(--color-primary)]">Engineer.</span>
          </h3>
          <p className="text-xl text-[var(--color-border)]/80 mb-10 leading-relaxed max-w-md">
            While others rely on trends, we rely on data. Our campaigns are
            built on a foundation of rigorous analysis and creative boldness.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="text-[var(--color-primary)] flex-shrink-0" />
                <span className="font-semibold text-lg">{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 flex gap-12">
            <div>
              <p className="text-4xl font-bold text-[var(--color-primary)]">
                98%
              </p>
              <p className="text-sm opacity-70 mt-1">Retention Rate</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[var(--color-primary)]">
                500+
              </p>
              <p className="text-sm opacity-70 mt-1">Projects Shipped</p>
            </div>
          </div>
        </div>

        {/* Right: Image overlapping */}
        <div className="relative h-[600px] w-full">
          <div className="absolute right-0 top-0 w-full h-full rounded-[3rem] overflow-hidden border-8 border-[var(--color-primary)]/20">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop"
              alt="Team collaboration"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>

          {/* Decorative box */}
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[var(--color-primary)] rounded-full blur-3xl opacity-50"></div>
        </div>
      </div>
    </SectionLayout>
  );
}
