import { motion } from "framer-motion";
import { Star } from "lucide-react";
import rainbowCookies from "@/assets/rainbow-cookies.jpg";
import cannoli from "@/assets/cannoli.jpg";
import carrotCake from "@/assets/carrot-cake.jpg";

const specialties = [
  {
    name: "Rainbow Cookies",
    description: "Our signature tricolor almond cookies layered with apricot jam and dipped in chocolate. A Queens institution.",
    image: rainbowCookies,
    badge: "★ Customer Favorite",
    price: "By the pound",
  },
  {
    name: "Sicilian Cannoli",
    description: "Crispy shells filled to order with fresh sweet ricotta, chocolate chips, and dusted with powdered sugar.",
    image: cannoli,
    badge: "★ Must Try",
    price: "Per piece",
  },
  {
    name: '9" Carrot Cake',
    description: "Three layers of moist carrot cake with cream cheese frosting and walnut decoration. Perfect for any occasion.",
    image: carrotCake,
    badge: "★ Best Seller",
    price: "Whole cake",
  },
];

const FeaturedSpecialties = () => {
  return (
    <section id="specialties" className="section-padding bg-background">
      <div className="container-bakery">
        <div className="mb-12 text-center md:mb-16">
          <p className="mb-2 font-body text-sm font-semibold uppercase tracking-[0.2em] text-bakery-gold">
            Our Specialties
          </p>
          <h2 className="mb-4 font-heading text-3xl font-bold text-primary md:text-5xl">
            Featured Desserts
          </h2>
          <div className="gold-divider mb-4" />
          <p className="mx-auto max-w-xl font-body text-muted-foreground">
            Made fresh daily using recipes passed down through three generations of Sicilian bakers.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {specialties.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="card-bakery group"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-bakery-gold px-3 py-1 text-xs font-bold text-accent-foreground">
                  {item.badge}
                </span>
              </div>
              <div className="p-6">
                <div className="mb-2 flex items-center gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-bakery-gold text-bakery-gold" />
                  ))}
                </div>
                <h3 className="mb-2 font-heading text-xl font-bold text-primary">
                  {item.name}
                </h3>
                <p className="mb-3 font-body text-sm text-muted-foreground">
                  {item.description}
                </p>
                <span className="font-body text-xs font-semibold uppercase tracking-wider text-bakery-gold">
                  {item.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSpecialties;
