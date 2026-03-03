import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

const reviews = [
  {
    name: "Maria G.",
    text: "Best rainbow cookies in all of New York! Been coming here for over 20 years and the quality has never changed. A true gem in Bayside.",
    rating: 5,
  },
  {
    name: "Anthony R.",
    text: "The cannoli are absolutely incredible — filled to order with the freshest ricotta. Nothing compares in Queens.",
    rating: 5,
  },
  {
    name: "Linda S.",
    text: "We order our holiday cookie trays from Joe's every Christmas. The family tradition wouldn't be the same without them.",
    rating: 5,
  },
  {
    name: "James T.",
    text: "Their carrot cake is legendary. We've had one at every birthday in our family for the past decade. Cash only, but so worth it!",
    rating: 5,
  },
  {
    name: "Sophie M.",
    text: "Walked in for a quick sfogliatelle and ended up leaving with a box of cookies too. Everything is made with so much love.",
    rating: 5,
  },
];

const ReviewsSlider = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent((c) => (c + 1) % reviews.length);

  return (
    <section className="section-padding bg-primary">
      <div className="container-bakery">
        <div className="mb-12 text-center">
          <p className="mb-2 font-body text-sm font-semibold uppercase tracking-[0.2em] text-bakery-gold">
            What Our Customers Say
          </p>
          <h2 className="mb-4 font-heading text-3xl font-bold text-primary-foreground md:text-5xl">
            Reviews
          </h2>
          <div className="gold-divider mb-4" />
          <div className="flex items-center justify-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-bakery-gold text-bakery-gold" />
              ))}
            </div>
            <span className="font-body text-sm text-primary-foreground/80">
              4.5 stars · 179 reviews on Yelp
            </span>
          </div>
        </div>

        <div className="relative mx-auto max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="rounded-lg bg-primary-foreground/10 p-8 text-center backdrop-blur-sm md:p-12"
            >
              <div className="mb-4 flex justify-center gap-1">
                {[...Array(reviews[current].rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-bakery-gold text-bakery-gold" />
                ))}
              </div>
              <p className="mb-6 font-body text-lg italic leading-relaxed text-primary-foreground/90">
                "{reviews[current].text}"
              </p>
              <p className="font-heading text-lg font-bold text-bakery-gold">
                — {reviews[current].name}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="rounded-full bg-primary-foreground/10 p-2 text-primary-foreground transition hover:bg-primary-foreground/20"
              aria-label="Previous review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current ? "w-6 bg-bakery-gold" : "w-2 bg-primary-foreground/30"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="rounded-full bg-primary-foreground/10 p-2 text-primary-foreground transition hover:bg-primary-foreground/20"
              aria-label="Next review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://www.yelp.com/biz/joes-sicilian-bakery-bayside"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-sm font-medium text-bakery-gold transition hover:underline"
          >
            Read all reviews on Yelp
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSlider;
