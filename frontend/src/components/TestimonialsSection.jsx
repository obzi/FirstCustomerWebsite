import { useState, useEffect } from "react";
import { Star, Quote, RefreshCw } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { useData } from "../context/DataContext";
import { useInView } from "../hooks/useInView";

export const TestimonialsSection = () => {
  const { data } = useData();
  const aboutContent = data.aboutContent;
  const [ref, isInView] = useInView();
  const [reviews, setReviews] = useState([]);
  const [googleRating, setGoogleRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch("/api/reviews.php");
        if (res.ok) {
          const data = await res.json();
          if (data.reviews && data.reviews.length > 0) {
            setReviews(data.reviews);
            setGoogleRating(data.rating || 0);
            setTotalReviews(data.totalReviews || 0);
          }
        }
      } catch {
        // PHP not available (dev mode) - use empty
      } finally {
        setReviewsLoading(false);
      }
    };
    fetchReviews();
  }, []);

  const displayReviews = reviews.length > 0 ? reviews.slice(0, 5) : [];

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
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-[#C8A97E]" />
            <span className="text-[#C8A97E] text-xs tracking-[0.25em] uppercase font-medium">
              Google recenze
            </span>
            <div className="w-8 h-[1px] bg-[#C8A97E]" />
          </div>
          {googleRating > 0 && (
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.round(googleRating) ? "fill-[#C8A97E] text-[#C8A97E]" : "text-[#2A2520]"}`}
                  />
                ))}
              </div>
              <span className="text-[#C8A97E] font-heading text-lg font-bold">{googleRating.toFixed(1)}</span>
              {totalReviews > 0 && (
                <span className="text-[#F5F0E8]/30 text-sm">({totalReviews} recenzí)</span>
              )}
            </div>
          )}
        </div>

        {reviewsLoading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-5 h-5 text-[#C8A97E]/40 animate-spin" />
            <span className="text-[#F5F0E8]/30 text-sm ml-3">Načítání recenzí...</span>
          </div>
        ) : displayReviews.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayReviews.map((review, idx) => (
              <Card
                key={idx}
                className="group bg-[#1A1A1A] border-[#2A2520] hover:border-[#C8A97E]/25 transition-all duration-500 rounded-none"
              >
                <CardContent className="p-6 relative">
                  <Quote className="w-7 h-7 text-[#C8A97E]/15 mb-4" />

                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < review.rating ? "fill-[#C8A97E] text-[#C8A97E]" : "text-[#2A2520]"}`}
                      />
                    ))}
                  </div>

                  {review.text && (
                    <p className="text-[#F5F0E8]/60 text-sm leading-relaxed mb-6 italic line-clamp-4">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  )}

                  <div className="border-t border-[#2A2520] pt-4 flex items-center gap-3">
                    {review.photo && (
                      <img src={review.photo} alt="" className="w-8 h-8 rounded-full object-cover" />
                    )}
                    <div>
                      <p className="font-heading font-semibold text-[#F5F0E8] text-sm">
                        {review.name}
                      </p>
                      {review.time && (
                        <p className="text-[#F5F0E8]/25 text-[10px] tracking-wide mt-0.5">
                          {review.time}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-center text-[#F5F0E8]/25 text-sm py-8">
            Recenze budou dostupné po nasazení na hosting s PHP.
          </p>
        )}
      </div>
    </section>
  );
};
