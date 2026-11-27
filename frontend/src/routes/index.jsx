import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { ProductCard } from "@/components/site/ProductCard";
import {
  listCategories,
  listProducts,
  CURATED_BASKETO_PRODUCTS,
} from "@backend/functions/products.functions";
import {
  ArrowRight,
  Truck,
  Leaf,
  ShieldCheck,
  Sparkles,
  Zap,
  Clock,
  Tag,
  Star,
  Copy,
  Check,
  Percent,
  Flame,
} from "lucide-react";
import heroProduce from "@/assets/hero-produce.jpg";
import { toast } from "sonner";
/**
 * Shared product grid classes.
 * Every product section on the homepage uses the SAME number of columns so that
 * product cards (and therefore product images) render at an identical size
 * across "Fresh Fruits & Hydroponic Greens", "Dairy & Bakery",
 * "Premium California Almonds, Basmati & Raw Honey",
 * "Customer Favorites" and "Full Catalog".
 */
const PRODUCT_GRID_CLASS =
  "grid grid-cols-2 gap-2.5 sm:gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-4";

const catsQO = () => queryOptions({ queryKey: ["categories"], queryFn: () => listCategories() });
const featuredQO = () =>
  queryOptions({
    queryKey: ["products", "featured"],
    queryFn: () => listProducts({ data: { featured: true } }),
  });
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Basketo — Farm-fresh groceries delivered in minutes" },
      {
        name: "description",
        content:
          "Shop hand-picked fruits, vegetables, dairy, beauty and daily essentials. Delivered fresh in 15 minutes.",
      },
    ],
  }),
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(catsQO()),
      context.queryClient.ensureQueryData(featuredQO()),
    ]);
  },
  component: HomePage,
});
const VOUCHERS = [
  {
    code: "SUPER100",
    title: "Instant ₹100 OFF",
    sub: "On orders above ₹999",
    color: "from-amber-500 to-rose-500",
    badge: "Most Popular",
  },
  {
    code: "FLIPKART50",
    title: "Flat ₹50 OFF",
    sub: "On orders above ₹499",
    color: "from-emerald-600 to-teal-500",
    badge: "Daily Essential",
  },
  {
    code: "FREESHIP",
    title: "Zero Delivery Fee",
    sub: "On all fresh orders above ₹299",
    color: "from-blue-600 to-indigo-600",
    badge: "15-Min Express",
  },
  {
    code: "FRESH20",
    title: "Flat 20% OFF",
    sub: "Valid on first grocery checkout",
    color: "from-purple-600 to-pink-500",
    badge: "New User",
  },
];
const TESTIMONIALS = [
  {
    name: "Pooja Sharma",
    city: "Bhubaneswar",
    rating: 5,
    comment:
      "Ordered organic spinach and strawberries at 8:05 AM, rider arrived at 8:18 AM! Crisp leaves, zero bruising.",
    product: "Organic Greens Box",
  },
  {
    name: "Arjun Verma",
    city: "Mumbai",
    rating: 5,
    comment:
      "Basketo has completely replaced my weekend supermarket trips. Pricing is fair, discounts work automatically.",
    product: "Daily Dairy & Bakery",
  },
  {
    name: "Sneha Reddy",
    city: "Hyderabad",
    rating: 5,
    comment:
      "Love the instant refund guarantee and live delivery tracking. Top-tier quality and responsive support.",
    product: "Fresh Alphonso Mangoes",
  },
];
function HomePage() {
  const { data: cats } = useSuspenseQuery(catsQO());
  const { data: featured } = useSuspenseQuery(featuredQO());
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("all");
  const [copiedCode, setCopiedCode] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  // Flash Sale Timer calculation
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 18, seconds: 45 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 4, minutes: 30, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  function handleCopyVoucher(code) {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    toast.success(`Coupon code ${code} copied! Apply at checkout.`);
    setTimeout(() => setCopiedCode(null), 3000);
  }
  function handleSubscribeNewsletter(e) {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    setSubscribed(true);
    toast.success("Thank you for subscribing! Check your inbox for ₹150 welcome discount.");
    setNewsletterEmail("");
  }
  const filteredFeatured =
    activeCategoryFilter === "all"
      ? featured
      : featured.filter((p) => p.category_id === activeCategoryFilter);
  // Curated subsets for dedicated aisles
  const fruitAndVeggiePicks = CURATED_BASKETO_PRODUCTS.filter((p) =>
    [
      "bk-1",
      "bk-2",
      "bk-5",
      "bk-9",
      "bk-10",
      "bk-11",
      "bk-19",
      "bk-20",
      "bk-24",
      "bk-31",
      "bk-32",
      "bk-34",
      "bk-35",
      "bk-36",
    ].includes(p.id),
  );
  const dairyAndBakeryPicks = CURATED_BASKETO_PRODUCTS.filter((p) =>
    ["bk-3", "bk-4", "bk-6", "bk-7", "bk-8", "bk-21", "bk-22", "bk-33"].includes(p.id),
  );
  const pantryAndDryFruitsPicks = CURATED_BASKETO_PRODUCTS.filter((p) =>
    [
      "bk-13",
      "bk-14",
      "bk-15",
      "bk-16",
      "bk-17",
      "bk-18",
      "bk-23",
      "bk-25",
      "bk-26",
      "bk-27",
      "bk-28",
      "bk-29",
      "bk-30",
      "bk-37",
      "bk-38",
      "bk-39",
      "bk-40",
      "bk-41",
      "bk-42",
      "bk-43",
      "bk-44",
    ].includes(p.id),
  );
  return _jsxs("div", {
    className: "bk-storefront min-h-screen bg-slate-50/50 pb-28 sm:pb-0 overflow-x-hidden",
    children: [
      _jsx(Navbar, {}),
      _jsx(Hero, {}),
      _jsx("section", {
        className: "mx-auto max-w-7xl px-3 sm:px-6 my-6 sm:my-8",
        children: _jsx("div", {
          className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
          children: VOUCHERS.map((v) =>
            _jsxs(
              "div",
              {
                className:
                  "relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3.5 sm:p-4 shadow-xs transition hover:shadow-md hover:border-slate-300",
                children: [
                  _jsxs("div", {
                    className: "flex items-start justify-between gap-2",
                    children: [
                      _jsxs("div", {
                        children: [
                          _jsx("span", {
                            className:
                              "inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-1",
                            children: v.badge,
                          }),
                          _jsx("h3", {
                            className:
                              "font-display text-sm sm:text-base font-extrabold text-slate-900",
                            children: v.title,
                          }),
                          _jsx("p", {
                            className: "text-xs text-slate-500 mt-0.5",
                            children: v.sub,
                          }),
                        ],
                      }),
                      _jsx("div", {
                        className: `grid h-8 w-8 sm:h-9 sm:w-9 shrink-0 place-items-center rounded-xl bg-linear-to-r ${v.color} text-white shadow-xs`,
                        children: _jsx(Percent, { className: "h-4 w-4" }),
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    className:
                      "mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5",
                    children: [
                      _jsx("span", {
                        className:
                          "font-mono text-xs font-black tracking-widest text-slate-800 bg-slate-100 px-2 py-0.5 rounded-lg",
                        children: v.code,
                      }),
                      _jsx("button", {
                        type: "button",
                        onClick: () => handleCopyVoucher(v.code),
                        className:
                          "inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 cursor-pointer",
                        children:
                          copiedCode === v.code
                            ? _jsxs(_Fragment, {
                                children: [
                                  _jsx(Check, { className: "h-3.5 w-3.5 text-emerald-600" }),
                                  _jsx("span", { children: "Copied!" }),
                                ],
                              })
                            : _jsxs(_Fragment, {
                                children: [
                                  _jsx(Copy, { className: "h-3.5 w-3.5" }),
                                  _jsx("span", { children: "Copy Code" }),
                                ],
                              }),
                      }),
                    ],
                  }),
                ],
              },
              v.code,
            ),
          ),
        }),
      }),
      _jsxs("section", {
        className: "mx-auto max-w-7xl px-3 sm:px-6 py-6 sm:py-8",
        children: [
          _jsxs("div", {
            className: "flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4 sm:mb-6",
            children: [
              _jsxs("div", {
                children: [
                  _jsxs("div", {
                    className:
                      "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700",
                    children: [
                      _jsx(Sparkles, { className: "h-3.5 w-3.5 text-emerald-600" }),
                      _jsx("span", { children: "Full Aisle Experience" }),
                    ],
                  }),
                  _jsx("h2", {
                    className:
                      "font-display text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1",
                    children: "Shop by Category",
                  }),
                  _jsx("p", {
                    className: "text-xs sm:text-sm text-slate-500 mt-0.5",
                    children:
                      "Over 2,500+ fresh items curated straight from certified farms & brands",
                  }),
                ],
              }),
              _jsxs(Link, {
                to: "/shop",
                className:
                  "inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline",
                children: [
                  _jsx("span", { children: "View All Categories" }),
                  _jsx(ArrowRight, { className: "h-3.5 w-3.5" }),
                ],
              }),
            ],
          }),
          _jsx("div", {
            className: "grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6",
            children: cats.slice(0, 12).map((c, i) =>
              _jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: 15 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { delay: Math.min(i * 0.04, 0.4) },
                  children: _jsxs(Link, {
                    to: "/shop",
                    search: { category: c.slug },
                    className:
                      "group flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-3 sm:p-4 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/60 hover:shadow-lg",
                    children: [
                      _jsx("div", {
                        className:
                          "grid h-12 w-12 sm:h-14 sm:w-14 place-items-center rounded-2xl text-xl sm:text-2xl shadow-xs transition group-hover:scale-110",
                        style: { backgroundColor: `${c.color}15` },
                        children: _jsx("span", { children: c.icon }),
                      }),
                      _jsx("h3", {
                        className:
                          "mt-2.5 text-xs sm:text-sm font-bold text-slate-800 group-hover:text-emerald-700 line-clamp-1",
                        children: c.name,
                      }),
                      _jsx("span", {
                        className: "mt-0.5 text-[10px] sm:text-[11px] font-medium text-slate-400",
                        children: "\u26A1 15m Delivery",
                      }),
                    ],
                  }),
                },
                c.id,
              ),
            ),
          }),
        ],
      }),
      _jsxs("section", {
        className: "mx-auto max-w-7xl px-3 sm:px-6 py-6",
        children: [
          _jsxs("div", {
            className: "flex items-end justify-between gap-2 mb-4",
            children: [
              _jsxs("div", {
                children: [
                  _jsxs("div", {
                    className:
                      "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700",
                    children: [
                      _jsx(Leaf, { className: "h-3.5 w-3.5 text-emerald-600" }),
                      _jsx("span", { children: "Direct Farm Harvest" }),
                    ],
                  }),
                  _jsx("h2", {
                    className:
                      "font-display text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-0.5",
                    children: "Fresh Fruits & Hydroponic Greens",
                  }),
                  _jsx("p", {
                    className: "text-xs text-slate-500",
                    children: "Naturally ripened, pesticide-free, delivered fresh in 15 mins",
                  }),
                ],
              }),
              _jsxs(Link, {
                to: "/shop",
                search: { category: "groceries" },
                className:
                  "text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1",
                children: [
                  _jsxs("span", { children: ["See All (", fruitAndVeggiePicks.length, ")"] }),
                  _jsx(ArrowRight, { className: "h-3 w-3" }),
                ],
              }),
            ],
          }),
          _jsx("div", {
            className: PRODUCT_GRID_CLASS,
            children: fruitAndVeggiePicks
              .slice(0, 8)
              .map((p, i) => _jsx(ProductCard, { product: p, index: i }, p.id)),
          }),
        ],
      }),
      _jsx("section", {
        className: "mx-auto max-w-7xl px-3 sm:px-6 my-6",
        children: _jsx("div", {
          className:
            "relative overflow-hidden rounded-3xl bg-linear-to-r from-slate-900 via-emerald-950 to-slate-900 p-5 sm:p-8 text-white shadow-xl",
          children: _jsxs("div", {
            className: "flex flex-col md:flex-row md:items-center justify-between gap-5",
            children: [
              _jsxs("div", {
                children: [
                  _jsxs("div", {
                    className:
                      "inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-black uppercase tracking-wider text-amber-300",
                    children: [
                      _jsx(Flame, { className: "h-3.5 w-3.5 fill-current" }),
                      " Lightning Fresh Deals",
                    ],
                  }),
                  _jsx("h3", {
                    className: "font-display text-xl sm:text-3xl font-black mt-2",
                    children: "Up to 45% OFF Today's Harvest",
                  }),
                  _jsx("p", {
                    className: "text-xs sm:text-sm text-slate-300 mt-1 max-w-md",
                    children:
                      "Limited daily stock direct from hydroponic & organic orchards. Delivered before ice melts!",
                  }),
                ],
              }),
              _jsxs("div", {
                className:
                  "flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-2xl p-2.5 sm:p-3 border border-white/10 shrink-0 self-start sm:self-auto",
                children: [
                  _jsx(Clock, { className: "h-4 w-4 sm:h-5 sm:w-5 text-amber-400 shrink-0 ml-1" }),
                  _jsxs("div", {
                    className: "text-center px-1.5 sm:px-2",
                    children: [
                      _jsx("span", {
                        className: "block font-mono text-lg sm:text-2xl font-black",
                        children: String(timeLeft.hours).padStart(2, "0"),
                      }),
                      _jsx("span", {
                        className:
                          "block text-[8px] sm:text-[9px] uppercase tracking-wider text-slate-300",
                        children: "Hours",
                      }),
                    ],
                  }),
                  _jsx("span", { className: "font-bold text-amber-400", children: ":" }),
                  _jsxs("div", {
                    className: "text-center px-1.5 sm:px-2",
                    children: [
                      _jsx("span", {
                        className: "block font-mono text-lg sm:text-2xl font-black",
                        children: String(timeLeft.minutes).padStart(2, "0"),
                      }),
                      _jsx("span", {
                        className:
                          "block text-[8px] sm:text-[9px] uppercase tracking-wider text-slate-300",
                        children: "Mins",
                      }),
                    ],
                  }),
                  _jsx("span", { className: "font-bold text-amber-400", children: ":" }),
                  _jsxs("div", {
                    className: "text-center px-1.5 sm:px-2",
                    children: [
                      _jsx("span", {
                        className: "block font-mono text-lg sm:text-2xl font-black",
                        children: String(timeLeft.seconds).padStart(2, "0"),
                      }),
                      _jsx("span", {
                        className:
                          "block text-[8px] sm:text-[9px] uppercase tracking-wider text-slate-300",
                        children: "Secs",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
      _jsxs("section", {
        className: "mx-auto max-w-7xl px-3 sm:px-6 py-6",
        children: [
          _jsxs("div", {
            className: "flex items-end justify-between gap-2 mb-4",
            children: [
              _jsxs("div", {
                children: [
                  _jsxs("div", {
                    className:
                      "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-700",
                    children: [
                      _jsx(Sparkles, { className: "h-3.5 w-3.5 text-amber-500" }),
                      _jsx("span", { children: "Morning Essentials" }),
                    ],
                  }),
                  _jsx("h2", {
                    className:
                      "font-display text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-0.5",
                    children: "A2 Cow Milk, Bilona Desi Ghee & Fresh Paneer",
                  }),
                  _jsx("p", {
                    className: "text-xs text-slate-500",
                    children: "Pure, unadulterated dairy from grass-fed regional cows",
                  }),
                ],
              }),
              _jsxs(Link, {
                to: "/shop",
                search: { category: "groceries" },
                className:
                  "text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1",
                children: [
                  _jsx("span", { children: "See All Dairy" }),
                  _jsx(ArrowRight, { className: "h-3 w-3" }),
                ],
              }),
            ],
          }),
          _jsx("div", {
            className: PRODUCT_GRID_CLASS,
            children: dairyAndBakeryPicks.map((p, i) =>
              _jsx(ProductCard, { product: p, index: i }, p.id),
            ),
          }),
        ],
      }),
      _jsxs("section", {
        className: "mx-auto max-w-7xl px-3 sm:px-6 py-6",
        children: [
          _jsxs("div", {
            className: "flex items-end justify-between gap-2 mb-4",
            children: [
              _jsxs("div", {
                children: [
                  _jsxs("div", {
                    className:
                      "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-700",
                    children: [
                      _jsx(Tag, { className: "h-3.5 w-3.5 text-purple-600" }),
                      _jsx("span", { children: "Pantry Staples & Dry Fruits" }),
                    ],
                  }),
                  _jsx("h2", {
                    className:
                      "font-display text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-0.5",
                    children: "Premium California Almonds, Basmati & Raw Honey",
                  }),
                  _jsx("p", {
                    className: "text-xs text-slate-500",
                    children: "100% natural, vacuum-sealed pantry nutrition",
                  }),
                ],
              }),
              _jsxs(Link, {
                to: "/shop",
                search: { category: "groceries" },
                className:
                  "text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1",
                children: [
                  _jsx("span", { children: "Browse Staples" }),
                  _jsx(ArrowRight, { className: "h-3 w-3" }),
                ],
              }),
            ],
          }),
          _jsx("div", {
            className: PRODUCT_GRID_CLASS,
            children: pantryAndDryFruitsPicks.map((p, i) =>
              _jsx(ProductCard, { product: p, index: i }, p.id),
            ),
          }),
        ],
      }),
      _jsxs("section", {
        className: "mx-auto max-w-7xl px-3 sm:px-6 py-8",
        children: [
          _jsxs("div", {
            className: "flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6",
            children: [
              _jsxs("div", {
                children: [
                  _jsxs("div", {
                    className:
                      "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700",
                    children: [
                      _jsx(Star, { className: "h-3.5 w-3.5 fill-amber-400 text-amber-400" }),
                      _jsx("span", { children: "4.5\u2605+ Top Rated" }),
                    ],
                  }),
                  _jsx("h2", {
                    className:
                      "font-display text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1",
                    children: "Customer Favorites & Full Catalog",
                  }),
                  _jsxs("p", {
                    className: "text-xs sm:text-sm text-slate-500 mt-0.5",
                    children: [
                      "Showing ",
                      filteredFeatured.length,
                      " live products ready to dispatch",
                    ],
                  }),
                ],
              }),
              _jsx("div", {
                className: "flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none",
                children: [
                  { id: "all", label: "All Items" },
                  { id: "groceries", label: "🥦 Groceries" },
                  { id: "beauty", label: "💄 Beauty" },
                  { id: "smartphones", label: "📱 Mobiles" },
                  { id: "kitchen-accessories", label: "🍽️ Kitchen" },
                  { id: "fragrances", label: "🌸 Fragrances" },
                  { id: "laptops", label: "💻 Laptops" },
                  { id: "home-decoration", label: "🪴 Home" },
                  { id: "womens-dresses", label: "👗 Fashion" },
                ].map((tab) =>
                  _jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setActiveCategoryFilter(tab.id),
                      className: `whitespace-nowrap rounded-full px-3 py-1 sm:px-3.5 sm:py-1.5 text-xs font-bold transition cursor-pointer ${
                        activeCategoryFilter === tab.id
                          ? "bg-slate-900 text-white shadow-xs"
                          : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
                      }`,
                      children: tab.label,
                    },
                    tab.id,
                  ),
                ),
              }),
            ],
          }),
          _jsx("div", {
            className: PRODUCT_GRID_CLASS,
            children: filteredFeatured.slice(0, 24).map((p, i) =>
              _jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: 15 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { delay: Math.min(i * 0.03, 0.3) },
                  children: _jsx(ProductCard, { product: p, index: i }),
                },
                p.id,
              ),
            ),
          }),
          _jsxs("div", {
            className: "mt-8 sm:mt-10 flex flex-col items-center justify-center text-center",
            children: [
              _jsxs(Link, {
                to: "/shop",
                search: activeCategoryFilter !== "all" ? { category: activeCategoryFilter } : {},
                className:
                  "inline-flex items-center gap-2 rounded-full bg-linear-to-r from-emerald-600 to-emerald-500 px-6 sm:px-8 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:shadow-emerald-600/30 transition hover:scale-102 active:scale-98",
                children: [
                  _jsxs("span", {
                    children: ["Explore Full Catalog (", featured.length, " products)"],
                  }),
                  _jsx(ArrowRight, { className: "h-4 w-4" }),
                ],
              }),
              _jsx("p", {
                className: "mt-2 text-xs text-slate-400",
                children: "Instant 15-minute dispatch from your nearest dark store hub",
              }),
            ],
          }),
        ],
      }),
      _jsx("section", {
        className: "mx-auto max-w-7xl px-3 sm:px-6 my-10 sm:my-12",
        children: _jsx("div", {
          className: "grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
          children: [
            {
              icon: Zap,
              title: "15-Minute Delivery",
              desc: "Hyperlocal dark stores ensure groceries reach your door while ice is cold.",
              color: "text-amber-500 bg-amber-50",
            },
            {
              icon: Leaf,
              title: "100% Farm Fresh",
              desc: "Daily morning procurement straight from verified regional growers and dairies.",
              color: "text-emerald-600 bg-emerald-50",
            },
            {
              icon: ShieldCheck,
              title: "Instant Replacement",
              desc: "Not 100% satisfied with freshness? Instant refund with zero questions asked.",
              color: "text-blue-600 bg-blue-50",
            },
            {
              icon: Truck,
              title: "Free Delivery > ₹499",
              desc: "Enjoy zero delivery charges across India on all qualifying household carts.",
              color: "text-purple-600 bg-purple-50",
            },
          ].map((item) =>
            _jsxs(
              "div",
              {
                className:
                  "flex items-start gap-3 sm:gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 sm:p-5 shadow-xs",
                children: [
                  _jsx("div", {
                    className: `grid h-9 w-9 sm:h-10 sm:w-10 shrink-0 place-items-center rounded-xl ${item.color}`,
                    children: _jsx(item.icon, { className: "h-5 w-5" }),
                  }),
                  _jsxs("div", {
                    children: [
                      _jsx("h4", {
                        className: "font-display text-sm font-bold text-slate-900",
                        children: item.title,
                      }),
                      _jsx("p", {
                        className: "mt-1 text-xs text-slate-500 leading-relaxed",
                        children: item.desc,
                      }),
                    ],
                  }),
                ],
              },
              item.title,
            ),
          ),
        }),
      }),
      _jsx("section", {
        className: "mx-auto max-w-7xl px-3 sm:px-6 my-10 sm:my-12",
        children: _jsx("div", {
          className:
            "relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 sm:p-10 shadow-sm",
          children: _jsxs("div", {
            className: "grid items-center gap-6 sm:gap-8 md:grid-cols-2",
            children: [
              _jsxs("div", {
                className: "relative z-10",
                children: [
                  _jsxs("span", {
                    className:
                      "inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 mb-3",
                    children: [
                      _jsx(Leaf, { className: "h-3.5 w-3.5 text-emerald-600" }),
                      "The Basketo Standard",
                    ],
                  }),
                  _jsxs("h3", {
                    className:
                      "font-display text-2xl sm:text-4xl font-black text-slate-900 leading-tight",
                    children: [
                      "Crispest greens & ripest fruits.",
                      _jsx("br", {}),
                      "Or it's 100% on us.",
                    ],
                  }),
                  _jsx("p", {
                    className:
                      "mt-3 sm:mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md",
                    children:
                      "Every apple, leafy bunch, and carton of milk is temperature-controlled and inspected before leaving our hubs. If anything fails your freshness test, tap one button in your orders tab for an instant refund.",
                  }),
                  _jsxs("div", {
                    className: "mt-5 sm:mt-6 flex flex-wrap gap-3",
                    children: [
                      _jsx(Link, {
                        to: "/shop",
                        search: { category: "groceries" },
                        className:
                          "rounded-full bg-emerald-600 px-5 sm:px-6 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition",
                        children: "Shop Fresh Greens",
                      }),
                      _jsx(Link, {
                        to: "/page/sustainability",
                        className:
                          "rounded-full border border-slate-300 px-4 sm:px-5 py-2.5 text-xs font-bold text-slate-700 hover:border-slate-400 transition",
                        children: "Learn Our Standards",
                      }),
                    ],
                  }),
                ],
              }),
              _jsx("div", {
                className:
                  "relative h-56 sm:h-80 overflow-hidden rounded-2xl shadow-inner bg-slate-100",
                children: _jsx("img", {
                  src: heroProduce,
                  alt: "Fresh farm produce",
                  loading: "lazy",
                  className:
                    "h-full w-full object-cover transition-transform duration-700 hover:scale-105",
                }),
              }),
            ],
          }),
        }),
      }),
      _jsxs("section", {
        className: "mx-auto max-w-7xl px-3 sm:px-6 my-10 sm:my-12",
        children: [
          _jsxs("div", {
            className: "text-center max-w-xl mx-auto mb-6 sm:mb-8",
            children: [
              _jsx("span", {
                className: "text-xs font-bold uppercase tracking-wider text-emerald-700",
                children: "Real Customer Love",
              }),
              _jsx("h3", {
                className: "font-display text-xl sm:text-3xl font-extrabold text-slate-900 mt-1",
                children: "Loved by 50,000+ Indian Households",
              }),
              _jsx("p", {
                className: "text-xs sm:text-sm text-slate-500 mt-1",
                children:
                  "Here is what verified shoppers in Bhubaneswar say about our 15-minute delivery.",
              }),
            ],
          }),
          _jsx("div", {
            className: "grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3",
            children: TESTIMONIALS.map((t) =>
              _jsxs(
                "div",
                {
                  className:
                    "flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-xs",
                  children: [
                    _jsxs("div", {
                      children: [
                        _jsx("div", {
                          className: "flex items-center gap-1 text-amber-400 mb-2",
                          children: [...Array(t.rating)].map((_, i) =>
                            _jsx(Star, { className: "h-3.5 w-3.5 fill-current" }, i),
                          ),
                        }),
                        _jsxs("p", {
                          className: "text-xs sm:text-sm text-slate-700 leading-relaxed italic",
                          children: ["\u201C", t.comment, "\u201D"],
                        }),
                      ],
                    }),
                    _jsxs("div", {
                      className:
                        "mt-4 pt-3 border-t border-slate-100 flex items-center justify-between",
                      children: [
                        _jsxs("div", {
                          children: [
                            _jsx("h5", {
                              className: "text-xs font-bold text-slate-900",
                              children: t.name,
                            }),
                            _jsxs("span", {
                              className: "text-[10px] text-slate-400",
                              children: [t.city, " \u2022 Verified Buyer"],
                            }),
                          ],
                        }),
                        _jsx("span", {
                          className:
                            "rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700",
                          children: t.product,
                        }),
                      ],
                    }),
                  ],
                },
                t.name,
              ),
            ),
          }),
        ],
      }),
      _jsx("section", {
        className: "mx-auto max-w-3xl px-3 sm:px-4 my-10 sm:my-14 text-center",
        children: _jsxs("div", {
          className: "rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-12 shadow-sm",
          children: [
            _jsx("div", {
              className:
                "mx-auto grid h-10 w-10 sm:h-12 sm:w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-600 mb-3 sm:mb-4",
              children: _jsx(Sparkles, { className: "h-5 w-5 sm:h-6 sm:w-6" }),
            }),
            _jsx("h3", {
              className: "font-display text-xl sm:text-3xl font-black text-slate-900",
              children: "Get \u20B9150 OFF on Your Next Order",
            }),
            _jsx("p", {
              className: "mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-500 max-w-md mx-auto",
              children:
                "Subscribe for secret Sunday flash coupons, organic recipe guides and seasonal produce alerts.",
            }),
            _jsxs("form", {
              onSubmit: handleSubscribeNewsletter,
              className: "mx-auto mt-5 sm:mt-6 flex max-w-md flex-col sm:flex-row gap-2",
              children: [
                _jsx("input", {
                  type: "email",
                  value: newsletterEmail,
                  onChange: (e) => setNewsletterEmail(e.target.value),
                  placeholder: "Enter your email address...",
                  required: true,
                  className:
                    "flex-1 rounded-xl sm:rounded-r-none border border-slate-200 bg-slate-50 px-3.5 py-2.5 sm:py-3 text-xs sm:text-sm text-slate-900 outline-none focus:border-emerald-500 focus:bg-white",
                }),
                _jsx("button", {
                  type: "submit",
                  className:
                    "rounded-xl sm:rounded-l-none bg-emerald-600 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-emerald-700 transition",
                  children: subscribed ? "Subscribed!" : "Subscribe",
                }),
              ],
            }),
            _jsx("p", {
              className: "mt-2 text-[10px] text-slate-400",
              children: "No spam ever. Unsubscribe with 1-click anytime.",
            }),
          ],
        }),
      }),
      _jsx(Footer, {}),
    ],
  });
}
