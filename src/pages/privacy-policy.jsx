import { ShieldCheck } from "lucide-react";
import PageHeader from "../components/page-header";
import SectionLayout from "../components/section-layout";
import { privacyData } from "../data/privacy";
import { Mail } from "lucide-react";
import { Phone } from "lucide-react";
import { MapPin } from "lucide-react";

export default function PrivacyPolicy() {
  const { meta, sections, contact } = privacyData;

  return (
    <>
      <PageHeader title="Privacy Policy" breadcrumb="Legal" />

      <SectionLayout className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar / Meta Info */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit space-y-8">
            <div className="bg-background rounded-2xl p-6 border border-border">
              <div className="flex items-center space-x-3 text-accent mb-4">
                <ShieldCheck size={24} />
                <span className="font-bold">Legal Document</span>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted">Last Updated</p>
                <p className="font-semibold text-primary">{meta.lastUpdated}</p>
              </div>
              <div className="w-full h-px bg-border my-6"></div>
              <p className="text-sm text-muted italic">
                Please read this policy carefully to understand our policies and
                practices regarding your information and how we will treat it.
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8">
            <div className="prose prose-lg max-w-none">
              {/* Loop through sections */}
              {sections.map((section) => (
                <div key={section.id} className="mb-10 last:mb-0">
                  <h2 className="text-2xl font-bold text-primary mb-4">
                    {section.title}
                  </h2>

                  {section.content && (
                    <p className="text-muted leading-relaxed mb-4">
                      {section.content}
                    </p>
                  )}

                  {/* Render List if exists */}
                  {section.list && (
                    <ul className="space-y-3 mt-4">
                      {section.list.map((item, index) => (
                        <li key={index} className="flex items-start text-muted">
                          <span className="mr-3 mt-1.5 w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0"></span>
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* Contact Section Specifics */}
              <div className="mt-12 p-8 bg-primary/5 rounded-2xl border border-primary/10">
                <h2 className="text-2xl font-bold text-primary mb-6">
                  {contact.sectionTitle}
                </h2>
                <p className="text-muted mb-8">{contact.intro}</p>

                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-accent shadow-sm mr-4 flex-shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-primary">
                        Email
                      </p>
                      <a
                        href={`mailto:${contact.details.email}`}
                        className="text-accent hover:underline"
                      >
                        {contact.details.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-accent shadow-sm mr-4 flex-shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-primary">
                        Phone
                      </p>
                      <a
                        href={`tel:${contact.details.phone}`}
                        className="text-muted hover:text-primary transition-colors"
                      >
                        {contact.details.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-accent shadow-sm mr-4 flex-shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-primary">
                        Address
                      </p>
                      <p className="text-muted">
                        {contact.details.companyName}
                        <br />
                        {contact.details.address}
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
