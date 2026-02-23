import { ChevronDown, Calendar, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { useData } from "../context/DataContext";

export const HeroSection = () => {
  const { data } = useData();
  const siteConfig = data.siteConfig;
  const images = data.images;
  const scrollToServices = () => {
    const el = document.querySelector("#services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={images.hero}
          alt="Marino Barber Shop interiér"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/50 to-[#0A0A0A]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <div className="w-16 h-[1px] bg-[#C8A97E] mx-auto mb-8 animate-fade-in" />

        <p className="text-[#C8A97E] text-xs sm:text-sm tracking-[0.35em] uppercase mb-6 animate-fade-in-up font-medium">
          Prémiový pánský barber shop v Brně
        </p>

        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#F5F0E8] leading-[1.1] mb-6 animate-fade-in-up [animation-delay:200ms]">
          Precizní střihy a grooming
          <br />
          <span className="text-[#C8A97E]">{siteConfig.subtitle}</span>
        </h1>

        <p className="text-[#F5F0E8]/50 text-base md:text-lg max-w-2xl mx-auto mb-12 animate-fade-in-up [animation-delay:400ms] leading-relaxed">
          Kde se snoubí preciznost, styl a osobní přístup. Každý střih je šitý na míru vašim představám.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up [animation-delay:600ms]">
          <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer">
            <Button className="bg-[#C8A97E] hover:bg-[#D4B896] text-[#0A0A0A] font-semibold px-8 py-6 rounded-none tracking-wider text-xs sm:text-sm uppercase transition-all duration-300 hover:shadow-xl hover:shadow-[#C8A97E]/20 group">
              <Calendar className="w-4 h-4 mr-2" />
              Rezervovat termín
              <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </a>
          <Button
            variant="outline"
            className="border-[#F5F0E8]/20 text-[#F5F0E8] hover:bg-[#F5F0E8]/5 hover:border-[#C8A97E]/50 px-8 py-6 rounded-none tracking-wider text-xs sm:text-sm uppercase transition-all duration-300 bg-transparent"
            onClick={scrollToServices}
          >
            Prohlédnout služby
          </Button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-5 h-5 text-[#C8A97E]/50" />
      </div>
    </section>
  );
};
