import { MapPin, Phone, Clock, Calendar, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { useData } from "../context/DataContext";
import { useInView } from "../hooks/useInView";

export const ContactSection = () => {
  const { data } = useData();
  const siteConfig = data.siteConfig;
  const openingHours = data.openingHours;
  const [ref, isInView] = useInView();
  const today = new Date().getDay();
  const todayIndex = today === 0 ? 6 : today - 1;

  return (
    <section id="contact" className="py-20 lg:py-32 bg-[#0A0A0A] relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C8A97E]/20 to-transparent" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-[#C8A97E]" />
            <span className="text-[#C8A97E] text-xs tracking-[0.25em] uppercase font-medium">
              Kontakt
            </span>
            <div className="w-8 h-[1px] bg-[#C8A97E]" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F0E8] mb-4">
            Kde nás <span className="text-[#C8A97E]">najdete</span>
          </h2>
          <p className="text-[#F5F0E8]/50 max-w-xl mx-auto text-sm sm:text-base">
            Rezervujte si svůj termín online nebo nám zavolejte. Těšíme se na vás!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#1A1A1A] border border-[#2A2520] p-6 group hover:border-[#C8A97E]/25 transition-all duration-300">
                <MapPin className="w-5 h-5 text-[#C8A97E] mb-3" />
                <h3 className="font-heading font-semibold text-[#F5F0E8] text-sm mb-2">
                  Adresa
                </h3>
                <p className="text-[#F5F0E8]/50 text-sm leading-relaxed">
                  {siteConfig.address}
                  <br />
                  {siteConfig.city}
                </p>
              </div>

              <div className="bg-[#1A1A1A] border border-[#2A2520] p-6 group hover:border-[#C8A97E]/25 transition-all duration-300">
                <Phone className="w-5 h-5 text-[#C8A97E] mb-3" />
                <h3 className="font-heading font-semibold text-[#F5F0E8] text-sm mb-2">
                  Telefon
                </h3>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="text-[#F5F0E8]/50 hover:text-[#C8A97E] transition-colors duration-300 text-sm"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="bg-[#1A1A1A] border border-[#2A2520] p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-5 h-5 text-[#C8A97E]" />
                <h3 className="font-heading font-semibold text-[#F5F0E8]">
                  Otevírací doba
                </h3>
              </div>
              <div className="space-y-0">
                {openingHours.map((item, index) => (
                  <div
                    key={item.day}
                    className={`flex justify-between items-center py-3 border-b border-[#2A2520]/60 last:border-0 ${
                      index === todayIndex ? "" : ""
                    }`}
                  >
                    <span
                      className={`text-sm flex items-center gap-2 ${
                        index === todayIndex
                          ? "font-semibold text-[#C8A97E]"
                          : "text-[#F5F0E8]/60"
                      }`}
                    >
                      {item.day}
                      {index === todayIndex && (
                        <span className="text-[9px] bg-[#C8A97E]/15 text-[#C8A97E] px-2 py-0.5 tracking-widest uppercase">
                          Dnes
                        </span>
                      )}
                    </span>
                    <span
                      className={`text-sm ${
                        item.isOpen
                          ? index === todayIndex
                            ? "text-[#C8A97E] font-semibold"
                            : "text-[#F5F0E8]/50"
                          : "text-[#F5F0E8]/25"
                      }`}
                    >
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button className="w-full bg-[#C8A97E] hover:bg-[#D4B896] text-[#0A0A0A] font-semibold py-6 rounded-none tracking-wider text-xs uppercase transition-all duration-300 group">
                  <Calendar className="w-4 h-4 mr-2" />
                  Rezervovat online
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </a>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button
                  variant="outline"
                  className="w-full border-[#F5F0E8]/15 text-[#F5F0E8] hover:bg-[#F5F0E8]/5 hover:border-[#C8A97E]/40 py-6 rounded-none tracking-wider text-xs uppercase transition-all duration-300 bg-transparent group"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Navigovat
                </Button>
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="h-full min-h-[400px] lg:min-h-full border border-[#2A2520] overflow-hidden">
              <iframe
                src={siteConfig.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Marino Barber Shop - mapa"
                className="w-full h-full grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
