import { FileText } from "lucide-react";
import PageHeader from "../components/page-header";
import SectionLayout from "../components/section-layout";
import { termsData } from "../data/terms";
import { Calendar } from "lucide-react";
import { Printer } from "lucide-react";

export default function TermsConditions() {
  const { meta, intro, sections, contact } = termsData;

  const handlePrint = () => {
    window.print();
  };
  return (
    <>
      <PageHeader title="Terms & Conditions" breadcrumb="Legal" />

      <SectionLayout className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Sidebar: Document Meta */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit order-2 lg:order-1">
            <div className="bg-background rounded-2xl p-6 border border-border shadow-sm">
              <div className="flex items-center space-x-3 text-primary mb-6">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent">
                  <FileText size={20} />
                </div>
                <span className="font-bold text-lg">Agreement Status</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted flex items-center">
                    <Calendar size={14} className="mr-2" /> Effective
                  </span>
                  <span className="font-semibold text-primary">
                    {meta.lastUpdated}
                  </span>
                </div>

                <div className="w-full h-px bg-border"></div>

                <button
                  onClick={handlePrint}
                  className="w-full py-3 flex items-center justify-center space-x-2 border border-border rounded-xl text-primary font-medium hover:bg-white hover:border-accent hover:text-accent transition-all duration-300 group"
                >
                  <Printer size={16} />
                  <span>Print Agreement</span>
                </button>
              </div>
            </div>

            {/* Quick Navigation (Optional decorative element) */}
            <div className="mt-6 hidden lg:block px-4">
              <p className="text-xs font-bold text-muted uppercase tracking-wider mb-3">
                Contents
              </p>
              <ul className="space-y-2 text-sm text-muted/80">
                {sections.map((s) => (
                  <li
                    key={s.id}
                    className="hover:text-accent cursor-default truncate"
                  >
                    {s.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="prose prose-lg max-w-none text-muted">
              {/* Intro */}
              <p className="text-lg leading-relaxed mb-10 text-primary/80 font-medium">
                {intro}
              </p>

              {/* Sections Loop */}
              {sections.map((section) => (
                <div
                  key={section.id}
                  className="mb-12 last:mb-0 scroll-mt-32"
                  id={`section-${section.id}`}
                >
                  <h2 className="text-2xl font-bold text-primary mb-4 flex items-center">
                    {section.title}
                  </h2>

                  {section.content && (
                    <p className="leading-relaxed mb-4">{section.content}</p>
                  )}

                  {section.list && (
                    <ul className="space-y-3 mt-4 mb-4">
                      {section.list.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <div className="mr-4 mt-1.5 w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0"></div>
                          <span className="leading-relaxed text-foreground/80">
                            {typeof item === "string" ? (
                              item
                            ) : (
                              <>
                                <strong className="text-foreground">{item.label}:</strong>{" "}
                                {item.text}
                              </>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.footer && (
                    <p className="mt-4 italic text-sm border-l-2 border-accent/30 pl-4 py-1">
                      {section.footer}
                    </p>
                  )}
                </div>
              ))}

              {/* Contact Box */}
              <div className="mt-16 bg-primary rounded-2xl p-8 md:p-10 text-white relative overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4">{contact.title}</h3>
                  <p className="text-white/70 mb-8 max-w-xl">
                    {contact.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                        Email Us
                      </span>
                      <a
                        href={`mailto:${contact.email}`}
                        className="block text-lg font-medium hover:text-accent transition-colors"
                      >
                        {contact.email}
                      </a>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                        Call Us
                      </span>
                      <a
                        href={`tel:${contact.phone}`}
                        className="block text-lg font-medium hover:text-accent transition-colors"
                      >
                        {contact.phone}
                      </a>
                    </div>

                    <div className="md:col-span-2 space-y-1 pt-2">
                      <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                        Office Address
                      </span>
                      <p className="text-white/90">{contact.address}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionLayout>
    </>
  );
}
