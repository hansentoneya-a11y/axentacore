import { ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import SectionLayout from "./section-layout";

export default function CTASection() {
  return (
    <SectionLayout className="py-12">
      <div className="relative rounded-[2.5rem] overflow-hidden bg-[var(--color-primary)] px-6 py-24 sm:px-16 sm:py-32 text-center shadow-2xl shadow-[var(--color-primary)]/40">
        {/* Grain/Noise Texture Overlay */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Abstract Shapes */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white text-xs font-bold uppercase tracking-widest border border-white/30">
            <Zap size={14} className="fill-current" />
            Limited Availability for Q1
          </div>

          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[0.95]">
            Ready to break the <br />
            <span className="text-white/80">growth ceiling?</span>
          </h2>

          <p className="text-xl text-white/90 font-medium max-w-2xl mx-auto leading-relaxed">
            Join the elite tier of brands scaling with our proprietary
            data-driven frameworks.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
            <Link
              to="/contact-us"
              className="w-full sm:w-auto h-16 inline-flex items-center justify-center px-10 text-lg font-bold text-[var(--color-primary)] bg-white rounded-2xl hover:bg-[var(--color-background)] hover:scale-105 transition-all duration-300 shadow-xl"
            >
              Start Your Project
              <ArrowRight className="ml-2 h-6 w-6" />
            </Link>

            <Link
              to="/service"
              className="w-full sm:w-auto h-16 inline-flex items-center justify-center px-10 text-lg font-bold text-white border-2 border-white/30 rounded-2xl hover:bg-white/10 hover:border-white transition-all duration-300"
            >
              View Services
            </Link>
          </div>
        </div>
      </div>
    </SectionLayout>
  );
}
