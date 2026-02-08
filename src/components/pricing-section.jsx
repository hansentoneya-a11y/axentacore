import React from "react";
import { Link } from "react-router-dom";
import { Check, Zap, ArrowRight, ShieldCheck } from "lucide-react";
import SectionLayout from "./section-layout";
import SectionHeader from "./section-header";
import { data } from "../data/data";

export default function PricingSection() {
  const { header, tiers } = data.pricing;

  return (
    <SectionLayout className="bg-[var(--color-background)]">
      <SectionHeader
        subtitle={header.subtitle}
        title={header.title}
        description={header.description}
        centered={true}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start mt-12">
        {tiers.map((tier) => {
          const isPopular = tier.isPopular;
          return (
            <div
              key={tier.id}
              className={`
                relative flex flex-col p-10 rounded-[2rem] transition-all duration-500 h-full group
                ${
                  isPopular
                    ? "bg-[var(--color-card)] ring-4 ring-[var(--color-primary)]/20 border border-[var(--color-primary)] shadow-2xl z-10 scale-105"
                    : "bg-[var(--color-card)]/50 border border-[var(--color-border)] hover:bg-[var(--color-card)] hover:shadow-xl hover:-translate-y-1"
                }
              `}
            >
              {/* Popular Badge */}
              {isPopular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[var(--color-primary)] text-[var(--color-primary-foreground)] px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest flex items-center shadow-lg shadow-[var(--color-primary)]/30">
                  <Zap size={14} className="mr-2 fill-current" />
                  Most Popular
                </div>
              )}

              {/* Header */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-[var(--color-foreground)] mb-2">
                  {tier.name}
                </h3>
                <p className="text-sm text-[var(--color-muted)] font-medium mb-6">
                  {tier.description}
                </p>
                <div className="flex items-baseline gap-1">
                  {tier.price !== "Custom" && (
                    <span className="text-4xl font-light text-[var(--color-muted-foreground)]">
                      $
                    </span>
                  )}
                  <span className="text-6xl font-bold text-[var(--color-foreground)] tracking-tight">
                    {tier.price}
                  </span>
                  <span className="text-sm font-bold text-[var(--color-muted)] uppercase tracking-wide">
                    / {tier.period}
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-[var(--color-border)] mb-8 group-hover:bg-[var(--color-primary)]/30 transition-colors duration-500" />

              {/* Features */}
              <ul className="flex-1 space-y-5 mb-10">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <div
                      className={`mt-0.5 mr-4 flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full ${
                        isPopular
                          ? "bg-[var(--color-primary)] text-white"
                          : "bg-[var(--color-secondary)] text-[var(--color-foreground)]"
                      }`}
                    >
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className="text-base font-medium text-[var(--color-foreground)]/80">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                to="/contact-us"
                className={`
                  w-full py-4 rounded-xl font-bold text-center transition-all duration-300 flex items-center justify-center gap-2
                  ${
                    isPopular
                      ? "bg-[var(--color-foreground)] text-[var(--color-primary-foreground)] hover:bg-[var(--color-primary)] hover:shadow-lg"
                      : "bg-transparent border-2 border-[var(--color-foreground)] text-[var(--color-foreground)] hover:bg-[var(--color-foreground)] hover:text-[var(--color-background)]"
                  }
                `}
              >
                {tier.buttonText}
                <ArrowRight size={18} />
              </Link>
            </div>
          );
        })}
      </div>

      {/* Trust Footer */}
      <div className="mt-24 text-center">
        <p className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest text-[var(--color-muted)] mb-8">
          <ShieldCheck size={16} />
          Trusted by Industry Leaders
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
          {["ACME Corp", "GlobalTech", "Nebula", "Circle"].map((brand, i) => (
            <h4
              key={i}
              className="text-2xl font-black text-[var(--color-foreground)] tracking-tighter"
            >
              {brand}
            </h4>
          ))}
        </div>
      </div>
    </SectionLayout>
  );
}
