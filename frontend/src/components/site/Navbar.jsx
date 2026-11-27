import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ShoppingBag,
  Search,
  User as UserIcon,
  LogOut,
  MapPin,
  X,
  Menu,
  Heart,
  Sparkles,
  ChevronDown,
  Package,
  ShieldCheck,
} from "lucide-react";
import { useState, useEffect } from "react";
import { BrandLogo } from "@/components/site/BrandLogo";
import { useCart, cart } from "@/lib/cart-store";
import { store } from "@/lib/flipkart-store";
import { useSyncExternalStore } from "react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
const QUICK_CATEGORIES = [
  { name: "All Items", slug: "" },
  { name: "Groceries", slug: "groceries", icon: "🥦" },
  { name: "Beauty", slug: "beauty", icon: "💄" },
  { name: "Smartphones", slug: "smartphones", icon: "📱" },
  { name: "Fragrances", slug: "fragrances", icon: "🌸" },
  { name: "Home Decor", slug: "home-decoration", icon: "🪴" },
  { name: "Kitchen", slug: "kitchen-accessories", icon: "🍽️" },
  { name: "Laptops", slug: "laptops", icon: "💻" },
  { name: "Dresses", slug: "womens-dresses", icon: "👗" },
];
export function Navbar() {
  const { count } = useCart();
  useSyncExternalStore(
    (cb) => store.subscribe(cb),
    store.getSnapshotVersion,
    store.getSnapshotVersion,
  );
  const user = store.currentUser;
  const wishlistCount = store.wishlist.length;
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Kolathia, Khandagiri Vihar (751019)");
  useEffect(() => {
    cart.setUser(user?.id ?? null);
  }, [user?.id]);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  function handleSignOut() {
    store.setCurrentUser(null);
    toast.info("Successfully signed out");
    navigate({ to: "/" });
    setIsOpen(false);
  }
  function handleSearch(e) {
    e.preventDefault();
    if (!q.trim()) return;
    navigate({ to: "/shop", search: { q: q.trim() } });
    setIsOpen(false);
  }
  return _jsxs(_Fragment, {
    children: [
      _jsxs("header", {
        className: `sticky top-0 z-40 w-full border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-all duration-200 ${scrolled ? "shadow-md" : "shadow-xs"}`,
        children: [
          _jsxs("div", {
              className:
                "mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6",
            children: [
              _jsxs("div", {
                className: "flex items-center gap-2 sm:gap-4 shrink-0",
                children: [
                  _jsxs(Link, {
                    to: "/",
                    className: "flex items-center transition hover:opacity-90 active:scale-98",
                    "aria-label": "Basketo home",
                    children: [
                      _jsx("span", {
                        className: "sm:hidden",
                        children: _jsx(BrandLogo, { size: "xs", withWordmark: false }),
                      }),
                      _jsx("span", {
                        className: "hidden sm:inline-flex",
                        children: _jsx(BrandLogo, { size: "md" }),
                      }),
                    ],
                  }),
                  _jsxs("button", {
                    type: "button",
                    onClick: () => setShowLocationModal(true),
                    className:
                      "hidden lg:flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/80 px-3 py-1.5 text-xs text-slate-700 hover:border-emerald-500/60 hover:bg-emerald-50/50 transition cursor-pointer",
                    children: [
                      _jsx(MapPin, { className: "h-3.5 w-3.5 text-emerald-600 shrink-0" }),
                      _jsxs("div", {
                        className: "flex flex-col text-left",
                        children: [
                          _jsx("span", {
                            className:
                              "text-[10px] uppercase font-bold tracking-wider text-slate-500",
                            children: "Delivering To",
                          }),
                          _jsx("span", {
                            className: "font-semibold text-slate-900 line-clamp-1 max-w-[200px]",
                            children: selectedCity.replace(/\s*\((\d{6})\)/, " $1"),
                          }),
                        ],
                      }),
                      _jsx("span", {
                        className:
                          "rounded-full bg-emerald-600 px-1.5 py-0.5 text-[9px] font-black text-white",
                        children: "15m",
                      }),
                    ],
                  }),
                ],
              }),
              _jsxs("div", {
                className:
                  "hidden sm:flex flex-1 max-w-lg items-center rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all",
                children: [
                  _jsx(Search, { className: "h-4 w-4 text-slate-400 shrink-0" }),
                  _jsxs("form", {
                    onSubmit: handleSearch,
                    className: "flex w-full items-center gap-2",
                    children: [
                      _jsx("input", {
                        value: q,
                        onChange: (e) => setQ(e.target.value),
                        placeholder: "Search fresh mangoes, milk, olive oil, makeup...",
                        className:
                          "w-full bg-transparent px-2 text-sm text-slate-900 outline-none placeholder:text-slate-400",
                      }),
                      q &&
                        _jsx("button", {
                          type: "button",
                          onClick: () => setQ(""),
                          className: "text-slate-400 hover:text-slate-600 p-0.5",
                          children: _jsx(X, { className: "h-3.5 w-3.5" }),
                        }),
                      _jsx("button", {
                        type: "submit",
                        className:
                          "rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition",
                        children: "Search",
                      }),
                    ],
                  }),
                ],
              }),
              _jsxs("nav", {
                className: "flex items-center gap-1.5 sm:gap-2.5 shrink-0",
                children: [
                  _jsxs(Link, {
                    to: "/shop",
                    className:
                      "hidden lg:inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-slate-700 hover:text-emerald-600 transition",
                    children: [
                      _jsx(Sparkles, { className: "h-3.5 w-3.5 text-amber-500" }),
                      "All Categories",
                    ],
                  }),
                  _jsxs("button", {
                    type: "button",
                    onClick: () => {
                      if (!user) {
                        navigate({ to: "/auth", search: { redirect_to: "/account?tab=wishlist" } });
                        return;
                      }
                      navigate({ to: "/account", search: { tab: "wishlist" } });
                    },
                    className:
                      "hidden sm:grid relative h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50/50",
                    "aria-label": "Wishlist",
                    children: [
                      _jsx(Heart, {
                        className: `h-4 w-4 ${wishlistCount > 0 ? "fill-rose-500 text-rose-500" : ""}`,
                      }),
                      wishlistCount > 0 &&
                        _jsx("span", {
                          className:
                            "absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[9px] font-black text-white shadow-xs",
                          children: wishlistCount,
                        }),
                    ],
                  }),
                  _jsxs(Link, {
                    to: "/cart",
                    className:
                      "relative flex items-center justify-center h-9 w-9 sm:h-10 sm:w-auto sm:px-3 sm:py-2 rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50/50",
                    "aria-label": "Shopping cart",
                    children: [
                      _jsxs("div", {
                        className: "relative",
                        children: [
                          _jsx(ShoppingBag, { className: "h-4 w-4" }),
                          count > 0 &&
                            _jsx("span", {
                              className:
                                "absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-linear-to-r from-emerald-600 to-emerald-500 text-[9px] font-black text-white shadow-xs",
                              children: count > 99 ? "99+" : count,
                            }),
                        ],
                      }),
                      _jsx("span", {
                        className: "hidden md:inline text-xs font-bold ml-1",
                        children: "Cart",
                      }),
                    ],
                  }),
                  user
                    ? _jsxs(DropdownMenu, {
                        children: [
                          _jsx(DropdownMenuTrigger, {
                            asChild: true,
                            children: _jsxs("button", {
                              className:
                                "flex items-center gap-1.5 sm:gap-2 rounded-full border border-slate-200 bg-white p-1 sm:pl-1.5 sm:pr-2.5 sm:py-1 text-xs font-bold text-slate-800 transition hover:border-emerald-500 cursor-pointer",
                              children: [
                                _jsx("img", {
                                  src:
                                    user.avatar ||
                                    `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`,
                                  alt: user.name,
                                  className:
                                    "h-7 w-7 rounded-full object-cover border border-slate-200",
                                }),
                                _jsx("span", {
                                  className: "hidden sm:inline",
                                  children: user.name.split(" ")[0],
                                }),
                                _jsx(ChevronDown, {
                                  className: "hidden sm:block h-3 w-3 text-slate-400",
                                }),
                              ],
                            }),
                          }),
                          _jsxs(DropdownMenuContent, {
                            align: "end",
                            className: "w-56 border-slate-200 bg-white p-1 shadow-xl rounded-2xl",
                            children: [
                              _jsx(DropdownMenuLabel, {
                                className: "p-3 bg-slate-50 rounded-xl mb-1",
                                children: _jsxs("div", {
                                  className: "flex flex-col",
                                  children: [
                                    _jsx("span", {
                                      className: "font-bold text-slate-900",
                                      children: user.name,
                                    }),
                                    _jsx("span", {
                                      className: "text-[11px] text-slate-500 line-clamp-1",
                                      children: user.email || user.phone,
                                    }),
                                  ],
                                }),
                              }),
                              _jsxs(DropdownMenuItem, {
                                onClick: () => navigate({ to: "/account" }),
                                className: "rounded-lg gap-2 cursor-pointer py-2",
                                children: [
                                  _jsx(UserIcon, { className: "h-4 w-4 text-emerald-600" }),
                                  " My Profile",
                                ],
                              }),
                              _jsxs(DropdownMenuItem, {
                                onClick: () =>
                                  navigate({ to: "/account", search: { tab: "orders" } }),
                                className: "rounded-lg gap-2 cursor-pointer py-2",
                                children: [
                                  _jsx(Package, { className: "h-4 w-4 text-emerald-600" }),
                                  " My Orders & Tracking",
                                ],
                              }),
                              _jsxs(DropdownMenuItem, {
                                onClick: () =>
                                  navigate({ to: "/account", search: { tab: "wishlist" } }),
                                className: "rounded-lg gap-2 cursor-pointer py-2",
                                children: [
                                  _jsx(Heart, { className: "h-4 w-4 text-rose-500" }),
                                  " My Wishlist (",
                                  wishlistCount,
                                  ")",
                                ],
                              }),
                              _jsxs(DropdownMenuItem, {
                                onClick: () =>
                                  navigate({ to: "/account", search: { tab: "addresses" } }),
                                className: "rounded-lg gap-2 cursor-pointer py-2",
                                children: [
                                  _jsx(MapPin, { className: "h-4 w-4 text-emerald-600" }),
                                  " Saved Addresses",
                                ],
                              }),
                              user.role === "admin" &&
                                _jsxs(DropdownMenuItem, {
                                  onClick: () => navigate({ to: "/admin" }),
                                  className:
                                    "rounded-lg gap-2 cursor-pointer py-2 font-bold text-amber-600",
                                  children: [
                                    _jsx(ShieldCheck, { className: "h-4 w-4 text-amber-600" }),
                                    " Admin Operations",
                                  ],
                                }),
                              _jsx(DropdownMenuSeparator, { className: "my-1 bg-slate-100" }),
                              _jsxs(DropdownMenuItem, {
                                onClick: handleSignOut,
                                className:
                                  "rounded-lg gap-2 cursor-pointer py-2 text-rose-600 focus:text-rose-600 focus:bg-rose-50",
                                children: [_jsx(LogOut, { className: "h-4 w-4" }), " Sign Out"],
                              }),
                            ],
                          }),
                        ],
                      })
                    : _jsxs(_Fragment, {
                        children: [
                          _jsxs(Link, {
                            to: "/auth",
                            className:
                              "sm:hidden inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 active:scale-95 whitespace-nowrap shrink-0",
                            children: [
                              _jsx(UserIcon, { className: "h-3.5 w-3.5" }),
                              _jsx("span", { children: "Login" }),
                            ],
                          }),
                          _jsx(Link, {
                            to: "/auth",
                            className:
                              "hidden sm:inline-flex rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-700 active:scale-95 whitespace-nowrap",
                            children: "Sign In",
                          }),
                        ],
                      }),
                  _jsx("button", {
                    type: "button",
                    onClick: () => setIsOpen(true),
                    className:
                      "lg:hidden grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-100 active:scale-95",
                    "aria-label": "Open Navigation Drawer",
                    children: _jsx(Menu, { className: "h-4 w-4 sm:h-5 sm:w-5" }),
                  }),
                ],
              }),
            ],
          }),
          _jsx("div", {
            className: "sm:hidden border-t border-slate-100 bg-slate-50/90 px-4 py-2",
            children: _jsxs("form", {
              onSubmit: handleSearch,
              className:
                "flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5",
              children: [
                _jsx(Search, { className: "h-4 w-4 text-slate-400 shrink-0" }),
                _jsx("input", {
                  value: q,
                  onChange: (e) => setQ(e.target.value),
                  placeholder: "Search fruits, veggies, groceries...",
                  className:
                    "w-full bg-transparent text-xs text-slate-900 outline-none placeholder:text-slate-400",
                }),
                q &&
                  _jsx("button", {
                    type: "button",
                    onClick: () => setQ(""),
                    className: "text-slate-400 p-0.5",
                    children: _jsx(X, { className: "h-3 w-3" }),
                  }),
                _jsx("button", {
                  type: "submit",
                  className:
                    "rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white",
                  children: "Go",
                }),
              ],
            }),
          }),
          _jsx("div", {
            className: "hidden lg:block border-t border-slate-100 bg-slate-50/60",
            children: _jsx("div", {
              className:
                "mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-6 py-2 scrollbar-none text-xs",
              children: QUICK_CATEGORIES.map((cat) =>
                _jsxs(
                  Link,
                  {
                    to: "/shop",
                    search: cat.slug ? { category: cat.slug } : { category: undefined },
                    className:
                      "flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 font-semibold text-slate-700 hover:bg-white hover:text-emerald-600 hover:shadow-xs transition",
                    children: [
                      cat.icon && _jsx("span", { children: cat.icon }),
                      _jsx("span", { children: cat.name }),
                    ],
                  },
                  cat.slug,
                ),
              ),
            }),
          }),
        ],
      }),
      isOpen &&
        _jsxs("div", {
          className: "fixed inset-0 z-50 flex lg:hidden",
          children: [
            _jsx("div", {
              className: "fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity",
              onClick: () => setIsOpen(false),
            }),
            _jsxs("div", {
              className: "relative flex w-full max-w-xs flex-1 flex-col bg-white shadow-2xl",
              children: [
                _jsxs("div", {
                  className: "flex items-center justify-between border-b border-slate-200 p-4",
                  children: [
                    _jsx(BrandLogo, { size: "sm" }),
                    _jsx("button", {
                      type: "button",
                      onClick: () => setIsOpen(false),
                      className:
                        "grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 transition",
                      children: _jsx(X, { className: "h-5 w-5" }),
                    }),
                  ],
                }),
                user
                  ? _jsx("div", {
                      className: "border-b border-slate-100 bg-emerald-50/60 p-4",
                      children: _jsxs("div", {
                        className: "flex items-center gap-3",
                        children: [
                          _jsx("img", {
                            src:
                              user.avatar ||
                              `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`,
                            alt: user.name,
                            className:
                              "h-10 w-10 rounded-full border border-emerald-200 object-cover",
                          }),
                          _jsxs("div", {
                            children: [
                              _jsx("h4", {
                                className: "text-sm font-bold text-slate-900",
                                children: user.name,
                              }),
                              _jsx("p", {
                                className: "text-xs text-slate-500 line-clamp-1",
                                children: user.email || user.phone,
                              }),
                            ],
                          }),
                        ],
                      }),
                    })
                  : _jsxs("div", {
                      className: "border-b border-slate-100 bg-slate-50 p-4",
                      children: [
                        _jsx("p", {
                          className: "text-xs text-slate-600 mb-2",
                          children:
                            "Sign in to track orders, save addresses & access member discounts.",
                        }),
                        _jsx(Link, {
                          to: "/auth",
                          onClick: () => setIsOpen(false),
                          className:
                            "block w-full rounded-xl bg-emerald-600 py-2 text-center text-xs font-bold text-white shadow-xs",
                          children: "Sign In or Register",
                        }),
                      ],
                    }),
                _jsxs("div", {
                  className: "flex-1 overflow-y-auto p-4 space-y-4",
                  children: [
                    _jsxs("div", {
                      children: [
                        _jsx("h5", {
                          className:
                            "text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2",
                          children: "Quick Navigation",
                        }),
                        _jsxs("nav", {
                          className: "space-y-1",
                          children: [
                            _jsxs(Link, {
                              to: "/",
                              onClick: () => setIsOpen(false),
                              className:
                                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700",
                              children: [_jsx("span", { children: "\uD83C\uDFE0" }), " Home"],
                            }),
                            _jsxs(Link, {
                              to: "/shop",
                              onClick: () => setIsOpen(false),
                              className:
                                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700",
                              children: [
                                _jsx("span", { children: "\uD83D\uDECD\uFE0F" }),
                                " Shop Full Catalog",
                              ],
                            }),
                            _jsxs(Link, {
                              to: "/cart",
                              onClick: () => setIsOpen(false),
                              className:
                                "flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700",
                              children: [
                                _jsxs("span", {
                                  className: "flex items-center gap-3",
                                  children: [
                                    _jsx("span", { children: "\uD83D\uDED2" }),
                                    " Shopping Cart",
                                  ],
                                }),
                                count > 0 &&
                                  _jsx("span", {
                                    className:
                                      "rounded-full bg-emerald-600 px-2 py-0.5 text-xs font-black text-white",
                                    children: count,
                                  }),
                              ],
                            }),
                            _jsxs(Link, {
                              to: user ? "/account" : "/auth",
                              search: user
                                ? { tab: "orders" }
                                : { redirect_to: "/account?tab=orders" },
                              onClick: () => setIsOpen(false),
                              className:
                                "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700",
                              children: [
                                _jsx("span", { children: "\uD83D\uDCE6" }),
                                " My Orders & Tracking",
                              ],
                            }),
                            _jsxs(Link, {
                              to: user ? "/account" : "/auth",
                              search: user
                                ? { tab: "wishlist" }
                                : { redirect_to: "/account?tab=wishlist" },
                              onClick: () => setIsOpen(false),
                              className:
                                "flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700",
                              children: [
                                _jsxs("span", {
                                  className: "flex items-center gap-3",
                                  children: [
                                    _jsx("span", { children: "\u2764\uFE0F" }),
                                    " Wishlist",
                                  ],
                                }),
                                wishlistCount > 0 &&
                                  _jsx("span", {
                                    className:
                                      "rounded-full bg-rose-500 px-2 py-0.5 text-xs font-black text-white",
                                    children: wishlistCount,
                                  }),
                              ],
                            }),
                            user?.role === "admin" &&
                              _jsxs(Link, {
                                to: "/admin",
                                onClick: () => setIsOpen(false),
                                className:
                                  "flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-bold text-amber-700 bg-amber-50",
                                children: [
                                  _jsx(ShieldCheck, { className: "h-4 w-4" }),
                                  " Admin Operations",
                                ],
                              }),
                          ],
                        }),
                      ],
                    }),
                    _jsxs("div", {
                      children: [
                        _jsx("h5", {
                          className:
                            "text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2",
                          children: "Shop by Category",
                        }),
                        _jsx("div", {
                          className: "grid grid-cols-2 gap-1.5",
                          children: QUICK_CATEGORIES.filter((c) => c.slug).map((c) =>
                            _jsxs(
                              Link,
                              {
                                to: "/shop",
                                search: { category: c.slug },
                                onClick: () => setIsOpen(false),
                                className:
                                  "flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-2 text-xs font-semibold text-slate-700 hover:bg-white hover:border-emerald-500",
                                children: [
                                  _jsx("span", { children: c.icon }),
                                  _jsx("span", { className: "truncate", children: c.name }),
                                ],
                              },
                              c.slug,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
                _jsx("div", {
                  className: "border-t border-slate-200 p-4",
                  children: user
                    ? _jsxs("button", {
                        type: "button",
                        onClick: handleSignOut,
                        className:
                          "flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 py-2.5 text-xs font-bold text-rose-600 hover:bg-rose-100 transition",
                        children: [_jsx(LogOut, { className: "h-4 w-4" }), " Sign Out"],
                      })
                    : _jsx("p", {
                        className: "text-center text-xs text-slate-400",
                        children: "Basketo \u2022 15-Minute Groceries \uD83C\uDDEE\uD83C\uDDF3",
                      }),
                }),
              ],
            }),
          ],
        }),
      showLocationModal &&
        _jsxs("div", {
          className: "fixed inset-0 z-50 flex items-center justify-center p-4",
          children: [
            _jsx("div", {
              className: "fixed inset-0 bg-slate-900/60 backdrop-blur-xs",
              onClick: () => setShowLocationModal(false),
            }),
            _jsxs("div", {
              className: "relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl",
              children: [
                _jsxs("div", {
                  className: "flex items-center justify-between pb-3 border-b border-slate-100",
                  children: [
                    _jsxs("div", {
                      className: "flex items-center gap-2",
                      children: [
                        _jsx(MapPin, { className: "h-5 w-5 text-emerald-600" }),
                        _jsx("h3", {
                          className: "font-display font-bold text-base text-slate-900",
                          children: "Choose Delivery Hub",
                        }),
                      ],
                    }),
                    _jsx("button", {
                      type: "button",
                      onClick: () => setShowLocationModal(false),
                      className:
                        "grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-slate-600",
                      children: _jsx(X, { className: "h-4 w-4" }),
                    }),
                  ],
                }),
                _jsx("div", {
                  className: "mt-4 space-y-2",
                  children: ["Kolathia, Khandagiri Vihar (751019)"].map((loc) =>
                    _jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          setSelectedCity(loc);
                          setShowLocationModal(false);
                          toast.success(`Switched delivery location to ${loc.split("(")[0]}`);
                        },
                        className: `w-full flex items-center justify-between p-3 rounded-xl border text-left text-xs transition ${
                          selectedCity === loc
                            ? "border-emerald-500 bg-emerald-50/50 font-bold text-emerald-800"
                            : "border-slate-200 hover:border-slate-300 text-slate-700"
                        }`,
                        children: [
                          _jsx("span", { children: loc }),
                          _jsx("span", {
                            className:
                              "rounded-full bg-emerald-100 text-emerald-700 px-2 py-0.5 text-[10px] font-bold",
                            children: "15m ETA",
                          }),
                        ],
                      },
                      loc,
                    ),
                  ),
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
