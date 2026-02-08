import { useState } from "react";
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
} from "lucide-react";
import SectionHeader from "./section-header";
import SectionLayout from "./section-layout";
import contactInfo from "../data/contactInfo";

const testimonials = [
  {
    quote: `${contactInfo.companyNameShort} transformed our digital presence. Their strategic approach resulted in a 300% increase in qualified leads.`,
    author: "Sarah Johnson",
    position: "Marketing Director",
    company: "TechFlow Solutions",
  },
  {
    quote: `Working with ${contactInfo.companyNameShort} has been a game-changer. They helped us build an engaged community of over 50K followers.`,
    author: "Michael Chen",
    position: "CEO",
    company: "Urban Fitness Co",
  },
  {
    quote: `The ROI we've seen is incredible. They truly understand how to drive results that matter to our bottom line.`,
    author: "Emily Rodriguez",
    position: "Founder",
    company: "GreenLeaf Organics",
  },
  {
    quote: `Professional, responsive, and results-driven. They exceeded our expectations in every way. Highly recommend!`,
    author: "David Park",
    position: "VP of Marketing",
    company: "FinanceHub",
  },
];

export default function TestimonialSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % testimonials.length);
  const prev = () =>
    setCurrent((current - 1 + testimonials.length) % testimonials.length);

  return (
    <SectionLayout className="bg-[var(--color-secondary)]/20 border-y border-[var(--color-border)]">
      <SectionHeader
        subtitle="Client Intel"
        title="Trusted Partners"
        description="Our reputation is built on the success of our partners. Here is the feedback from the front lines."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
        {/* Main Feature Card */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="flex-1 relative bg-[var(--color-card)] p-10 md:p-14 rounded-[2rem] border border-[var(--color-border)] shadow-2xl flex flex-col justify-center min-h-[400px]">
            <Quote
              className="text-[var(--color-secondary)] fill-[var(--color-secondary)] absolute top-10 right-10 transform rotate-12"
              size={120}
            />

            <div className="relative z-10 space-y-8">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-[var(--color-primary)] text-[var(--color-primary)]"
                  />
                ))}
              </div>

              <blockquote className="text-3xl md:text-4xl font-medium text-[var(--color-foreground)] leading-tight tracking-tight">
                "{testimonials[current].quote}"
              </blockquote>

              <div className="flex items-center gap-5 pt-6 border-t border-[var(--color-border)]/50">
                <div className="w-16 h-16 rounded-2xl bg-[var(--color-primary)] flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-[var(--color-primary)]/20">
                  {testimonials[current].author.charAt(0)}
                </div>
                <div>
                  <div className="text-xl font-bold text-[var(--color-foreground)]">
                    {testimonials[current].author}
                  </div>
                  <div className="text-sm font-medium text-[var(--color-muted-foreground)]">
                    {testimonials[current].position}{" "}
                    <span className="text-[var(--color-primary)]">•</span>{" "}
                    {testimonials[current].company}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={prev}
              className="p-4 rounded-full bg-[var(--color-background)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="p-4 rounded-full bg-[var(--color-background)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* List Selector */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--color-muted-foreground)] mb-4 pl-2">
            Recent Feedback
          </h3>
          {testimonials.map((item, index) => (
            <div
              key={index}
              onClick={() => setCurrent(index)}
              className={`group p-6 rounded-2xl cursor-pointer border transition-all duration-300 ${
                current === index
                  ? "bg-[var(--color-card)] border-[var(--color-primary)] shadow-lg scale-105 z-10"
                  : "bg-transparent border-transparent hover:bg-[var(--color-card)] hover:border-[var(--color-border)] opacity-60 hover:opacity-100"
              }`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`p-2 rounded-lg ${
                    current === index
                      ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                      : "bg-[var(--color-secondary)]/50 text-[var(--color-muted-foreground)]"
                  }`}
                >
                  <MessageSquare size={18} />
                </div>
                <div>
                  <div className="text-base font-bold text-[var(--color-foreground)]">
                    {item.company}
                  </div>
                  <div className="text-xs font-medium text-[var(--color-muted-foreground)]">
                    {item.author}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionLayout>
  );
}
