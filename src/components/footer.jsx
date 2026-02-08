import { Link } from "react-router-dom";
import { data } from "../data/data";
import contactInfo from "../data/contactInfo";
import {
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  return (
    // Hardcoded dark theme for footer to provide contrast and grounding
    <footer className="bg-[#0e0404] text-white pt-24 pb-8 relative overflow-hidden">
      {/* Abstract Footer Glow */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[var(--color-primary)] opacity-10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Giant CTA Header */}
        <div className="mb-20 border-b border-white/10 pb-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
                Let's create <br /> something{" "}
                <span className="text-[var(--color-primary)]">iconic.</span>
              </h2>
            </div>
            <Link
              to="/contact-us"
              className="group flex items-center gap-4 bg-white text-[#1A0505] px-8 py-4 rounded-full font-bold text-lg hover:bg-[var(--color-primary)] hover:text-white transition-all duration-300"
            >
              Start a Project
              <ArrowUpRight className="group-hover:rotate-45 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-2xl font-bold tracking-tight">
              <img
                src="logo.png" // Assumed path based on previous components
                alt="Logo"
                className="h-20 w-auto rounded-lg"
              />
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              {contactInfo.description}
            </p>
          </div>

          {/* Links Column */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Explore</h3>
            <ul className="space-y-4">
              {data.navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-white/60 hover:text-[var(--color-primary)] transition-colors flex items-center text-sm group"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Company</h3>
            <ul className="space-y-4">
              {data.footer.quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-white/60 hover:text-[var(--color-primary)] transition-colors flex items-center text-sm group"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-white">Get in touch</h3>
            <div className="space-y-5">
              {[
                {
                  icon: Building2,
                  text: contactInfo.companyName,
                  href: `/`,
                },
                {
                  icon: User,
                  text: contactInfo.contactPerson,
                  href: ``,
                },
                {
                  icon: Mail,
                  text: contactInfo.email,
                  href: `mailto:${contactInfo.email}`,
                },
                {
                  icon: Phone,
                  text: contactInfo.phone,
                  href: `tel:${contactInfo.phone}`,
                },
                { icon: MapPin, text: contactInfo.address },
              ].map((item, i) => {
                const Icon = item.icon;
                const Content = (
                  <>
                    <Icon
                      size={18}
                      className="text-[var(--color-primary)] mt-0.5"
                    />
                    <span className="text-sm text-white/70 group-hover:text-white transition-colors ml-3 leading-relaxed">
                      {item.text}
                    </span>
                  </>
                );

                return item.href ? (
                  <a
                    key={i}
                    href={item.href}
                    className="flex items-start group"
                  >
                    {Content}
                  </a>
                ) : (
                  <div key={i} className="flex items-start group">
                    {Content}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} {contactInfo.companyNameShort}.
            All rights reserved.
          </p>

          <div className="flex items-center gap-6 opacity-100 grayscale-0 hover:grayscale hover:opacity-70 transition-all duration-500">
            <img src="visa.svg" alt="Logo" className="h-6 w-auto" />
            <img src="mastercard.svg" alt="Logo" className="h-6 w-auto" />
          </div>
        </div>
      </div>
    </footer>
  );
}
