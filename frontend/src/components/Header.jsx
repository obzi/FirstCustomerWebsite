import { useState, useEffect } from "react";
import { Menu, X, Phone, Scissors } from "lucide-react";
import { Button } from "./ui/button";
import { useData } from "../context/DataContext";

const navLinks = [
  { label: "O nás", href: "#about" },
  { label: "Služby", href: "#services" },
  { label: "Recenze", href: "#testimonials" },
  { label: "Kontakt", href: "#contact" },
];

export const Header = () => {
  const { data } = useData();
  const siteConfig = data.siteConfig;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen
          ? "bg-[#0A0A0A]/95 backdrop-blur-xl shadow-lg shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2.5 group"
          >
            <Scissors className="w-6 h-6 text-[#C8A97E] transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-heading text-xl lg:text-2xl font-bold text-[#F5F0E8] tracking-[0.15em]">
              MARINO
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-[#F5F0E8]/70 hover:text-[#C8A97E] transition-colors duration-300 text-sm tracking-wide uppercase font-medium"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-5">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 text-[#F5F0E8]/60 hover:text-[#C8A97E] transition-colors duration-300"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">{siteConfig.phone}</span>
            </a>
            <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer">
              <Button className="bg-[#C8A97E] hover:bg-[#D4B896] text-[#0A0A0A] font-semibold px-6 py-2.5 rounded-none tracking-wider text-xs uppercase transition-all duration-300 hover:shadow-lg hover:shadow-[#C8A97E]/20">
                Rezervovat
              </Button>
            </a>
          </div>

          <button
            className="md:hidden text-[#F5F0E8] p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isMobileMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-4 space-y-1 border-t border-[#C8A97E]/20 bg-[#0A0A0A]/95 backdrop-blur-xl -mx-4 px-4 sm:-mx-6 sm:px-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="block w-full text-left text-[#F5F0E8]/70 hover:text-[#C8A97E] hover:bg-[#C8A97E]/5 transition-colors duration-300 py-3 px-2 text-sm tracking-wide uppercase"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 space-y-3 border-t border-[#2A2520]">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-2 text-[#F5F0E8]/60 hover:text-[#C8A97E] transition-colors duration-300 px-2"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">{siteConfig.phone}</span>
              </a>
              <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" className="block px-2">
                <Button className="w-full bg-[#C8A97E] hover:bg-[#D4B896] text-[#0A0A0A] font-semibold rounded-none tracking-wider text-xs uppercase">
                  Rezervovat termín
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
