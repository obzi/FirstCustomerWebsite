import { Scissors, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { useData } from "../context/DataContext";

const navLinks = [
  { label: "O nás", href: "#about" },
  { label: "Služby", href: "#services" },
  { label: "Recenze", href: "#testimonials" },
  { label: "Kontakt", href: "#contact" },
];

export const Footer = () => {
  const { data } = useData();
  const siteConfig = data.siteConfig;
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0E0E0E] border-t border-[#2A2520] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 lg:py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2.5 group mb-4"
            >
              <Scissors className="w-5 h-5 text-[#C8A97E] transition-transform duration-500 group-hover:rotate-45" />
              <span className="font-heading text-lg font-bold text-[#F5F0E8] tracking-[0.15em]">
                MARINO
              </span>
            </button>
            <p className="text-[#F5F0E8]/35 text-sm leading-relaxed max-w-xs">
              Prémiový pánský barber shop v Brně‑Králově Poli. Precizní střihy a osobní přístup.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-[#F5F0E8] text-xs mb-5 tracking-[0.2em] uppercase">
              Navigace
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-[#F5F0E8]/40 hover:text-[#C8A97E] transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-[#F5F0E8] text-xs mb-5 tracking-[0.2em] uppercase">
              Kontakt
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-2 text-[#F5F0E8]/40 hover:text-[#C8A97E] transition-colors duration-300 text-sm"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-2 text-[#F5F0E8]/40 text-sm">
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                <span>
                  {siteConfig.address}
                  <br />
                  {siteConfig.city}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-[#F5F0E8] text-xs mb-5 tracking-[0.2em] uppercase">
              Rezervace
            </h4>
            <a
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#C8A97E] hover:text-[#D4B896] transition-colors duration-300 text-sm group"
            >
              Online rezervace
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="py-6 border-t border-[#2A2520]/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[#F5F0E8]/20 text-xs tracking-wide">
            &copy; {currentYear} Marino Barber Shop. Všechna práva vyhrazena.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-[#F5F0E8]/20 hover:text-[#C8A97E] transition-colors duration-300 text-xs tracking-wide uppercase"
          >
            Zpět nahoru
          </button>
        </div>
      </div>
    </footer>
  );
};
