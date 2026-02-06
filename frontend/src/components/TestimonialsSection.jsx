import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { testimonials, aboutContent } from "../data/mock";
import { useInView } from "../hooks/useInView";

export const TestimonialsSection = () => {
  const [ref, isInView] = useInView();

  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-[#141414] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C8A97E]/20 to-transparent" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="text-center mb-16 lg:mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-[1px] bg-[#C8A97E]" />
            <span className="text-[#C8A97E] text-xs tracking-[0.25em] uppercase font-medium">
              Proč k nám?
            </span>
            <div className="w-8 h-[1px] bg-[#C8A97E]" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F0E8] mb-6">
            Detail, styl a{" "}
            <span className="text-[#C8A97E]">individuální přístup</span>
          </h2>
          <p className="text-[#F5F0E8]/50 max-w-2xl mx-auto text-base lg:text-lg leading-relaxed">
            {aboutContent.whyUs}
          </p>
        </div>

        <div className="mb-12">
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="w-8 h-[1px] bg-[#C8A97E]" />
            <span className="text-[#C8A97E] text-xs tracking-[0.25em] uppercase font-medium">
              Recenze zákazníků
            </span>
            <div className="w-8 h-[1px] bg-[#C8A97E]" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="group bg-[#1A1A1A] border-[#2A2520] hover:border-[#C8A97E]/25 transition-all duration-500 rounded-none"
            >
              <CardContent className="p-6 relative">
                <Quote className="w-7 h-7 text-[#C8A97E]/15 mb-4" />

                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#C8A97E] text-[#C8A97E]"
                    />
                  ))}
                </div>

                <p className="text-[#F5F0E8]/60 text-sm leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                <div className="border-t border-[#2A2520] pt-4">
                  <p className="font-heading font-semibold text-[#F5F0E8] text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-[#F5F0E8]/30 text-[10px] tracking-widest uppercase mt-1">
                    Ověřený zákazník
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
