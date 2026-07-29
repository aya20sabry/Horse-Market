import {
  Radio,
  Gavel,
  ShieldCheck,
  Store,
  Megaphone,
  Handshake,
  Home,
  Users,
  Award,
  Sparkles,
  Zap,
  Star,
  CheckCircle2,
  Phone,
} from "lucide-react";
import blog1 from "../assets/blog1.jpg";
import blog2 from "../assets/blog2.jpg";
import blog3 from "../assets/blog3.png";

export const IMG = {
  heroHorse:
    "https://images.unsplash.com/photo-1649966836663-572ec8b093e8?w=1000&q=80&auto=format&fit=crop",
  aboutMain:
    "https://images.unsplash.com/photo-1619368202270-e8c5569590f3?w=900&q=80&auto=format&fit=crop",
  aboutSmall:
    "https://images.unsplash.com/photo-1760206800213-97d0cc19442c?w=500&q=80&auto=format&fit=crop",
  rider:
    "https://images.unsplash.com/photo-1619368202270-e8c5569590f3?w=700&q=80&auto=format&fit=crop",
  appCorner:
    "https://images.unsplash.com/photo-1547763818-7826370c0b59?w=900&q=80&auto=format&fit=crop",
  contact:
    "https://images.unsplash.com/photo-1619275526770-d9d801bfcd8e?w=900&q=80&auto=format&fit=crop",
};

// `key` maps to a translation key in i18n (e.g. nav.home, audiences.advertisers...).
// No hardcoded text lives here anymore — text always comes from ar.json / en.json.

export const NAV_LINKS = [
  { key: "home", href: "#home" },
  { key: "about", href: "#about" },
  { key: "services", href: "#services" },
];

export const AUDIENCES = [
  { key: "advertisers", icon: Megaphone },
  { key: "traders", icon: Handshake },
  { key: "stableOwners", icon: Home },
  { key: "brokers", icon: Award },
  { key: "visitors", icon: Users },
];

export const SERVICES = [
  { key: "liveStreaming", icon: Radio },
  { key: "liveAuctions", icon: Gavel },
  { key: "verifiedListing", icon: ShieldCheck },
  { key: "createMarket", icon: Store },
];

export const WHY_US_LEFT = [
  { key: "professionalListing", icon: Sparkles },
  { key: "integratedServices", icon: Zap },
  { key: "modernExperience", icon: Star },
];

export const WHY_US_RIGHT = [
  { key: "trustedPlatform", icon: CheckCircle2 },
  { key: "electronicAuctions", icon: Gavel },
  { key: "directContact", icon: Phone },
];

export const TESTIMONIALS = [
  { key: "t1" },
  { key: "t2" },
  { key: "t3" },
];

export const BLOG = [
  { id: 1, key: "b1", img: blog3 },
  { id: 2, key: "b2", img: blog2 },
  { id: 3, key: "b3", img: blog1 },
];