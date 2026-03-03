import { motion } from "framer-motion";
import { MapPin, Clock, Phone, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";

const LocationSection = () => {
  return (
    <section id="location" className="section-padding bg-background">
      <div className="container-bakery">
        <div className="mb-12 text-center md:mb-16">
          <p className="mb-2 font-body text-sm font-semibold uppercase tracking-[0.2em] text-bakery-gold">
            Come Visit Us
          </p>
          <h2 className="mb-4 font-heading text-3xl font-bold text-primary md:text-5xl">
            Find Our Bakery
          </h2>
          <div className="gold-divider" />
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bakery-gold/10">
                <MapPin className="h-6 w-6 text-bakery-gold" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-primary">Address</h3>
                <p className="font-body text-muted-foreground">
                  212-16 48th Ave<br />Bayside, NY 11364
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bakery-gold/10">
                <Phone className="h-6 w-6 text-bakery-gold" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-primary">Phone</h3>
                <a href="tel:+17182252272" className="font-body text-muted-foreground hover:text-bakery-gold transition">
                  (718) 225-2272
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bakery-gold/10">
                <Clock className="h-6 w-6 text-bakery-gold" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-primary">Hours</h3>
                <div className="space-y-1 font-body text-sm text-muted-foreground">
                  <p>Tuesday – Saturday: 7:00 AM – 6:00 PM</p>
                  <p>Sunday: 7:00 AM – 3:00 PM</p>
                  <p>Monday: Closed</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-bakery-red/10">
                <DollarSign className="h-6 w-6 text-bakery-red" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-primary">Payment</h3>
                <p className="font-body text-muted-foreground">
                  <strong className="text-bakery-red">Cash Only</strong> — ATM available nearby
                </p>
              </div>
            </div>

            <Button variant="cta" size="lg" asChild className="mt-4">
              <a
                href="https://maps.google.com/?q=212-16+48th+Ave+Bayside+NY+11364"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin className="h-4 w-4" />
                Get Directions
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-lg shadow-[var(--shadow-warm-lg)]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.5!2d-73.765!3d40.7585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s212-16+48th+Ave%2C+Bayside%2C+NY+11364!5e0!3m2!1sen!2sus!4v1"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Joe's Sicilian Bakery location on Google Maps"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
