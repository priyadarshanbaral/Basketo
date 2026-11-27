import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery, useQuery, queryOptions } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Minus,
  Plus,
  Star,
  Truck,
  ShieldCheck,
  Heart,
  Zap,
  ShoppingBag,
  Tag,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  MapPin,
  ThumbsUp,
} from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { ProductCard } from "@/components/site/ProductCard";
import { getProduct, listProducts } from "@backend/functions/products.functions";
import { cart } from "@/lib/cart-store";
import { store } from "@/lib/flipkart-store";
import { toast } from "sonner";
const productQO = (slug) =>
  queryOptions({
    queryKey: ["product", slug],
    queryFn: () => getProduct({ data: { slug } }),
  });
export const Route = createFileRoute("/product/$slug")({
  loader: async ({ context, params }) => {
    const p = await context.queryClient.ensureQueryData(productQO(params.slug));
    if (!p) throw notFound();
  },
  head: ({ loaderData: _ld, params }) => ({
    meta: [
      { title: `${params.slug.replace(/-/g, " ")} — Basketo` },
      {
        name: "description",
        content: "Fresh, hand-picked groceries and essentials delivered to your door.",
      },
    ],
  }),
  component: ProductPage,
  notFoundComponent: () =>
    _jsxs("div", {
      className: "min-h-screen bg-bk-background",
      children: [
        _jsx(Navbar, {}),
        _jsxs("div", {
          className: "mx-auto max-w-xl px-6 py-32 text-center",
          children: [
            _jsx("h1", {
              className: "font-display text-3xl font-bold text-bk-ink",
              children: "Product not found",
            }),
            _jsx(Link, {
              to: "/shop",
              className: "mt-4 inline-flex font-semibold text-bk-primary",
              children: "\u2190 Back to shop",
            }),
          ],
        }),
      ],
    }),
});
function ProductPage() {
  const { slug } = Route.useParams();
  const { data: product } = useSuspenseQuery(productQO(slug));
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [pinCode, setPinCode] = useState("751019");
  const [pinVerified, setPinVerified] = useState(false);
  const [activeTab, setActiveTab] = useState("specs");
  const [recentItems, setRecentItems] = useState([]);
  const [, setTick] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [ratingInput, setRatingInput] = useState(5);
  const [headlineInput, setHeadlineInput] = useState("");
  const [commentInput, setCommentInput] = useState("");
  useEffect(() => {
    return store.subscribe(() => setTick((t) => t + 1));
  }, []);
  const user = store.currentUser;
  useEffect(() => {
    if (!product) return;
    try {
      const stored = localStorage.getItem("basketo_recently_viewed");
      let list = stored ? JSON.parse(stored) : [];
      list = list.filter((item) => item.id !== product.id);
      list.unshift({
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        compare_at_price: product.compare_at_price,
        unit: product.unit,
        stock: product.stock,
        images: product.images,
        rating: product.rating,
        is_on_sale: product.is_on_sale,
      });
      list = list.slice(0, 6);
      localStorage.setItem("basketo_recently_viewed", JSON.stringify(list));
      setRecentItems(list.filter((item) => item.id !== product.id));
    } catch {
      // Ignore storage errors
    }
  }, [product]);
  const { data: relatedProducts = [] } = useQuery({
    queryKey: ["related-products", product?.category_id],
    queryFn: () => listProducts({ data: { category: product?.category_id || undefined } }),
    enabled: !!product?.category_id,
  });
  if (!product) return null;
  const p = product;
  const images =
    p.images?.length > 0 ? p.images : ["https://placehold.co/600x600/png?text=Product"];
  const activeImg = images[activeImageIndex] || images[0];
  const off = product.compare_at_price
    ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
    : 0;
  const isSavedInWishlist = store.isWishlisted(product.id);
  function handleAddToCart() {
    if (!user) {
      navigate({ to: "/auth", search: { redirect_to: `/product/${slug}` } });
      toast.info("Please sign in to add items to cart");
      return;
    }
    if (user.role === "admin") {
      toast.error("Administrators cannot purchase products.");
      navigate({ to: "/admin" });
      return;
    }
    cart.add(
      {
        id: p.id,
        name: p.name,
        slug: p.slug,
        price: Number(p.price),
        image: activeImg,
        unit: p.unit,
      },
      qty,
    );
    toast.success(`Added ${qty} × ${p.name} to cart`);
  }
  function handleBuyNow() {
    if (!user) {
      navigate({ to: "/auth", search: { redirect_to: `/product/${slug}` } });
      toast.info("Please sign in to proceed with checkout");
      return;
    }
    if (user.role === "admin") {
      toast.error("Administrators cannot purchase products.");
      navigate({ to: "/admin" });
      return;
    }
    cart.add(
      {
        id: p.id,
        name: p.name,
        slug: p.slug,
        price: Number(p.price),
        image: activeImg,
        unit: p.unit,
      },
      qty,
    );
    toast.success("Proceeding to checkout");
    navigate({ to: "/cart" });
  }
  function handleToggleWishlist() {
    if (!user) {
      navigate({
        to: "/auth",
        search: { redirect_to: `/product/${slug}` },
      });
      toast.info("Please sign in to save items to your wishlist");
      return;
    }
    const added = store.toggleWishlist(product.id);
    if (added) {
      toast.success(`Saved ${product.name} to wishlist`);
    } else {
      toast.info(`Removed ${product.name} from wishlist`);
    }
  }
  function handleSubmitReview(e) {
    e.preventDefault();
    if (!headlineInput.trim() || !commentInput.trim()) {
      toast.error("Please enter a headline and comment for your review");
      return;
    }
    store.addReview({
      productId: product.id,
      rating: ratingInput,
      headline: headlineInput.trim(),
      comment: commentInput.trim(),
    });
    toast.success("Thank you! Your verified review has been posted.");
    setHeadlineInput("");
    setCommentInput("");
    setShowReviewForm(false);
  }
  const productReviews = [
    ...store.reviews.filter((r) => r.productId === product.id),
    {
      id: "seed-1",
      productId: product.id,
      userId: "u-101",
      userName: "Rahul Verma",
      rating: 5,
      headline: "Outstanding quality and super fresh!",
      comment:
        "Arrived in secure chilled packaging within 25 minutes. Genuine product, exactly as described. Highly recommended!",
      isVerifiedPurchase: true,
      createdAt: "2 days ago",
      helpfulCount: 14,
    },
    {
      id: "seed-2",
      productId: product.id,
      userId: "u-102",
      userName: "Pooja Hegde",
      rating: 4,
      headline: "Good value for money",
      comment:
        "Very competitive price compared to local supermarkets. Delivered right to the doorstep.",
      isVerifiedPurchase: true,
      createdAt: "5 days ago",
      helpfulCount: 7,
    },
  ];
  return _jsxs("div", {
    className: "min-h-screen bg-bk-background",
    children: [
      _jsx(Navbar, {}),
      _jsxs("main", {
        className: "mx-auto bk-container pt-4 pb-28 sm:py-8",
        children: [
          _jsxs("nav", {
            className: "mb-6 flex items-center gap-1 text-xs text-bk-muted sm:text-sm",
            children: [
              _jsx(Link, {
                to: "/",
                className: "hover:text-bk-primary transition",
                children: "Home",
              }),
              _jsx("span", { className: "mx-1 text-bk-muted/50", children: "/" }),
              _jsx(Link, {
                to: "/shop",
                className: "hover:text-bk-primary transition",
                children: "Shop",
              }),
              product.categories &&
                _jsxs(_Fragment, {
                  children: [
                    _jsx("span", { className: "mx-1 text-bk-muted/50", children: "/" }),
                    _jsx(Link, {
                      to: "/shop",
                      search: { category: product.categories.slug },
                      className: "capitalize hover:text-bk-primary transition",
                      children: product.categories.name,
                    }),
                  ],
                }),
              _jsx("span", { className: "mx-1 text-bk-muted/50", children: "/" }),
              _jsx("span", {
                className: "truncate max-w-[200px] font-medium text-bk-ink sm:max-w-none",
                children: product.name,
              }),
            ],
          }),
          _jsxs("div", {
            className: "grid gap-6 lg:grid-cols-12 lg:gap-8",
            children: [
              _jsx("div", {
                className: "lg:col-span-5",
                children: _jsxs("div", {
                  className: "sticky top-24 space-y-4",
                  children: [
                    _jsxs("div", {
                      className:
                        "group relative aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm",
                      children: [
                        _jsx(
                          motion.img,
                          {
                            initial: { opacity: 0.6, scale: 0.98 },
                            animate: { opacity: 1, scale: 1 },
                            transition: { duration: 0.25 },
                            src: activeImg,
                            alt: product.name,
                            onError: (e) => {
                              e.target.src =
                                "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80";
                            },
                            className:
                              "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105",
                          },
                          activeImg,
                        ),
                        off > 0 &&
                          _jsxs("span", {
                            className:
                              "absolute left-3 top-3 z-20 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 to-rose-500 px-2.5 py-0.5 text-[10px] font-black text-white shadow-sm uppercase tracking-tighter",
                            children: [off, "% OFF"],
                          }),
                        _jsxs("div", {
                          className:
                            "absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-bk-primary/90 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-xs",
                          children: [
                            _jsx(ShieldCheck, { className: "h-3.5 w-3.5" }),
                            _jsx("span", { children: "Basketo Assured" }),
                          ],
                        }),
                        _jsx("button", {
                          onClick: handleToggleWishlist,
                          className:
                            "absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-white/95 backdrop-blur shadow-sm transition-all duration-200 hover:scale-110 active:scale-95",
                          "aria-label": "Save to Wishlist",
                          children: _jsx(Heart, {
                            className: `h-5 w-5 ${isSavedInWishlist ? "fill-rose-500 text-rose-500" : "text-slate-600"}`,
                          }),
                        }),
                      ],
                    }),
                    images.length > 1 &&
                      _jsx("div", {
                        className:
                          "flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                        children: images.map((img, i) =>
                          _jsx(
                            "button",
                            {
                              onClick: () => setActiveImageIndex(i),
                              className: `relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-bk-surface p-1 transition-all duration-200 ${
                                activeImageIndex === i
                                  ? "border-bk-primary shadow-sm scale-105 ring-2 ring-bk-primary/20"
                                  : "border-bk-border/70 opacity-70 hover:opacity-100"
                              }`,
                              children: _jsx("img", {
                                src: img,
                                alt: "",
                                className: "h-full w-full object-contain",
                              }),
                            },
                            i,
                          ),
                        ),
                      }),
                    _jsxs("div", {
                      className: "hidden grid-cols-2 gap-3 pt-2 sm:grid",
                      children: [
                        _jsxs("button", {
                          onClick: handleAddToCart,
                          className:
                            "flex items-center justify-center gap-2 rounded-xl border-2 border-bk-primary bg-bk-primary/5 py-3 font-bold text-bk-primary transition hover:bg-bk-primary/10 active:scale-[0.99]",
                          children: [_jsx(ShoppingBag, { className: "h-5 w-5" }), " Add to Cart"],
                        }),
                        _jsxs("button", {
                          onClick: handleBuyNow,
                          className:
                            "flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-3 font-bold text-white shadow-md transition hover:brightness-105 active:scale-[0.99]",
                          children: [_jsx(Zap, { className: "h-5 w-5 fill-white" }), " Buy Now"],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
              _jsxs("div", {
                className: "lg:col-span-7 space-y-6",
                children: [
                  _jsxs("div", {
                    children: [
                      _jsxs("div", {
                        className:
                          "flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-bk-primary",
                        children: [
                          _jsx(Sparkles, { className: "h-3.5 w-3.5" }),
                          _jsx("span", {
                            children: product.categories?.name || "Premium Selection",
                          }),
                        ],
                      }),
                      _jsx("h1", {
                        className:
                          "mt-1 font-display text-2xl font-bold tracking-tight text-bk-ink sm:text-3xl md:text-4xl",
                        children: product.name,
                      }),
                      _jsx("p", {
                        className: "mt-1 text-sm text-bk-muted",
                        children: product.unit,
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    className: "flex flex-wrap items-center gap-3",
                    children: [
                      _jsxs("div", {
                        className:
                          "flex items-center gap-1.5 rounded-lg bg-bk-primary px-2.5 py-1 text-xs font-bold text-white",
                        children: [
                          _jsx("span", { children: product.rating }),
                          _jsx(Star, { className: "h-3.5 w-3.5 fill-white" }),
                        ],
                      }),
                      _jsxs("span", {
                        className: "text-sm font-medium text-bk-muted",
                        children: [
                          (product.sold_count * 3).toLocaleString("en-IN"),
                          " Ratings &",
                          " ",
                          productReviews.length,
                          " Reviews",
                        ],
                      }),
                      _jsx("span", { className: "text-xs text-bk-muted", children: "\u2022" }),
                      _jsxs("span", {
                        className: "text-xs font-semibold text-bk-success",
                        children: [product.sold_count, " verified buyers this month"],
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    className: "bk-card rounded-2xl p-5",
                    children: [
                      _jsxs("div", {
                        className: "flex items-baseline gap-3",
                        children: [
                          _jsxs("span", {
                            className: "font-display font-extrabold text-bk-ink text-3xl",
                            children: ["\u20B9", Math.round(product.price).toLocaleString("en-IN")],
                          }),
                          product.compare_at_price &&
                            _jsxs(_Fragment, {
                              children: [
                                _jsxs("span", {
                                  className: "text-lg text-bk-muted line-through",
                                  children: [
                                    "\u20B9",
                                    Math.round(product.compare_at_price).toLocaleString("en-IN"),
                                  ],
                                }),
                                _jsxs("span", {
                                  className: "font-bold text-bk-success",
                                  children: [off, "% off"],
                                }),
                              ],
                            }),
                        ],
                      }),
                      _jsx("div", {
                        className: "mt-1 text-xs text-bk-muted",
                        children: "Inclusive of all taxes. Free delivery on orders over \u20B9499.",
                      }),
                      _jsxs("div", {
                        className: "mt-4 space-y-2 border-t border-bk-border/60 pt-4",
                        children: [
                          _jsx("div", {
                            className: "text-xs font-bold uppercase tracking-wider text-bk-ink",
                            children: "Available Offers",
                          }),
                          _jsxs("div", {
                            className: "flex items-start gap-2 text-xs text-bk-muted",
                            children: [
                              _jsx(Tag, {
                                className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-bk-success",
                              }),
                              _jsxs("span", {
                                children: [
                                  _jsx("strong", {
                                    className: "text-bk-ink",
                                    children: "Bank Offer:",
                                  }),
                                  " 5% Unlimited Cashback on Axis Bank Card",
                                ],
                              }),
                            ],
                          }),
                          _jsxs("div", {
                            className: "flex items-start gap-2 text-xs text-bk-muted",
                            children: [
                              _jsx(Tag, {
                                className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-bk-success",
                              }),
                              _jsxs("span", {
                                children: [
                                  _jsx("strong", {
                                    className: "text-bk-ink",
                                    children: "Special Offer:",
                                  }),
                                  " Flat \u20B950 off with code",
                                  " ",
                                  _jsx("code", {
                                    className:
                                      "rounded bg-bk-border px-1 py-0.5 font-bold text-bk-ink",
                                    children: "FLIPKART50",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    className: "grid gap-4 sm:grid-cols-2",
                    children: [
                      _jsxs("div", {
                        className: "bk-card rounded-xl p-4",
                        children: [
                          _jsxs("div", {
                            className:
                              "flex items-center gap-2 text-xs font-semibold text-bk-muted",
                            children: [
                              _jsx(CheckCircle2, { className: "h-4 w-4 text-bk-success" }),
                              _jsx("span", { children: "Availability Status" }),
                            ],
                          }),
                          _jsx("div", {
                            className: "mt-2 text-base font-bold text-bk-success",
                            children:
                              product.stock > 10
                                ? "In Stock (Ready to Ship)"
                                : product.stock > 0
                                  ? `Hurry! Only ${product.stock} units left`
                                  : _jsx("span", {
                                      className: "text-bk-error",
                                      children: "Temporarily Out of Stock",
                                    }),
                          }),
                          _jsx("p", {
                            className: "mt-1 text-xs text-bk-muted",
                            children: "Fulfilled by certified Basketo Darkstore Hub",
                          }),
                        ],
                      }),
                      _jsxs("div", {
                        className: "bk-card rounded-xl p-4",
                        children: [
                          _jsxs("div", {
                            className:
                              "flex items-center gap-2 text-xs font-semibold text-bk-muted",
                            children: [
                              _jsx(MapPin, { className: "h-4 w-4 text-bk-primary" }),
                              _jsx("span", { children: "Delivery Check" }),
                            ],
                          }),
                          _jsxs("div", {
                            className: "mt-2 flex items-center gap-2",
                            children: [
                              _jsx("input", {
                                type: "text",
                                value: pinCode,
                                onChange: (e) => {
                                  setPinCode(e.target.value);
                                  setPinVerified(false);
                                },
                                placeholder: "Enter PIN Code",
                                className:
                                  "w-28 rounded-lg border border-bk-border bg-bk-surface px-2.5 py-1 text-xs font-semibold outline-none focus:ring-1 focus:ring-bk-primary",
                              }),
                              _jsx("button", {
                                onClick: () => {
                                  if (pinCode.length >= 6) {
                                    setPinVerified(true);
                                    toast.success(`Express delivery confirmed for PIN ${pinCode}!`);
                                  } else {
                                    toast.error("Please enter a valid 6-digit PIN code");
                                  }
                                },
                                className:
                                  "rounded-lg bg-bk-surface-alt px-2.5 py-1 text-xs font-bold text-bk-ink hover:bg-bk-border",
                                children: "Check",
                              }),
                            ],
                          }),
                          pinVerified &&
                            _jsx("p", {
                              className: "mt-1.5 text-xs text-bk-success font-medium",
                              children:
                                "\u26A1 Delivery by Tomorrow, 9 PM | Free on orders over \u20B9499",
                            }),
                        ],
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    className:
                      "flex items-center gap-4 rounded-xl border border-bk-border bg-bk-surface p-4",
                    children: [
                      _jsx("span", {
                        className: "text-sm font-semibold text-bk-ink",
                        children: "Quantity:",
                      }),
                      _jsxs("div", {
                        className:
                          "flex items-center gap-1 rounded-xl border border-bk-border bg-bk-surface-alt p-0.5",
                        children: [
                          _jsx("button", {
                            onClick: () => setQty(Math.max(1, qty - 1)),
                            className:
                              "grid h-8 w-8 place-items-center rounded-lg hover:bg-bk-border",
                            children: _jsx(Minus, { className: "h-3.5 w-3.5" }),
                          }),
                          _jsx("span", {
                            className: "w-8 text-center text-sm font-bold",
                            children: qty,
                          }),
                          _jsx("button", {
                            onClick: () => setQty(qty + 1),
                            className:
                              "grid h-8 w-8 place-items-center rounded-lg hover:bg-bk-border",
                            children: _jsx(Plus, { className: "h-3.5 w-3.5" }),
                          }),
                        ],
                      }),
                      _jsxs("span", {
                        className: "text-xs text-bk-muted",
                        children: [
                          "Total: ",
                          _jsxs("strong", {
                            children: [
                              "\u20B9",
                              Math.round(product.price * qty).toLocaleString("en-IN"),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    className: "grid grid-cols-2 gap-3 sm:hidden",
                    children: [
                      _jsxs("button", {
                        onClick: handleAddToCart,
                        className:
                          "flex items-center justify-center gap-2 rounded-xl border-2 border-bk-primary bg-bk-primary/5 py-3 font-bold text-bk-primary",
                        children: [_jsx(ShoppingBag, { className: "h-4 w-4" }), " Add to Cart"],
                      }),
                      _jsxs("button", {
                        onClick: handleBuyNow,
                        className:
                          "flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 py-3 font-bold text-white shadow-md",
                        children: [_jsx(Zap, { className: "h-4 w-4 fill-white" }), " Buy Now"],
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    className: "grid grid-cols-3 gap-3 pt-2 text-center text-xs",
                    children: [
                      _jsxs("div", {
                        className: "rounded-xl bg-bk-surface-alt p-3",
                        children: [
                          _jsx(Truck, { className: "mx-auto h-5 w-5 text-bk-primary" }),
                          _jsx("span", {
                            className: "mt-1 block font-bold text-bk-ink",
                            children: "Fast Dispatch",
                          }),
                          _jsx("span", { className: "text-bk-muted", children: "Within 15 mins" }),
                        ],
                      }),
                      _jsxs("div", {
                        className: "rounded-xl bg-bk-surface-alt p-3",
                        children: [
                          _jsx(RotateCcw, { className: "mx-auto h-5 w-5 text-bk-primary" }),
                          _jsx("span", {
                            className: "mt-1 block font-bold text-bk-ink",
                            children: "7 Days Return",
                          }),
                          _jsx("span", {
                            className: "text-bk-muted",
                            children: "Hassle-free refund",
                          }),
                        ],
                      }),
                      _jsxs("div", {
                        className: "rounded-xl bg-bk-surface-alt p-3",
                        children: [
                          _jsx(ShieldCheck, { className: "mx-auto h-5 w-5 text-bk-primary" }),
                          _jsx("span", {
                            className: "mt-1 block font-bold text-bk-ink",
                            children: "100% Authentic",
                          }),
                          _jsx("span", {
                            className: "text-bk-muted",
                            children: "Direct from source",
                          }),
                        ],
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    className: "border-t border-bk-border/80 pt-6",
                    children: [
                      _jsxs("div", {
                        className: "flex border-b border-bk-border",
                        children: [
                          _jsx("button", {
                            onClick: () => setActiveTab("specs"),
                            className: `border-b-2 px-6 py-3 text-sm font-bold transition-colors ${
                              activeTab === "specs"
                                ? "border-bk-primary text-bk-primary"
                                : "border-transparent text-bk-muted hover:text-bk-primary"
                            }`,
                            children: "Specifications & Details",
                          }),
                          _jsxs("button", {
                            onClick: () => setActiveTab("reviews"),
                            className: `border-b-2 px-6 py-3 text-sm font-bold transition-colors ${
                              activeTab === "reviews"
                                ? "border-bk-primary text-bk-primary"
                                : "border-transparent text-bk-muted hover:text-bk-primary"
                            }`,
                            children: ["Customer Reviews (", productReviews.length, ")"],
                          }),
                        ],
                      }),
                      activeTab === "specs"
                        ? _jsxs("div", {
                            className: "space-y-6 pt-6",
                            children: [
                              _jsxs("div", {
                                children: [
                                  _jsx("h3", {
                                    className: "text-sm font-bold text-bk-ink",
                                    children: "Description",
                                  }),
                                  _jsx("p", {
                                    className: "mt-2 text-sm leading-relaxed text-bk-muted",
                                    children: product.description,
                                  }),
                                ],
                              }),
                              _jsxs("div", {
                                children: [
                                  _jsx("h3", {
                                    className: "text-sm font-bold text-bk-ink",
                                    children: "General Specifications",
                                  }),
                                  _jsxs("div", {
                                    className:
                                      "mt-3 overflow-hidden rounded-xl border border-bk-border text-xs sm:text-sm",
                                    children: [
                                      _jsxs("div", {
                                        className:
                                          "grid grid-cols-3 border-b border-bk-border bg-bk-surface-alt p-3",
                                        children: [
                                          _jsx("span", {
                                            className: "font-semibold text-bk-muted",
                                            children: "Brand / Type",
                                          }),
                                          _jsx("span", {
                                            className: "col-span-2 font-medium text-bk-ink",
                                            children: product.unit,
                                          }),
                                        ],
                                      }),
                                      _jsxs("div", {
                                        className: "grid grid-cols-3 border-b border-bk-border p-3",
                                        children: [
                                          _jsx("span", {
                                            className: "font-semibold text-bk-muted",
                                            children: "Category",
                                          }),
                                          _jsx("span", {
                                            className:
                                              "col-span-2 capitalize font-medium text-bk-ink",
                                            children: product.categories?.name || "General Goods",
                                          }),
                                        ],
                                      }),
                                      _jsxs("div", {
                                        className:
                                          "grid grid-cols-3 border-b border-bk-border bg-bk-surface-alt p-3",
                                        children: [
                                          _jsx("span", {
                                            className: "font-semibold text-bk-muted",
                                            children: "Model Number / SKU",
                                          }),
                                          _jsxs("span", {
                                            className:
                                              "col-span-2 font-mono font-medium text-bk-ink",
                                            children: ["BSK-", product.id, "-IN"],
                                          }),
                                        ],
                                      }),
                                      _jsxs("div", {
                                        className: "grid grid-cols-3 border-b border-bk-border p-3",
                                        children: [
                                          _jsx("span", {
                                            className: "font-semibold text-bk-muted",
                                            children: "Country of Origin",
                                          }),
                                          _jsx("span", {
                                            className: "col-span-2 font-medium text-bk-ink",
                                            children: "India",
                                          }),
                                        ],
                                      }),
                                      _jsxs("div", {
                                        className:
                                          "grid grid-cols-3 border-b border-bk-border bg-bk-surface-alt p-3",
                                        children: [
                                          _jsx("span", {
                                            className: "font-semibold text-bk-muted",
                                            children: "Return Policy",
                                          }),
                                          _jsx("span", {
                                            className: "col-span-2 font-medium text-bk-ink",
                                            children: "7 Days Replacement & Full Refund Guarantee",
                                          }),
                                        ],
                                      }),
                                      _jsxs("div", {
                                        className: "grid grid-cols-3 p-3",
                                        children: [
                                          _jsx("span", {
                                            className: "font-semibold text-bk-muted",
                                            children: "Storage Instructions",
                                          }),
                                          _jsx("span", {
                                            className: "col-span-2 font-medium text-bk-ink",
                                            children:
                                              "Store in a cool, dry place away from direct sunlight.",
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          })
                        : _jsxs("div", {
                            className: "space-y-6 pt-6",
                            children: [
                              _jsxs("div", {
                                className:
                                  "flex flex-col gap-6 rounded-xl border border-bk-border bg-bk-surface p-6 sm:flex-row sm:items-center sm:justify-between",
                                children: [
                                  _jsxs("div", {
                                    className: "text-center sm:text-left",
                                    children: [
                                      _jsxs("div", {
                                        className:
                                          "flex items-center justify-center gap-2 sm:justify-start",
                                        children: [
                                          _jsx("span", {
                                            className:
                                              "font-display text-4xl font-extrabold text-bk-ink",
                                            children: product.rating,
                                          }),
                                          _jsx(Star, {
                                            className: "h-6 w-6 fill-amber-400 text-amber-400",
                                          }),
                                        ],
                                      }),
                                      _jsxs("p", {
                                        className: "mt-1 text-xs text-bk-muted",
                                        children: [
                                          "Based on ",
                                          productReviews.length,
                                          " verified ratings",
                                        ],
                                      }),
                                    ],
                                  }),
                                  _jsx("div", {
                                    className: "flex-1 max-w-xs space-y-1.5",
                                    children: [5, 4, 3, 2, 1].map((stars) => {
                                      const pct =
                                        stars === 5 ? 78 : stars === 4 ? 16 : stars === 3 ? 4 : 2;
                                      return _jsxs(
                                        "div",
                                        {
                                          className: "flex items-center gap-2 text-xs",
                                          children: [
                                            _jsxs("span", {
                                              className: "w-4 text-bk-muted font-semibold",
                                              children: [stars, "\u2605"],
                                            }),
                                            _jsx("div", {
                                              className:
                                                "h-2 flex-1 rounded-full bg-bk-border overflow-hidden",
                                              children: _jsx("div", {
                                                className: "h-full rounded-full bg-bk-primary",
                                                style: { width: `${pct}%` },
                                              }),
                                            }),
                                            _jsxs("span", {
                                              className: "w-8 text-right text-bk-muted",
                                              children: [pct, "%"],
                                            }),
                                          ],
                                        },
                                        stars,
                                      );
                                    }),
                                  }),
                                  _jsx("div", {
                                    children: _jsx("button", {
                                      onClick: () => setShowReviewForm(!showReviewForm),
                                      className:
                                        "rounded-xl border-2 border-bk-primary bg-bk-primary/5 px-4 py-2.5 text-xs font-bold text-bk-primary transition hover:bg-bk-primary/10",
                                      children: "Rate Product",
                                    }),
                                  }),
                                ],
                              }),
                              showReviewForm &&
                                _jsxs(motion.form, {
                                  initial: { opacity: 0, height: 0 },
                                  animate: { opacity: 1, height: "auto" },
                                  onSubmit: handleSubmitReview,
                                  className:
                                    "rounded-xl border border-bk-border bg-bk-surface p-6 space-y-4 shadow-sm",
                                  children: [
                                    _jsx("h4", {
                                      className: "font-bold text-bk-ink",
                                      children: "Write a Verified Review",
                                    }),
                                    _jsxs("div", {
                                      children: [
                                        _jsx("label", {
                                          className:
                                            "block mb-1 text-xs font-semibold text-bk-muted uppercase tracking-wider",
                                          children: "Your Rating",
                                        }),
                                        _jsx("div", {
                                          className: "flex items-center gap-2",
                                          children: [1, 2, 3, 4, 5].map((num) =>
                                            _jsx(
                                              "button",
                                              {
                                                type: "button",
                                                onClick: () => setRatingInput(num),
                                                className: "p-1 hover:scale-110 transition",
                                                children: _jsx(Star, {
                                                  className: `h-6 w-6 ${
                                                    num <= ratingInput
                                                      ? "fill-amber-400 text-amber-400"
                                                      : "text-bk-muted/40"
                                                  }`,
                                                }),
                                              },
                                              num,
                                            ),
                                          ),
                                        }),
                                      ],
                                    }),
                                    _jsxs("div", {
                                      children: [
                                        _jsx("label", {
                                          className:
                                            "block mb-1 text-xs font-semibold text-bk-muted uppercase tracking-wider",
                                          children: "Review Title / Headline",
                                        }),
                                        _jsx("input", {
                                          type: "text",
                                          required: true,
                                          value: headlineInput,
                                          onChange: (e) => setHeadlineInput(e.target.value),
                                          placeholder: "e.g., Must buy! Outstanding freshness",
                                          className: "bk-input",
                                        }),
                                      ],
                                    }),
                                    _jsxs("div", {
                                      children: [
                                        _jsx("label", {
                                          className:
                                            "block mb-1 text-xs font-semibold text-bk-muted uppercase tracking-wider",
                                          children: "Detailed Feedback",
                                        }),
                                        _jsx("textarea", {
                                          rows: 3,
                                          required: true,
                                          value: commentInput,
                                          onChange: (e) => setCommentInput(e.target.value),
                                          placeholder:
                                            "Share your experience with product quality, packaging, and delivery...",
                                          className: "bk-input",
                                        }),
                                      ],
                                    }),
                                    _jsxs("div", {
                                      className: "flex justify-end gap-2",
                                      children: [
                                        _jsx("button", {
                                          type: "button",
                                          onClick: () => setShowReviewForm(false),
                                          className:
                                            "rounded-xl px-4 py-2 text-xs font-semibold text-bk-muted hover:bg-bk-border",
                                          children: "Cancel",
                                        }),
                                        _jsx("button", {
                                          type: "submit",
                                          className: "bk-btn bk-btn-primary px-5 py-2",
                                          children: "Submit Review",
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              _jsx("div", {
                                className: "space-y-4",
                                children: productReviews.map((rev) =>
                                  _jsxs(
                                    "div",
                                    {
                                      className:
                                        "rounded-xl border border-bk-border/60 bg-bk-surface p-5 space-y-2",
                                      children: [
                                        _jsxs("div", {
                                          className: "flex items-center justify-between",
                                          children: [
                                            _jsxs("div", {
                                              className: "flex items-center gap-2",
                                              children: [
                                                _jsxs("div", {
                                                  className:
                                                    "flex items-center gap-1 rounded bg-bk-primary px-2 py-0.5 text-xs font-bold text-white",
                                                  children: [
                                                    _jsx("span", { children: rev.rating }),
                                                    _jsx(Star, { className: "h-3 w-3 fill-white" }),
                                                  ],
                                                }),
                                                _jsx("span", {
                                                  className: "font-bold text-sm text-bk-ink",
                                                  children: rev.headline,
                                                }),
                                              ],
                                            }),
                                            _jsx("span", {
                                              className: "text-xs text-bk-muted",
                                              children: rev.createdAt.includes("T")
                                                ? new Date(rev.createdAt).toLocaleDateString(
                                                    "en-IN",
                                                  )
                                                : rev.createdAt,
                                            }),
                                          ],
                                        }),
                                        _jsx("p", {
                                          className:
                                            "text-xs sm:text-sm text-bk-muted leading-relaxed",
                                          children: rev.comment,
                                        }),
                                        _jsxs("div", {
                                          className:
                                            "flex items-center justify-between pt-2 text-xs text-bk-muted border-t border-bk-border/40",
                                          children: [
                                            _jsxs("div", {
                                              className: "flex items-center gap-1.5",
                                              children: [
                                                _jsx("span", {
                                                  className: "font-bold text-bk-ink",
                                                  children: rev.userName,
                                                }),
                                                rev.isVerifiedPurchase &&
                                                  _jsxs("span", {
                                                    className:
                                                      "flex items-center gap-0.5 text-bk-success font-medium",
                                                    children: [
                                                      _jsx(CheckCircle2, {
                                                        className: "h-3.5 w-3.5",
                                                      }),
                                                      " Certified Buyer",
                                                    ],
                                                  }),
                                              ],
                                            }),
                                            _jsxs("button", {
                                              onClick: () =>
                                                toast.success("Marked review as helpful"),
                                              className:
                                                "flex items-center gap-1 hover:text-bk-primary",
                                              children: [
                                                _jsx(ThumbsUp, { className: "h-3 w-3" }),
                                                _jsxs("span", {
                                                  children: ["Helpful (", rev.helpfulCount, ")"],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    },
                                    rev.id,
                                  ),
                                ),
                              }),
                            ],
                          }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          recentItems.length > 0 &&
            _jsxs("section", {
              className: "mt-16 border-t border-bk-border/80 pt-10",
              children: [
                _jsx("div", {
                  className: "flex items-center justify-between mb-6",
                  children: _jsxs("div", {
                    children: [
                      _jsx("h2", {
                        className: "font-display text-2xl font-bold tracking-tight text-bk-ink",
                        children: "Recently Viewed",
                      }),
                      _jsx("p", {
                        className: "text-xs text-bk-muted mt-0.5",
                        children: "Items you checked out recently",
                      }),
                    ],
                  }),
                }),
                _jsx("div", {
                  className: "grid gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
                  children: recentItems.map((item, idx) =>
                    _jsx(ProductCard, { product: item, index: idx }, item.id),
                  ),
                }),
              ],
            }),
          relatedProducts.length > 1 &&
            _jsxs("section", {
              className: "mt-16 border-t border-bk-border/80 pt-10",
              children: [
                _jsxs("div", {
                  className: "flex items-center justify-between mb-6",
                  children: [
                    _jsxs("div", {
                      children: [
                        _jsx("h2", {
                          className: "font-display text-2xl font-bold tracking-tight text-bk-ink",
                          children: "Similar & Related Products",
                        }),
                        _jsxs("p", {
                          className: "text-xs text-bk-muted mt-0.5",
                          children: [
                            "Explore recommendations in",
                            " ",
                            _jsx("span", {
                              className: "capitalize font-semibold text-bk-ink",
                              children: product.categories?.name || "this category",
                            }),
                          ],
                        }),
                      ],
                    }),
                    _jsxs(Link, {
                      to: "/shop",
                      search: { category: product.category_id || undefined },
                      className: "text-xs font-bold text-bk-primary hover:underline",
                      children: ["View all in ", product.categories?.name, " \u2192"],
                    }),
                  ],
                }),
                _jsx("div", {
                  className: "grid gap-4 sm:grid-cols-3 md:grid-cols-4",
                  children: relatedProducts
                    .filter((p) => p.id !== product.id)
                    .slice(0, 4)
                    .map((relProduct, idx) =>
                      _jsx(ProductCard, { product: relProduct, index: idx }, relProduct.id),
                    ),
                }),
              ],
            }),
        ],
      }),
      _jsxs("div", {
        className:
          "fixed bottom-16 sm:hidden left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-4 py-2.5 flex items-center justify-between gap-3 shadow-lg",
        children: [
          _jsxs("div", {
            className: "min-w-0",
            children: [
              _jsxs("div", {
                className: "flex items-baseline gap-1.5",
                children: [
                  _jsxs("span", {
                    className: "font-display text-base font-black text-slate-900",
                    children: ["\u20B9", Math.round(product.price).toLocaleString("en-IN")],
                  }),
                  off > 0 &&
                    _jsxs("span", {
                      className: "text-[10px] font-bold text-emerald-600",
                      children: [off, "% OFF"],
                    }),
                ],
              }),
              _jsx("div", {
                className: "truncate text-[10px] text-slate-500",
                children: product.unit,
              }),
            ],
          }),
          _jsxs("div", {
            className: "flex items-center gap-2 shrink-0",
            children: [
              _jsx("button", {
                type: "button",
                onClick: handleAddToCart,
                className:
                  "rounded-xl border border-emerald-600 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 active:scale-95 transition",
                children: "Add to Cart",
              }),
              _jsx("button", {
                type: "button",
                onClick: handleBuyNow,
                className:
                  "rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-bold text-white shadow-xs active:scale-95 transition",
                children: "Buy Now",
              }),
            ],
          }),
        ],
      }),
      _jsx(Footer, {}),
    ],
  });
}
