import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, ChevronLeft, ChevronRight } from "lucide-react";
import rainbowCookies from "@/assets/rainbow-cookies.jpg";
import cannoli from "@/assets/cannoli.jpg";
import carrotCake from "@/assets/carrot-cake.jpg";

const slides = [
  { image: rainbowCookies, alt: "Handmade Italian Rainbow Cookies" },
  { image: cannoli, alt: "Fresh Sicilian Cannoli with Ricotta" },
  { image: carrotCake, alt: "Signature 9-inch Carrot Cake" },
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + slides.length) % slides.length);
  const next = () => setCurrent((c) => (c + 1) % slides.length);

  return (
    <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img
            src={slides[current].image}
            alt={slides[current].alt}
            className="h-full w-full object-cover"
            loading={current === 0 ? "eager" : "lazy"}
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-bakery-espresso/80 via-bakery-espresso/40 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container-bakery px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="max-w-2xl"
          >
            <p className="mb-3 font-body text-sm font-semibold uppercase tracking-[0.2em] text-bakery-gold">
              Est. 1975 · Bayside, Queens
            </p>
            <h1 className="mb-6 font-heading text-4xl font-bold leading-tight text-bakery-cream md:text-6xl lg:text-7xl">
              Queens' Favorite Italian Bakery Since 1975
            </h1>
            <p className="mb-8 max-w-lg font-body text-lg text-bakery-cream/80">
              Three generations of Sicilian baking traditions, brought fresh to your table every morning.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="hero" size="xl" asChild>
                <a href="#specialties">View Our Desserts</a>
              </Button>
              <Button variant="hero-outline" size="xl" asChild>
                <a href="tel:+17182252272">
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Carousel controls */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-bakery-cream/20 p-2 text-bakery-cream backdrop-blur-sm transition hover:bg-bakery-cream/40"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-bakery-cream/20 p-2 text-bakery-cream backdrop-blur-sm transition hover:bg-bakery-cream/40"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all ${
              i === current ? "w-8 bg-bakery-gold" : "w-2 bg-bakery-cream/50"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
