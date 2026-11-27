import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { BRAND_NAME, BrandLogo } from "@/components/site/BrandLogo";
import { ShieldCheck, Truck, Zap, Lock } from "lucide-react";
const COLUMNS = [
  {
    title: "Categories",
    links: [
      { label: "Fresh Groceries", to: "/shop", category: "groceries" },
      { label: "Beauty & Personal Care", to: "/shop", category: "beauty" },
      { label: "Smartphones & Gadgets", to: "/shop", category: "smartphones" },
      { label: "Fragrances & Scents", to: "/shop", category: "fragrances" },
      { label: "Home Decor & Living", to: "/shop", category: "home-decoration" },
      { label: "Kitchen & Dining", to: "/shop", category: "kitchen-accessories" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Basketo", to: "/page/$slug", slug: "about" },
      { label: "Careers (We're Hiring!)", to: "/page/$slug", slug: "careers" },
      { label: "Press & Media", to: "/page/$slug", slug: "press" },
      { label: "Sustainability & Ethics", to: "/page/$slug", slug: "sustainability" },
    ],
  },
  {
    title: "Customer Support",
    links: [
      { label: "Help Center & FAQs", to: "/page/$slug", slug: "help" },
      { label: "Contact Customer Care", to: "/page/$slug", slug: "contact" },
      { label: "Returns & Refund Policy", to: "/page/$slug", slug: "returns" },
      { label: "Terms of Service", to: "/page/$slug", slug: "terms" },
      { label: "Privacy Policy", to: "/page/$slug", slug: "privacy" },
    ],
  },
];
export function Footer() {
  return _jsxs("footer", {
    className: "mt-20 border-t border-slate-200 bg-white",
    children: [
      _jsx("div", {
        className: "border-b border-slate-100 bg-slate-50/70 py-6",
        children: _jsxs("div", {
          className:
            "mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 md:grid-cols-4 text-center",
          children: [
            _jsxs("div", {
              className: "flex flex-col items-center",
              children: [
                _jsx(Zap, { className: "h-5 w-5 text-emerald-600 mb-1" }),
                _jsx("span", {
                  className: "text-xs font-bold text-slate-800",
                  children: "15-Min Hyperlocal",
                }),
                _jsx("span", {
                  className: "text-[10px] text-slate-500",
                  children: "Delivered hot or cold",
                }),
              ],
            }),
            _jsxs("div", {
              className: "flex flex-col items-center",
              children: [
                _jsx(ShieldCheck, { className: "h-5 w-5 text-emerald-600 mb-1" }),
                _jsx("span", {
                  className: "text-xs font-bold text-slate-800",
                  children: "100% Quality Checked",
                }),
                _jsx("span", {
                  className: "text-[10px] text-slate-500",
                  children: "Farm-to-fork freshness",
                }),
              ],
            }),
            _jsxs("div", {
              className: "flex flex-col items-center",
              children: [
                _jsx(Lock, { className: "h-5 w-5 text-emerald-600 mb-1" }),
                _jsx("span", {
                  className: "text-xs font-bold text-slate-800",
                  children: "Bank-Grade Security",
                }),
                _jsx("span", {
                  className: "text-[10px] text-slate-500",
                  children: "UPI, Cards & COD",
                }),
              ],
            }),
            _jsxs("div", {
              className: "flex flex-col items-center",
              children: [
                _jsx(Truck, { className: "h-5 w-5 text-emerald-600 mb-1" }),
                _jsx("span", {
                  className: "text-xs font-bold text-slate-800",
                  children: "Free Express Delivery",
                }),
                _jsx("span", {
                  className: "text-[10px] text-slate-500",
                  children: "On all orders above \u20B9499",
                }),
              ],
            }),
          ],
        }),
      }),
      _jsxs("div", {
        className: "mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-5",
        children: [
          _jsxs("div", {
            className: "md:col-span-2",
            children: [
              _jsx(BrandLogo, { size: "lg" }),
              _jsx("p", {
                className: "mt-3 max-w-sm text-xs sm:text-sm text-slate-500 leading-relaxed",
                children:
                  "India's most reliable quick commerce marketplace. Farm-fresh produce, pantry essentials, beauty and electronics delivered in 15 minutes.",
              }),
              _jsx("a", {
                href: "mailto:priyadarshanbaral@gmail.com",
                className:
                  "mt-3 inline-flex text-xs font-semibold text-emerald-700 hover:text-emerald-800",
                children: "Contact CEO Priyadarshan Baral",
              }),
              _jsx("p", {
                className: "mt-1 text-[11px] text-slate-500",
                children: "Kolathia, Khandagiri Vihar, Bhubaneswar 751019",
              }),
              _jsxs("div", {
                className: "mt-6",
                children: [
                  _jsx("h5", {
                    className:
                      "text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2",
                    children: "Supported Payment Methods",
                  }),
                  _jsxs("div", {
                    className:
                      "flex flex-wrap items-center gap-1.5 text-[10px] font-bold text-slate-600",
                    children: [
                      _jsx("span", {
                        className: "rounded-md border border-slate-200 bg-slate-50 px-2 py-1",
                        children: "UPI (GPay / PhonePe / Paytm)",
                      }),
                      _jsx("span", {
                        className: "rounded-md border border-slate-200 bg-slate-50 px-2 py-1",
                        children: "RuPay",
                      }),
                      _jsx("span", {
                        className: "rounded-md border border-slate-200 bg-slate-50 px-2 py-1",
                        children: "Visa / Master",
                      }),
                      _jsx("span", {
                        className: "rounded-md border border-slate-200 bg-slate-50 px-2 py-1",
                        children: "NetBanking",
                      }),
                      _jsx("span", {
                        className: "rounded-md border border-slate-200 bg-slate-50 px-2 py-1",
                        children: "Cash on Delivery",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          COLUMNS.map((col) =>
            _jsxs(
              "div",
              {
                children: [
                  _jsx("h4", {
                    className: "mb-3 text-xs font-black uppercase tracking-wider text-slate-900",
                    children: col.title,
                  }),
                  _jsx("ul", {
                    className: "space-y-2 text-xs text-slate-600",
                    children: col.links.map((l) =>
                      l.to === "/page/$slug"
                        ? _jsx(
                            "li",
                            {
                              children: _jsx(Link, {
                                to: "/page/$slug",
                                params: { slug: l.slug },
                                className: "transition hover:text-emerald-700",
                                children: l.label,
                              }),
                            },
                            l.label,
                          )
                        : _jsx(
                            "li",
                            {
                              children: _jsx(Link, {
                                to: "/shop",
                                search: { category: l.category },
                                className: "transition hover:text-emerald-700",
                                children: l.label,
                              }),
                            },
                            l.label,
                          ),
                    ),
                  }),
                ],
              },
              col.title,
            ),
          ),
        ],
      }),
      _jsx("div", {
        className: "border-t border-slate-200 py-6 px-6",
        children: _jsxs("div", {
          className:
            "mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500",
          children: [
            _jsxs("p", {
              children: [
                "\u00A9 ",
                new Date().getFullYear(),
                " ",
                BRAND_NAME,
                " Technologies Private Limited. All rights reserved.",
              ],
            }),
            _jsxs("div", {
              className: "flex items-center gap-4",
              children: [
                _jsx(Link, {
                  to: "/page/$slug",
                  params: { slug: "terms" },
                  className: "hover:text-slate-800",
                  children: "Terms",
                }),
                _jsx(Link, {
                  to: "/page/$slug",
                  params: { slug: "privacy" },
                  className: "hover:text-slate-800",
                  children: "Privacy",
                }),
                _jsx(Link, {
                  to: "/admin",
                  className: "text-slate-400 hover:text-amber-600 font-medium",
                  children: "Admin Portal",
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
