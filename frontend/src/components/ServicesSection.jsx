import { Scissors, ArrowRight, Crown, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { useData } from "../context/DataContext";
import { useInView } from "../hooks/useInView";

const categoryIcons = {
  haircut: Scissors,
  combo: Scissors,
  beard: Scissors,
  special: Zap,
  premium: Crown,
};

export const ServicesSection = () => {
  const { data } = useData();
  const services = data.services;
  const siteConfig = data.siteConfig;
  const [ref, isInView] = useInView();

  return (
    <section id="services" className="py-20 lg:py-32 bg-[#0A0A0A] relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C8A97E]/20 to-transparent" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-[#C8A97E]" />
            <span className="text-[#C8A97E] text-xs tracking-[0.25em] uppercase font-medium">
              Služby & Ceník
            </span>
            <div className="w-8 h-[1px] bg-[#C8A97E]" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F0E8] mb-4">
            Co pro vás <span className="text-[#C8A97E]">děláme</span>
          </h2>
          <p className="text-[#F5F0E8]/50 max-w-xl mx-auto text-sm sm:text-base">
            Vyberte si z nabídky našich služeb. Každá je prováděna s maximální precizností a péčí.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {services.map((service) => {
            const Icon = categoryIcons[service.category] || Scissors;
            return (
              <Card
                key={service.id}
                className={`group bg-[#1A1A1A] border-[#2A2520] hover:border-[#C8A97E]/30 transition-all duration-500 rounded-none overflow-hidden ${
                  service.featured ? "ring-1 ring-[#C8A97E]/20" : ""
                }`}
              >
                <CardContent className="p-6 lg:p-8 relative">
                  {service.featured && (
                    <Badge className="absolute top-4 right-4 bg-[#C8A97E]/10 text-[#C8A97E] border-[#C8A97E]/20 rounded-none text-[10px] tracking-wider uppercase hover:bg-[#C8A97E]/10">
                      Prémiová
                    </Badge>
                  )}

                  <div className="w-11 h-11 flex items-center justify-center border border-[#C8A97E]/25 mb-6 transition-all duration-500 group-hover:bg-[#C8A97E]/10 group-hover:border-[#C8A97E]/40">
                    <Icon className="w-5 h-5 text-[#C8A97E]" />
                  </div>

                  <h3 className="font-heading text-lg lg:text-xl font-bold text-[#F5F0E8] mb-1">
                    {service.name}
                  </h3>
                  <p className="text-[#F5F0E8]/30 text-[10px] tracking-widest uppercase mb-3">
                    {service.nameEn}
                  </p>

                  <p className="text-[#F5F0E8]/50 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="flex items-end justify-between border-t border-[#2A2520] pt-4">
                    <div>
                      <span className="font-heading text-2xl lg:text-3xl font-bold text-[#C8A97E]">
                        {service.price}
                      </span>
                      <span className="text-[#F5F0E8]/40 text-sm ml-1.5">
                        {service.currency}
                      </span>
                    </div>
                    <a
                      href={siteConfig.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#C8A97E]/50 hover:text-[#C8A97E] transition-colors duration-300 flex items-center gap-1 text-xs tracking-wide uppercase group/link"
                    >
                      Rezervovat
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <p className="text-center text-[#F5F0E8]/25 text-xs mt-8 tracking-wide">
          *Ceny jsou orientační podle nejnovějších dostupných údajů z rezervačního systému.
        </p>
      </div>
    </section>
  );
};
