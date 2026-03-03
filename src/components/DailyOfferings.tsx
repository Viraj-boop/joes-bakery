import { motion } from "framer-motion";
import pastriesDisplay from "@/assets/pastries-display.jpg";

const categories = [
  {
    title: "Italian Cookies",
    items: ["Rainbow Cookies", "Pignoli Cookies", "Biscotti", "Butter Cookies", "Sesame Cookies", "Anisette Cookies"],
  },
  {
    title: "Pastries",
    items: ["Cannoli", "Sfogliatelle", "Napoleon", "Cream Puffs", "Éclairs", "Fruit Tarts"],
  },
  {
    title: "Cakes",
    items: ["Carrot Cake", "Cheesecake", "Tiramisu", "Cassata Cake", "Rum Cake", "Custom Birthday Cakes"],
  },
  {
    title: "Breads & Savory",
    items: ["Italian Bread", "Semolina Bread", "Focaccia", "Calzones", "Pizza Rustica"],
  },
];

const DailyOfferings = () => {
  return (
    <section id="offerings" className="section-padding bg-secondary">
      <div className="container-bakery">
        <div className="mb-12 text-center md:mb-16">
          <p className="mb-2 font-body text-sm font-semibold uppercase tracking-[0.2em] text-bakery-gold">
            Fresh Every Morning
          </p>
          <h2 className="mb-4 font-heading text-3xl font-bold text-primary md:text-5xl">
            Daily Bakery Offerings
          </h2>
          <div className="gold-divider mb-4" />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={pastriesDisplay}
              alt="Italian pastries display at Joe's Sicilian Bakery"
              className="rounded-lg shadow-[var(--shadow-warm-lg)]"
              loading="lazy"
            />
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="rounded-lg border border-border bg-card p-5"
              >
                <h3 className="mb-3 font-heading text-lg font-bold text-primary">
                  {cat.title}
                </h3>
                <ul className="space-y-1.5">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 font-body text-sm text-muted-foreground">
                      <span className="h-1 w-1 rounded-full bg-bakery-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DailyOfferings;
