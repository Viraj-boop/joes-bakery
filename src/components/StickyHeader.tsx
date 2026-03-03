import { useState, useEffect } from "react";
import { Phone, Star, DollarSign, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Desserts", href: "#specialties" },
  { label: "Daily Menu", href: "#offerings" },
  { label: "Holidays", href: "#holidays" },
  { label: "About", href: "#about" },
  { label: "Location", href: "#location" },
  { label: "Order", href: "#order" },
];

const StickyHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-[var(--shadow-warm)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-bakery flex items-center justify-between px-4 py-3 md:px-8">
        <a href="#" className="font-heading text-xl font-bold text-primary md:text-2xl">
          Joe's Sicilian Bakery
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm font-medium text-foreground/80 transition-colors hover:text-bakery-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <span className="inline-flex items-center gap-1 rounded-full bg-bakery-red/10 px-3 py-1 text-xs font-semibold text-bakery-red">
            <DollarSign className="h-3 w-3" />
            Cash Only
          </span>
          <a
            href="https://www.yelp.com/biz/joes-sicilian-bakery-bayside"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-bakery-red px-3 py-1 text-xs font-semibold text-bakery-red-foreground"
          >
            <Star className="h-3 w-3 fill-current" />
            4.5 on Yelp
          </a>
          <Button variant="cta" size="sm" asChild>
            <a href="tel:+17182252272">
              <Phone className="h-4 w-4" />
              (718) 225-2272
            </a>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="text-primary lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-card/95 backdrop-blur-md lg:hidden">
          <nav className="container-bakery flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 font-body text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-bakery-gold"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3">
              <span className="inline-flex items-center gap-1 rounded-full bg-bakery-red/10 px-3 py-1 text-xs font-semibold text-bakery-red">
                <DollarSign className="h-3 w-3" />
                Cash Only
              </span>
              <Button variant="cta" size="sm" asChild>
                <a href="tel:+17182252272">
                  <Phone className="h-4 w-4" />
                  Call Now
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default StickyHeader;
