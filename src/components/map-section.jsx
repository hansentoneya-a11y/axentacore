import { MapPin, Navigation } from "lucide-react";
import contactInfo from "../data/contactInfo";

export default function MapSection() {
  return (
    <div className="w-full h-[600px] relative overflow-hidden bg-[var(--color-secondary)]">
      {/* Grayscale & High Contrast Filter applied to map to match theme */}
      <iframe
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        marginHeight="0"
        marginWidth="0"
        title="Office Location"
        src={contactInfo.location}
        className="relative z-0 opacity-70 mix-blend-multiply"
        style={{ filter: "grayscale(100%) contrast(1.2) brightness(1.1)" }}
      ></iframe>

      {/* Overlay Gradient for seamless integration */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-background)] via-transparent to-[var(--color-background)] pointer-events-none opacity-50"></div>

      {/* Floating Info Card */}
      <div className="absolute bottom-12 left-4 right-4 md:left-12 md:w-auto md:right-auto">
        <div className="bg-[var(--color-card)]/90 backdrop-blur-2xl p-8 rounded-3xl shadow-2xl border border-[var(--color-border)] flex flex-col md:flex-row items-start gap-6 max-w-lg">
          <div className="flex-shrink-0 w-14 h-14 bg-[var(--color-primary)] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[var(--color-primary)]/30">
            <MapPin size={28} />
          </div>

          <div className="flex-grow space-y-3">
            <div>
              <h4 className="font-bold text-[var(--color-foreground)] text-xl">
                Global Headquarters
              </h4>
              <p className="text-[var(--color-primary)] text-sm font-semibold uppercase tracking-wider">
                {contactInfo.companyName}
              </p>
            </div>

            <p className="text-[var(--color-muted-foreground)] text-base leading-relaxed">
              {contactInfo.a}
            </p>

            <div className="pt-2">
              <a
                href={contactInfo.location}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center px-5 py-2.5 rounded-lg bg-[var(--color-foreground)] text-white text-sm font-bold hover:bg-[var(--color-primary)] transition-all duration-300"
              >
                <Navigation size={16} className="mr-2" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
