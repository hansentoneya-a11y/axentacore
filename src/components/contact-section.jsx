import SectionLayout from "./section-layout";
import SectionHeader from "./section-header";
import { Send, ArrowUpRight } from "lucide-react";
import { data } from "../data/data";

export default function ContactSection() {
  const { section, info } = data.contactPage;

  return (
    <SectionLayout>
      <SectionHeader
        subtitle={section.subtitle}
        title={section.title}
        description={section.description}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Contact Info Column */}
        <div className="lg:col-span-4 space-y-6">
          {info.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.link}
                className="flex items-center p-6 bg-[var(--color-card)] rounded-2xl border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-[var(--color-secondary)]/30 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--color-primary)] transition-colors duration-300">
                  <Icon
                    size={24}
                    className="text-[var(--color-foreground)] group-hover:text-[var(--color-primary-foreground)] transition-colors"
                  />
                </div>
                <div className="ml-6 flex-1">
                  <h3 className="font-bold text-[var(--color-foreground)] text-sm uppercase tracking-wide mb-1">
                    {item.title}
                  </h3>
                  <p className="text-lg font-bold text-[var(--color-primary)] break-all leading-tight group-hover:underline">
                    {item.value}
                  </p>
                </div>
                <ArrowUpRight className="text-[var(--color-border)] group-hover:text-[var(--color-primary)] transition-colors" />
              </a>
            );
          })}

          {/* Decorative Block */}
          <div className="mt-8 p-10 bg-[var(--color-foreground)] rounded-3xl text-[var(--color-background)] relative overflow-hidden flex flex-col justify-end min-h-[200px]">
            <div className="relative z-10">
              <h4 className="font-bold text-3xl mb-2">Grow with us.</h4>
              <p className="opacity-70 text-base">
                Join 500+ companies scaling with our solutions.
              </p>
            </div>
            {/* Abstract Art */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--color-primary)] opacity-30 rounded-full blur-[60px] translate-x-10 -translate-y-10"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[var(--color-accent)] opacity-20 rounded-full blur-[40px] -translate-x-10 translate-y-10"></div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-8">
          <form className="bg-[var(--color-card)] rounded-[2rem] p-8 md:p-12 shadow-2xl border border-[var(--color-border)]">
            <h3 className="text-2xl font-bold text-[var(--color-foreground)] mb-8">
              Send a Message
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {[
                { label: "Full Name", type: "text", placeholder: "John Doe" },
                {
                  label: "Email Address",
                  type: "email",
                  placeholder: "john@company.com",
                },
                {
                  label: "Phone (Optional)",
                  type: "tel",
                  placeholder: "+1 (555) 000-0000",
                },
              ].map((field, i) => (
                <div key={i} className="space-y-2 group">
                  <label className="text-sm font-bold text-[var(--color-foreground)] uppercase tracking-wide">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    className="w-full px-5 py-4 rounded-xl bg-[var(--color-background)] border-2 border-[var(--color-border)] text-[var(--color-foreground)] font-medium focus:border-[var(--color-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--color-primary)]/10 transition-all placeholder:text-[var(--color-muted)]/50"
                  />
                </div>
              ))}

              <div className="space-y-2">
                <label className="text-sm font-bold text-[var(--color-foreground)] uppercase tracking-wide">
                  Subject
                </label>
                <div className="relative">
                  <select className="w-full px-5 py-4 rounded-xl bg-[var(--color-background)] border-2 border-[var(--color-border)] text-[var(--color-foreground)] font-medium focus:border-[var(--color-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--color-primary)]/10 transition-all appearance-none cursor-pointer">
                    <option>General Inquiry</option>
                    <option>Project Proposal</option>
                    <option>Career Opportunity</option>
                    <option>Other</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--color-foreground)]">
                    ▼
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-2">
                <label className="text-sm font-bold text-[var(--color-foreground)] uppercase tracking-wide">
                  Company Name
                </label>
                <input
                  type="text"
                  placeholder="Acme Inc."
                  className="w-full px-5 py-4 rounded-xl bg-[var(--color-background)] border-2 border-[var(--color-border)] text-[var(--color-foreground)] font-medium focus:border-[var(--color-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--color-primary)]/10 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-[var(--color-foreground)] uppercase tracking-wide">
                  Services Interested
                </label>
                <div className="relative">
                  <select className="w-full px-5 py-4 rounded-xl bg-[var(--color-background)] border-2 border-[var(--color-border)] text-[var(--color-foreground)] font-medium focus:border-[var(--color-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--color-primary)]/10 transition-all appearance-none">
                    {data.services.map((s, i) => (
                      <option key={i}>{s}</option>
                    ))}
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--color-foreground)]">
                    ▼
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2 mb-10">
              <label className="text-sm font-bold text-[var(--color-foreground)] uppercase tracking-wide">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Tell us about your goals..."
                className="w-full px-5 py-4 rounded-xl bg-[var(--color-background)] border-2 border-[var(--color-border)] text-[var(--color-foreground)] font-medium focus:border-[var(--color-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--color-primary)]/10 transition-all resize-none placeholder:text-[var(--color-muted)]/50"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full md:w-auto px-12 py-5 bg-[var(--color-primary)] text-[var(--color-primary-foreground)] font-bold text-lg rounded-xl hover:bg-[var(--color-foreground)] shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3"
            >
              <span>Send Message</span>
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </SectionLayout>
  );
}
