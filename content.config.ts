// ─── Single source of truth for all client content ───────────────────────────
// Edit this file to customize the site. All pages read from here.

export const siteConfig = {
  // Business info
  businessName: "Placeholder Heating & Cooling",
  tagline: "Comfort All Year Round",
  description:
    "Factory-trained HVAC technicians keeping your home comfortable in every season. Fast response, fair pricing, and work backed by our satisfaction guarantee.",

  // Contact
  phone: "(000) 000-0000",
  email: "hello@example.com",
  address: "123 Main St",
  city: "Salt Lake City",
  state: "UT",
  zip: "84101",
  serviceArea: "Greater Salt Lake City area",

  // Services
  services: [
    {
      name: "AC Installation & Repair",
      description: "Central air, mini-splits, and window units — installed, repaired, and maintained by certified technicians.",
    },
    {
      name: "Furnace & Heating",
      description: "Gas furnace installation, tune-ups, and emergency repairs to keep you warm all winter long.",
    },
    {
      name: "Heat Pump Services",
      description: "Heat pump installation and repair for efficient year-round heating and cooling in one system.",
    },
    {
      name: "Duct Cleaning & Sealing",
      description: "Improve air quality and efficiency with professional duct cleaning, sealing, and insulation services.",
    },
    {
      name: "Thermostat & Controls",
      description: "Smart thermostat installation and programming so you can control your comfort from anywhere.",
    },
    {
      name: "Seasonal Maintenance",
      description: "Spring and fall tune-ups to extend equipment life, prevent breakdowns, and keep warranties valid.",
    },
  ],

  // Design
  primaryColor: "#0D9488",

  // Social
  instagramUrl: "",
  facebookUrl: "",
  googleBusinessUrl: "",

  // Images
  logoFile: "logo.svg",
  heroFile: "hero.svg",
  galleryFiles: [] as string[],
};
