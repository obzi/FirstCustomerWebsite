import { Award, Users, Clock } from "lucide-react";
import { useData } from "../context/DataContext";
import { useInView } from "../hooks/useInView";

const statIcons = [Award, Users, Clock];

export const AboutSection = () => {
  const { data } = useData();
  const aboutContent = data.aboutContent;
  const stats = data.stats;
  const images = data.images;
  const [ref, isInView] = useInView();

  return (
    <section id="about" className="py-20 lg:py-32 bg-[#141414] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C8A97E]/20 to-transparent" />

      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative group order-2 lg:order-1">
            <div className="relative overflow-hidden">
              <img
                src={images.about}
                alt="Barber při práci"
                className="w-full h-[350px] sm:h-[400px] lg:h-[520px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 border border-[#C8A97E]/15 m-3 sm:m-5 transition-all duration-700 group-hover:m-7" />
            </div>
            <div className="absolute -bottom-3 -right-3 w-20 h-20 border-r-2 border-b-2 border-[#C8A97E]/30 hidden sm:block" />
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-[1px] bg-[#C8A97E]" />
              <span className="text-[#C8A97E] text-xs tracking-[0.25em] uppercase font-medium">
                {aboutContent.title}
              </span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F0E8] mb-6 leading-tight">
              Prémiová péče pro
              <br />
              <span className="text-[#C8A97E]">moderního muže</span>
            </h2>

            <p className="text-[#F5F0E8]/65 leading-relaxed mb-5 text-base lg:text-lg">
              {aboutContent.description}
            </p>

            <p className="text-[#F5F0E8]/50 leading-relaxed mb-10 text-sm lg:text-base">
              {aboutContent.extended}
            </p>

            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              {stats.map((stat, index) => {
                const Icon = statIcons[index];
                return (
                  <div key={index} className="text-center lg:text-left">
                    <Icon className="w-5 h-5 text-[#C8A97E] mb-2 mx-auto lg:mx-0" />
                    <div className="font-heading text-2xl lg:text-3xl font-bold text-[#F5F0E8]">
                      {stat.value}
                    </div>
                    <div className="text-[#F5F0E8]/40 text-xs sm:text-sm mt-1">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
