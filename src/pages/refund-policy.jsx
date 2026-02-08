import { RefreshCcw } from "lucide-react";
import PageHeader from "../components/page-header";
import SectionLayout from "../components/section-layout";
import { refundData } from "../data/refund";
import { Clock } from "lucide-react";
import { Printer } from "lucide-react";
import { AlertCircle } from "lucide-react";
import { CheckCircle2 } from "lucide-react";
import { Mail } from "lucide-react";
import { Phone } from "lucide-react";
import { MapPin } from "lucide-react";

export default function RefundPolicy() {
  const { meta, intro, importantNotice, sections, contact } = refundData;

  const handlePrint = () => {
    window.print();
  };
  return (
    <>
      <PageHeader title="Refund Policy" breadcrumb="Legal" />

      <SectionLayout className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar: Policy Meta */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit order-2 lg:order-1">
            <div className="bg-background rounded-2xl p-6 border border-border shadow-sm">
              <div className="flex items-center space-x-3 text-primary mb-6">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-accent">
                  <RefreshCcw size={20} />
                </div>
                <span className="font-bold text-lg">Policy Status</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted flex items-center">
                    <Clock size={14} className="mr-2" /> Last Updated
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
                  <span>Print Policy</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <div className="prose prose-lg max-w-none text-muted">
              {/* Intro */}
              <p className="text-lg leading-relaxed mb-8 text-primary/80 font-medium">
                {intro}
              </p>

              {/* Important Notice Alert */}
              <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-xl mb-12 flex items-start gap-4">
                <AlertCircle
                  className="text-amber-500 shrink-0 mt-1"
                  size={24}
                />
                <p className="text-amber-900/80 text-base italic leading-relaxed m-0">
                  {importantNotice}
                </p>
              </div>

              {/* Sections Loop */}
              {sections.map((section) => (
                <div key={section.id} className="mb-12 last:mb-0">
                  <h2 className="text-2xl font-bold text-primary mb-4">
                    {section.title}
                  </h2>

                  {section.content && (
                    <p className="leading-relaxed mb-4">{section.content}</p>
                  )}

                  {/* Complex List (Label + Text) */}
                  {section.list && (
                    <ul className="space-y-4 mt-4">
                      {section.list.map((item, index) => (
                        <li
                          key={index}
                          className="flex flex-col sm:flex-row sm:items-start bg-background/50 p-4 rounded-xl border border-border/50"
                        >
                          <div className="flex items-center mb-2 sm:mb-0 sm:w-1/3 shrink-0">
                            <div className="w-2 h-2 bg-accent rounded-full mr-3 shrink-0"></div>
                            <span className="font-bold text-primary text-sm uppercase tracking-wide">
                              {item.label}
                            </span>
                          </div>
                          <span className="text-sm sm:pl-4 text-muted border-l-0 sm:border-l border-border/50">
                            {item.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Simple List (Just bullet points) */}
                  {section.simpleList && (
                    <ul className="space-y-3 mt-4 ml-2">
                      {section.simpleList.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle2
                            size={18}
                            className="text-accent mr-3 mt-1 shrink-0"
                          />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* Contact Box */}
              <div className="mt-16 bg-primary rounded-2xl p-8 md:p-10 text-white relative overflow-hidden">
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4">{contact.title}</h3>
                  <p className="text-white/70 mb-8 max-w-xl">
                    {contact.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-white/10 rounded-lg shrink-0">
                        <Mail size={20} className="text-accent" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-white/50 uppercase tracking-wider block mb-1">
                          Email Support
                        </span>
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-lg font-medium hover:text-accent transition-colors"
                        >
                          {contact.email}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-white/10 rounded-lg shrink-0">
                        <Phone size={20} className="text-accent" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-white/50 uppercase tracking-wider block mb-1">
                          Phone Support
                        </span>
                        <a
                          href={`tel:${contact.phone}`}
                          className="text-lg font-medium hover:text-accent transition-colors"
                        >
                          {contact.phone}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 md:col-span-2">
                      <div className="p-2 bg-white/10 rounded-lg shrink-0">
                        <MapPin size={20} className="text-accent" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-white/50 uppercase tracking-wider block mb-1">
                          Mailing Address
                        </span>
                        <p className="text-white/90 leading-relaxed">
                          {contact.address}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-2 pt-4 border-t border-white/10">
                      <p className="text-sm text-white/60">
                        <span className="text-accent font-semibold mr-2">
                          Operating Hours:
                        </span>
                        {contact.hours}
                      </p>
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
