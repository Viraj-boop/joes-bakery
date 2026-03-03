import { Helmet } from "react-helmet-async";
import StickyHeader from "@/components/StickyHeader";
import HeroCarousel from "@/components/HeroCarousel";
import FeaturedSpecialties from "@/components/FeaturedSpecialties";
import DailyOfferings from "@/components/DailyOfferings";
import HolidaySection from "@/components/HolidaySection";
import ReviewsSlider from "@/components/ReviewsSlider";
import AboutSection from "@/components/AboutSection";
import LocationSection from "@/components/LocationSection";
import OrderForm from "@/components/OrderForm";
import BakeryFooter from "@/components/BakeryFooter";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: "Joe's Sicilian Bakery",
  image: "",
  url: "https://joessicilianbakery.com",
  telephone: "+17182252272",
  address: {
    "@type": "PostalAddress",
    streetAddress: "212-16 48th Ave",
    addressLocality: "Bayside",
    addressRegion: "NY",
    postalCode: "11364",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.7585,
    longitude: -73.765,
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "07:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "07:00", closes: "15:00" },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.5",
    reviewCount: "179",
  },
  priceRange: "$$",
  servesCuisine: "Italian, Sicilian",
  paymentAccepted: "Cash",
  description: "Family-owned Sicilian bakery in Bayside, Queens since 1975. Famous for rainbow cookies, cannoli, carrot cake, and Italian pastries.",
  additionalProperty: {
    "@type": "PropertyValue",
    name: "Health Department Score",
    value: "A",
  },
};

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Joe's Sicilian Bakery | Italian Bakery in Bayside, Queens Since 1975</title>
        <meta
          name="description"
          content="Family-owned Italian bakery in Bayside, Queens since 1975. Famous for rainbow cookies, cannoli, 9-inch carrot cake, and authentic Sicilian pastries. Cash only. Call (718) 225-2272."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://joessicilianbakery.com" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <StickyHeader />
      <main>
        <HeroCarousel />
        <FeaturedSpecialties />
        <DailyOfferings />
        <HolidaySection />
        <ReviewsSlider />
        <AboutSection />
        <LocationSection />
        <OrderForm />
      </main>
      <BakeryFooter />
    </>
  );
};

export default Index;
