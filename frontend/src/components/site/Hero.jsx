import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Truck, ShieldCheck, Zap, Star, Leaf } from "lucide-react";
import { useRef } from "react";
import apple from "@/assets/floating-apple.png";
import lemon from "@/assets/floating-lemon.png";
import strawberry from "@/assets/floating-strawberry.png";
import carrot from "@/assets/floating-carrot.png";
import heroProduce from "@/assets/hero-produce.jpg";
export function Hero() {
  const ref = useRef(null);
  const stageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  // Interactive 3D mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const stageRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const stageRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig);
  function handleStageMouseMove(e) {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }
  function handleStageMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }
  return _jsxs("section", {
    ref: ref,
    className:
      "relative isolate overflow-hidden bg-linear-to-b from-emerald-50/60 via-amber-50/20 to-white pt-6 pb-12 sm:pt-10 sm:pb-16 md:py-20",
    children: [
      _jsx(motion.div, {
        "aria-hidden": true,
        animate: { x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] },
        transition: { duration: 12, repeat: Infinity, ease: "easeInOut" },
        className:
          "pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl",
      }),
      _jsx(motion.div, {
        "aria-hidden": true,
        animate: { x: [0, -30, 0], y: [0, 20, 0], scale: [1, 1.15, 1] },
        transition: { duration: 14, repeat: Infinity, ease: "easeInOut" },
        className:
          "pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl",
      }),
      _jsxs("div", {
        className:
          "mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12",
        children: [
          _jsxs(motion.div, {
            style: { y: textY },
            className: "relative z-10 flex flex-col justify-center lg:col-span-7",
            children: [
              _jsxs(motion.div, {
                initial: { opacity: 0, y: 10 },
                animate: { opacity: 1, y: 0 },
                className:
                  "mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-50/90 px-3 py-1 text-xs font-bold text-emerald-800 shadow-xs backdrop-blur-xs",
                children: [
                  _jsx("span", {
                    className: "flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse",
                  }),
                  _jsxs("span", {
                    className: "flex items-center gap-1",
                    children: [
                      _jsx(Zap, { className: "h-3.5 w-3.5 text-amber-500 fill-amber-500" }),
                      "15-Minute Express Delivery",
                    ],
                  }),
                  _jsx("span", { className: "text-slate-300", children: "|" }),
                  _jsx("span", {
                    className: "text-[11px] text-emerald-700 font-semibold",
                    children: "Serving Kolathia & Khandagiri Vihar, Bhubaneswar 751019",
                  }),
                ],
              }),
              _jsxs(motion.h1, {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.05 },
                className:
                  "font-display text-3xl sm:text-5xl md:text-6xl font-black leading-[1.1] tracking-tight text-slate-900",
                children: [
                  _jsx("span", { className: "block", children: "Farm-fresh groceries," }),
                  _jsx("span", {
                    className:
                      "bg-linear-to-r from-emerald-600 via-teal-600 to-amber-500 bg-clip-text text-transparent",
                    children: "delivered in 15 minutes.",
                  }),
                ],
              }),
              _jsx(motion.p, {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.1 },
                className:
                  "mt-3 sm:mt-5 max-w-xl text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed",
                children:
                  "Direct harvest from certified regional growers. Crispiest greens, sweetest Alphonso mangoes, organic A2 dairy and bakes \u2014 rushed to your door before ice melts.",
              }),
              _jsxs(motion.div, {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.15 },
                className: "mt-6 sm:mt-8 flex flex-wrap items-center gap-3",
                children: [
                  _jsxs(Link, {
                    to: "/shop",
                    className:
                      "group relative inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-emerald-600 to-emerald-500 px-6 sm:px-8 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/30 transition hover:shadow-emerald-600/50 hover:scale-102 active:scale-98",
                    children: [
                      _jsx("span", { children: "Explore Marketplace" }),
                      _jsx(ArrowRight, {
                        className: "h-4 w-4 transition-transform group-hover:translate-x-1",
                      }),
                    ],
                  }),
                  _jsx(Link, {
                    to: "/shop",
                    search: { category: "groceries" },
                    className:
                      "inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/90 px-5 sm:px-6 py-3 text-sm font-bold text-slate-800 shadow-xs backdrop-blur-xs transition hover:bg-slate-50 hover:border-slate-400 active:scale-98",
                    children: _jsx("span", { children: "\uD83E\uDD66 Fresh Produce" }),
                  }),
                ],
              }),
              _jsxs("div", {
                className: "mt-8 grid grid-cols-3 gap-2 sm:gap-4 border-t border-slate-200/80 pt-6",
                children: [
                  _jsxs("div", {
                    className: "flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2",
                    children: [
                      _jsx("div", {
                        className:
                          "grid h-7 w-7 sm:h-8 sm:w-8 place-items-center rounded-lg bg-emerald-100/70 text-emerald-700",
                        children: _jsx(Truck, { className: "h-4 w-4" }),
                      }),
                      _jsxs("div", {
                        children: [
                          _jsx("h4", {
                            className: "text-xs font-bold text-slate-900",
                            children: "Zero Fee",
                          }),
                          _jsx("p", {
                            className: "text-[10px] text-slate-500 hidden sm:block",
                            children: "Above \u20B9499",
                          }),
                        ],
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    className: "flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2",
                    children: [
                      _jsx("div", {
                        className:
                          "grid h-7 w-7 sm:h-8 sm:w-8 place-items-center rounded-lg bg-amber-100/70 text-amber-700",
                        children: _jsx(ShieldCheck, { className: "h-4 w-4" }),
                      }),
                      _jsxs("div", {
                        children: [
                          _jsx("h4", {
                            className: "text-xs font-bold text-slate-900",
                            children: "100% Refund",
                          }),
                          _jsx("p", {
                            className: "text-[10px] text-slate-500 hidden sm:block",
                            children: "Fresh Guarantee",
                          }),
                        ],
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    className: "flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2",
                    children: [
                      _jsx("div", {
                        className:
                          "grid h-7 w-7 sm:h-8 sm:w-8 place-items-center rounded-lg bg-teal-100/70 text-teal-700",
                        children: _jsx(Star, {
                          className: "h-4 w-4 fill-amber-400 text-amber-400",
                        }),
                      }),
                      _jsxs("div", {
                        children: [
                          _jsx("h4", {
                            className: "text-xs font-bold text-slate-900",
                            children: "4.9/5 Rating",
                          }),
                          _jsx("p", {
                            className: "text-[10px] text-slate-500 hidden sm:block",
                            children: "50K+ Shoppers",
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
            className:
              "sm:hidden relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-3 shadow-md",
            children: [
              _jsxs("div", {
                className:
                  "relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100",
                children: [
                  _jsx("img", {
                    src: heroProduce,
                    alt: "Fresh farm produce",
                    className: "h-full w-full object-cover object-center",
                  }),
                  _jsx("div", {
                    className:
                      "absolute inset-0 bg-linear-to-t from-slate-950/85 via-slate-950/30 to-transparent",
                  }),
                  _jsxs("div", {
                    className:
                      "absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full bg-emerald-600/95 px-2.5 py-1 text-[10px] font-bold text-white shadow-xs backdrop-blur-xs",
                    children: [
                      _jsx(Zap, { className: "h-3 w-3 fill-amber-300 text-amber-300" }),
                      _jsx("span", { children: "15-Min Delivery" }),
                    ],
                  }),
                  _jsxs("div", {
                    className:
                      "absolute top-2.5 right-2.5 flex items-center gap-1 rounded-full bg-slate-900/80 px-2 py-1 text-[10px] font-bold text-emerald-400 backdrop-blur-xs",
                    children: [
                      _jsx(Leaf, { className: "h-3 w-3" }),
                      _jsx("span", { children: "100% Farm Fresh" }),
                    ],
                  }),
                  _jsxs("div", {
                    className: "absolute bottom-2.5 left-3 right-3 text-white",
                    children: [
                      _jsx("div", {
                        className:
                          "text-[10px] font-bold uppercase tracking-wider text-emerald-300",
                        children: "Morning Harvest Live",
                      }),
                      _jsx("div", {
                        className: "font-display text-sm font-bold leading-snug",
                        children: "Sweet Alphonso Mangoes, Hydroponic Greens & A2 Cow Milk",
                      }),
                    ],
                  }),
                ],
              }),
              _jsxs("div", {
                className: "mt-2.5 grid grid-cols-3 gap-1.5 text-center",
                children: [
                  _jsx(Link, {
                    to: "/shop",
                    search: { category: "groceries" },
                    className:
                      "rounded-xl bg-emerald-50 py-2 text-[11px] font-bold text-emerald-800 border border-emerald-200/60 active:scale-95 transition",
                    children: "\uD83E\uDD66 Veggies",
                  }),
                  _jsx(Link, {
                    to: "/shop",
                    search: { category: "groceries" },
                    className:
                      "rounded-xl bg-amber-50 py-2 text-[11px] font-bold text-amber-800 border border-amber-200/60 active:scale-95 transition",
                    children: "\uD83C\uDF4E Fruits",
                  }),
                  _jsx(Link, {
                    to: "/shop",
                    search: { category: "groceries" },
                    className:
                      "rounded-xl bg-blue-50 py-2 text-[11px] font-bold text-blue-800 border border-blue-200/60 active:scale-95 transition",
                    children: "\uD83E\uDD5B Dairy",
                  }),
                ],
              }),
            ],
          }),
          _jsx("div", {
            ref: stageRef,
            onMouseMove: handleStageMouseMove,
            onMouseLeave: handleStageMouseLeave,
            className:
              "hidden sm:block relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none h-[380px] md:h-[460px] lg:col-span-5 select-none [perspective:1000px] overflow-hidden",
            children: _jsxs(motion.div, {
              style: {
                y: stageY,
                scale: stageScale,
                rotateX: stageRotateX,
                rotateY: stageRotateY,
                transformStyle: "preserve-3d",
              },
              className: "relative h-full w-full",
              children: [
                _jsxs("div", {
                  className:
                    "absolute left-1/2 top-1/2 h-[min(72vw,300px)] w-[min(72vw,300px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[10px] border-white/80 bg-emerald-50 shadow-2xl shadow-emerald-900/20 md:h-[340px] md:w-[340px]",
                  children: [
                    _jsx("img", {
                      src: heroProduce,
                      alt: "Freshly harvested produce",
                      className: "h-full w-full object-cover object-center",
                    }),
                    _jsx("div", {
                      className:
                        "absolute inset-0 rounded-full bg-linear-to-tr from-emerald-950/25 via-transparent to-white/20",
                    }),
                  ],
                }),
                _jsx("div", {
                  className:
                    "pointer-events-none absolute left-1/2 top-1/2 h-[min(88vw,360px)] w-[min(88vw,360px)] md:h-[400px] md:w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-emerald-400/50 md:h-[420px] md:w-[420px]",
                }),
                _jsxs(motion.div, {
                  animate: { y: [0, -6, 0] },
                  transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
                  className:
                    "absolute left-6 top-8 z-20 flex items-center gap-1.5 rounded-xl border border-white/60 bg-white/90 px-2.5 py-1.5 shadow-lg backdrop-blur-xs",
                  children: [
                    _jsx("div", {
                      className:
                        "grid h-6 w-6 place-items-center rounded-full bg-amber-50 text-amber-600",
                      children: _jsx(Zap, { className: "h-3.5 w-3.5 fill-amber-500" }),
                    }),
                    _jsxs("div", {
                      className: "text-left",
                      children: [
                        _jsx("div", {
                          className: "text-[11px] font-black text-slate-900",
                          children: "15m Delivery",
                        }),
                        _jsx("div", {
                          className: "text-[9px] text-slate-500",
                          children: "Express rider",
                        }),
                      ],
                    }),
                  ],
                }),
                _jsxs(motion.div, {
                  animate: { y: [0, 6, 0] },
                  transition: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                  className:
                    "absolute right-6 top-12 z-20 flex items-center gap-1.5 rounded-xl border border-white/60 bg-white/90 px-2.5 py-1.5 shadow-lg backdrop-blur-xs",
                  children: [
                    _jsx("div", {
                      className:
                        "grid h-6 w-6 place-items-center rounded-full bg-emerald-50 text-emerald-600",
                      children: _jsx(Leaf, { className: "h-3.5 w-3.5" }),
                    }),
                    _jsxs("div", {
                      className: "text-left",
                      children: [
                        _jsx("div", {
                          className: "text-[11px] font-black text-slate-900",
                          children: "100% Pure",
                        }),
                        _jsx("div", {
                          className: "text-[9px] text-slate-500",
                          children: "Farm checked",
                        }),
                      ],
                    }),
                  ],
                }),
                _jsx(motion.div, {
                  animate: { y: [0, -10, 0], rotate: [0, 4, 0] },
                  transition: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                  className: "bk-hero-fruit bk-hero-fruit--apple absolute drop-shadow-xl",
                  children: _jsx("img", {
                    src: apple,
                    alt: "Fresh apple",
                    className: "bk-hero-fruit-image",
                  }),
                }),
                _jsx(motion.div, {
                  animate: { y: [0, 10, 0], rotate: [0, -4, 0] },
                  transition: { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
                  className: "bk-hero-fruit bk-hero-fruit--strawberry absolute drop-shadow-xl",
                  children: _jsx("img", {
                    src: strawberry,
                    alt: "Fresh strawberries",
                    className: "bk-hero-fruit-image",
                  }),
                }),
                _jsx(motion.div, {
                  animate: { y: [0, -8, 0], rotate: [0, 6, 0] },
                  transition: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
                  className: "bk-hero-fruit bk-hero-fruit--lemon absolute drop-shadow-2xl",
                  children: _jsx("img", {
                    src: lemon,
                    alt: "Fresh lemon",
                    className: "bk-hero-fruit-image",
                  }),
                }),
                _jsx(motion.div, {
                  animate: { y: [0, 8, 0], rotate: [0, -6, 0] },
                  transition: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 },
                  className: "bk-hero-fruit bk-hero-fruit--carrot absolute drop-shadow-lg",
                  children: _jsx("img", {
                    src: carrot,
                    alt: "Fresh carrot",
                    className: "bk-hero-fruit-image",
                  }),
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
