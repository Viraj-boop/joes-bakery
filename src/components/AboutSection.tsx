import { motion } from "framer-motion";
import bakeryInterior from "@/assets/bakery-interior.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-secondary">
      <div className="container-bakery">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={bakeryInterior}
              alt="Inside Joe's Sicilian Bakery in Bayside Queens"
              className="rounded-lg shadow-[var(--shadow-warm-lg)]"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-2 font-body text-sm font-semibold uppercase tracking-[0.2em] text-bakery-gold">
              Our Story
            </p>
            <h2 className="mb-4 font-heading text-3xl font-bold text-primary md:text-5xl">
              A Family Tradition Since 1975
            </h2>
            <div className="gold-divider mb-6 !mx-0" />

            <div className="space-y-4 font-body text-muted-foreground">
              <p>
                Joe's Sicilian Bakery has been a cornerstone of the Bayside community for nearly 
                fifty years. Founded by Giuseppe "Joe" and his wife Maria, who brought their 
                treasured family recipes from Palermo, Sicily, our bakery has been serving 
                authentic Italian pastries, cookies, and cakes to generations of loyal customers.
              </p>
              <p>
                Today, the tradition continues with the same commitment to quality that Joe 
                established on day one: real butter, fresh ricotta, imported almonds, and 
                time-honored techniques that can't be rushed. Every cookie is hand-shaped, 
                every cannoli filled to order, and every cake decorated with care.
              </p>
              <p>
                When you walk through our doors, you're not just a customer — you're family. 
                That's the Sicilian way.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
