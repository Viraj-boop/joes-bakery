import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Send } from "lucide-react";

const cakeTypes = [
  "Carrot Cake",
  "Cheesecake",
  "Tiramisu",
  "Cassata Cake",
  "Rum Cake",
  "Custom Birthday Cake",
  "Wedding Cake",
  "Cookie Tray",
  "Other",
];

const sizes = ['6"', '8"', '9"', '10"', '12"', "Half Sheet", "Full Sheet", "N/A"];

const OrderForm = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    pickupDate: "",
    pickupTime: "",
    cakeType: "",
    size: "",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.cakeType) {
      toast.error("Please fill in all required fields.");
      return;
    }
    // Phone validation
    const phoneClean = form.phone.replace(/\D/g, "");
    if (phoneClean.length < 10) {
      toast.error("Please enter a valid phone number.");
      return;
    }
    toast.success("Order request submitted! We'll call you to confirm.", {
      description: "For urgent orders, please call (718) 225-2272 directly.",
    });
    setForm({ name: "", phone: "", pickupDate: "", pickupTime: "", cakeType: "", size: "", notes: "" });
  };

  return (
    <section id="order" className="section-padding bg-secondary">
      <div className="container-bakery">
        <div className="mx-auto max-w-2xl">
          <div className="mb-12 text-center">
            <p className="mb-2 font-body text-sm font-semibold uppercase tracking-[0.2em] text-bakery-gold">
              Place Your Order
            </p>
            <h2 className="mb-4 font-heading text-3xl font-bold text-primary md:text-5xl">
              Custom Cake Orders
            </h2>
            <div className="gold-divider mb-4" />
            <p className="font-body text-muted-foreground">
              Fill out the form below and we'll call you to confirm details and pricing. 
              For same-day orders, please call us directly.
            </p>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5 rounded-lg border border-border bg-card p-6 shadow-[var(--shadow-warm)] md:p-8"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-body text-sm font-medium text-foreground">
                  Name <span className="text-bakery-red">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  maxLength={100}
                  className="w-full rounded-md border border-input bg-background px-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-body text-sm font-medium text-foreground">
                  Phone <span className="text-bakery-red">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  maxLength={20}
                  className="w-full rounded-md border border-input bg-background px-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="(718) 555-0000"
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-body text-sm font-medium text-foreground">
                  Pickup Date
                </label>
                <input
                  type="date"
                  name="pickupDate"
                  value={form.pickupDate}
                  onChange={handleChange}
                  className="w-full rounded-md border border-input bg-background px-4 py-2.5 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-body text-sm font-medium text-foreground">
                  Pickup Time
                </label>
                <input
                  type="time"
                  name="pickupTime"
                  value={form.pickupTime}
                  onChange={handleChange}
                  className="w-full rounded-md border border-input bg-background px-4 py-2.5 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-body text-sm font-medium text-foreground">
                  Cake Type <span className="text-bakery-red">*</span>
                </label>
                <select
                  name="cakeType"
                  value={form.cakeType}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-input bg-background px-4 py-2.5 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select type...</option>
                  {cakeTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block font-body text-sm font-medium text-foreground">
                  Size
                </label>
                <select
                  name="size"
                  value={form.size}
                  onChange={handleChange}
                  className="w-full rounded-md border border-input bg-background px-4 py-2.5 font-body text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Select size...</option>
                  {sizes.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-body text-sm font-medium text-foreground">
                Special Instructions
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={3}
                maxLength={500}
                className="w-full rounded-md border border-input bg-background px-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="Color, writing, dietary needs, etc."
              />
            </div>

            <Button type="submit" variant="hero" size="lg" className="w-full">
              <Send className="h-4 w-4" />
              Submit Order Request
            </Button>

            <p className="text-center font-body text-xs text-muted-foreground">
              We'll call to confirm your order within 24 hours. Payment is cash only at pickup.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;
