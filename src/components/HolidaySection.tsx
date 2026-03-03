import { motion } from "framer-motion";
import { Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import holidayPastries from "@/assets/holiday-pastries.jpg";

const holidays = [
  "Christmas & Holiday Cookie Trays",
  "Easter Wheat Pies & Grain Pies",
  "Thanksgiving Pies & Cakes",
  "St. Joseph's Day Zeppole",
  "Communion & Confirmation Cakes",
  "Wedding Cookie Tables",
  "Custom Birthday & Anniversary Cakes",
];

const HolidaySection = () => {
  return (
    <section id="holidays" className="section-padding bg-background">
      <div className="container-bakery">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-2 font-body text-sm font-semibold uppercase tracking-[0.2em] text-bakery-gold">
              Celebrate With Us
            </p>
            <h2 className="mb-4 font-heading text-3xl font-bold text-primary md:text-5xl">
              Holiday & Special Occasions
            </h2>
            <div className="gold-divider mb-6 !mx-0" />
            <p className="mb-6 font-body text-muted-foreground">
              From holiday cookie trays to custom celebration cakes, we've been making Queens' 
              special occasions sweeter for nearly 50 years. Place your order early — our holiday 
              items sell out fast!
            </p>

            <ul className="mb-8 space-y-3">
              {holidays.map((item) => (
                <li key={item} className="flex items-center gap-3 font-body text-sm text-foreground">
                  <Calendar className="h-4 w-4 shrink-0 text-bakery-gold" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="rounded-lg border border-bakery-gold/30 bg-bakery-gold/10 p-4">
              <p className="mb-3 font-heading text-lg font-bold text-primary">
                How to Order
              </p>
              <p className="mb-3 font-body text-sm text-muted-foreground">
                Call us at least 48 hours in advance for custom cakes and holiday orders. 
                Walk-ins welcome for daily items.
              </p>
              <Button variant="cta" size="lg" asChild>
                <a href="tel:+17182252272">
                  <Phone className="h-4 w-4" />
                  Call to Order: (718) 225-2272
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={holidayPastries}
              alt="Holiday pastry spread at Joe's Sicilian Bakery"
              className="rounded-lg shadow-[var(--shadow-warm-lg)]"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HolidaySection;
