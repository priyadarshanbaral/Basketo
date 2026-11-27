import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { AiAssistant } from "@/components/site/AiAssistant";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/outfit/600.css";
import "@fontsource/outfit/700.css";
import "@fontsource/outfit/800.css";
import appCss from "../index.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
function NotFoundComponent() {
  return _jsx("div", {
    className: "flex min-h-screen items-center justify-center bg-background px-4",
    children: _jsxs("div", {
      className: "max-w-md text-center",
      children: [
        _jsx("h1", { className: "font-display text-8xl font-bold text-primary", children: "404" }),
        _jsx("h2", { className: "mt-4 text-xl font-semibold", children: "Page not found" }),
        _jsx("p", {
          className: "mt-2 text-sm text-muted-foreground",
          children: "The page you're looking for went grocery shopping.",
        }),
        _jsx(Link, {
          to: "/",
          className:
            "mt-6 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground",
          children: "Back home",
        }),
      ],
    }),
  });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return _jsx("div", {
    className: "flex min-h-screen items-center justify-center bg-background px-4",
    children: _jsxs("div", {
      className: "max-w-md text-center",
      children: [
        _jsx("h1", { className: "text-xl font-semibold", children: "Something went wrong" }),
        _jsx("p", {
          className: "mt-2 text-sm text-muted-foreground",
          children: "Try again in a moment.",
        }),
        _jsx("button", {
          onClick: () => {
            router.invalidate();
            reset();
          },
          className:
            "mt-6 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground",
          children: "Try again",
        }),
      ],
    }),
  });
}
export const Route = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Basketo — Fresh markets, delivered in minutes" },
      {
        name: "description",
        content:
          "Shop groceries, beauty, fashion and essentials from Basketo. Live catalog, unlimited picks, delivered in minutes across India.",
      },
      {
        property: "og:title",
        content: "Basketo — Fresh markets, delivered in minutes",
      },
      {
        property: "og:description",
        content:
          "Groceries, beauty, fashion & more — live catalog, unlimited picks, delivered in minutes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Basketo — Fresh markets, delivered in minutes",
      },
      {
        name: "twitter:description",
        content:
          "Groceries, beauty, fashion & more — live catalog, unlimited picks, delivered in minutes.",
      },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});
function RootShell({ children }) {
  return _jsxs("html", {
    lang: "en",
    children: [
      _jsx("head", { children: _jsx(HeadContent, {}) }),
      _jsxs("body", { children: [children, _jsx(Scripts, {})] }),
    ],
  });
}
import { MobileBottomNav } from "@/components/site/MobileBottomNav";
import { MobileCartBar } from "@/components/site/MobileCartBar";
function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return _jsxs(QueryClientProvider, {
    client: queryClient,
    children: [
      _jsx(ScrollProgress, {}),
      _jsx(Outlet, {}),
      _jsx(MobileCartBar, {}),
      _jsx(MobileBottomNav, {}),
      _jsx(AiAssistant, {}),
      _jsx(Toaster, { position: "top-center", richColors: true }),
    ],
  });
}
