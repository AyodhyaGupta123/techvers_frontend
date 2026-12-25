import { Bot, Blocks, Megaphone } from "lucide-react";

const serviceGroups = [
  {
    number: "01",
    id: "product-engineering",
    title: "Product engineering",
    description: "Digital products and platforms made for the way your business works.",
    icon: Blocks,
    color: "oklch(0.72 0.19 48)",
    slugs: [
      "web-development",
      "mobile-app-development",
      "software-development",
      "ecommerce-development",
      "website-maintenance",
    ],
  },
  {
    number: "02",
    id: "ai-automation",
    title: "AI & automation",
    description: "Connected tools that make customer conversations and team workflows easier.",
    icon: Bot,
    color: "oklch(0.72 0.18 210)",
    slugs: [
      "ai-solutions",
      "ai-chatbots",
      "whatsapp-integration",
      "business-automation",
    ],
  },
  {
    number: "03",
    id: "digital-growth",
    title: "Digital growth & creative",
    description: "Build a recognizable brand, reach the right audience and grow with intent.",
    icon: Megaphone,
    color: "oklch(0.78 0.17 35)",
    slugs: [
      "social-media-marketing",
      "meta-ads",
      "seo-digital-marketing",
      "video-editing",
      "branding-graphic-design",
    ],
  },
];

export default serviceGroups;
