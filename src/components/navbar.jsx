import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { data } from "../data/data";
import { X, Menu, ArrowRight, Zap } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "pt-4 pb-2" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`
            relative flex items-center justify-between px-6 py-4 rounded-2xl
            transition-all duration-300 border border-transparent
            ${
              scrolled
                ? "bg-[var(--color-card)]/90 backdrop-blur-md shadow-xl border-[var(--color-border)]"
                : "bg-transparent"
            }
          `}
          >
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src="logo.png" // Assumed path based on previous components
                alt="Logo"
                className="h-12 w-auto rounded-lg"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center bg-[var(--color-background)]/50 px-2 py-1 rounded-full border border-[var(--color-border)]/50 backdrop-blur-sm">
              {data.navigation.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`relative px-5 py-2 text-sm font-semibold transition-all duration-300 rounded-full ${
                      isActive
                        ? "text-[var(--color-primary)] bg-[var(--color-card)] shadow-sm"
                        : "text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <Link
                to="/contact-us"
                className="group relative inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-[var(--color-primary-foreground)] bg-[var(--color-foreground)] rounded-xl overflow-hidden transition-all hover:bg-[var(--color-primary)] hover:shadow-lg hover:-translate-y-0.5"
              >
                <span className="relative z-10">Start Project</span>
                <ArrowRight
                  size={16}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-[var(--color-foreground)] hover:bg-[var(--color-secondary)] rounded-lg transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[var(--color-background)] transition-all duration-500 md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-8 pt-32">
          {data.navigation.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="group flex items-center justify-between py-6 border-b border-[var(--color-border)] text-3xl font-bold text-[var(--color-foreground)] hover:text-[var(--color-primary)] transition-colors"
            >
              <span>{item.name}</span>
              <ArrowRight className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </Link>
          ))}
          <Link
            to="/contact-us"
            onClick={() => setIsOpen(false)}
            className="mt-auto flex items-center justify-center gap-3 px-8 py-5 text-xl font-bold text-[var(--color-primary-foreground)] bg-[var(--color-primary)] rounded-xl"
          >
            Get Started <ArrowRight />
          </Link>
        </div>
      </div>
    </>
  );
}
