import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";

const BakeryFooter = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-bakery section-padding !py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 font-heading text-xl font-bold text-bakery-gold">
              Joe's Sicilian Bakery
            </h3>
            <p className="mb-4 font-body text-sm text-primary-foreground/70">
              A family-owned Italian bakery proudly serving Bayside, Queens since 1975. 
              Every bite tells the story of our Sicilian heritage.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.yelp.com/biz/joes-sicilian-bakery-bayside"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-primary-foreground/10 px-3 py-1.5 text-xs font-medium text-primary-foreground transition hover:bg-primary-foreground/20"
              >
                Yelp
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-primary-foreground/10 px-3 py-1.5 text-xs font-medium text-primary-foreground transition hover:bg-primary-foreground/20"
              >
                Instagram
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-heading text-lg font-bold text-bakery-gold">Hours</h3>
            <div className="space-y-2 font-body text-sm text-primary-foreground/70">
              <div className="flex justify-between">
                <span>Tue – Sat</span>
                <span>7:00 AM – 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span>7:00 AM – 3:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Monday</span>
                <span className="text-bakery-red">Closed</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-heading text-lg font-bold text-bakery-gold">Contact</h3>
            <div className="space-y-3 font-body text-sm text-primary-foreground/70">
              <a href="tel:+17182252272" className="flex items-center gap-2 transition hover:text-bakery-gold">
                <Phone className="h-4 w-4" />
                (718) 225-2272
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>212-16 48th Ave<br />Bayside, NY 11364</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span className="font-semibold text-bakery-red">Cash Only</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-primary-foreground/10 pt-6 text-center font-body text-xs text-primary-foreground/50">
          <p>© {new Date().getFullYear()} Joe's Sicilian Bakery. All rights reserved.</p>
          <p className="mt-1">212-16 48th Ave, Bayside, NY 11364 · Health Department Score: A</p>
        </div>
      </div>
    </footer>
  );
};

export default BakeryFooter;
