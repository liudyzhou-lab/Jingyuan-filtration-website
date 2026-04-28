import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "../data/siteData.js?v=20260428a";
import { currentRoutePath } from "../utils/assets.js?v=20260428a";
import { jsx as _jsx, jsxs as _jsxs } from "https://esm.sh/react@18.3.1/jsx-runtime";
export function Header() {
  const [open, setOpen] = useState(false);
  const path = currentRoutePath();
  const isHome = path === "/";
  return /*#__PURE__*/_jsxs("header", {
    className: `${isHome ? "absolute left-0 right-0 top-0 border-white/10 bg-black/20 text-white" : "sticky top-0 border-slate-200 bg-white/95 text-navy"} z-50 border-b backdrop-blur`,
    children: [/*#__PURE__*/_jsx("a", {
      className: "skip-link",
      href: "#main",
      children: "Skip to content"
    }), /*#__PURE__*/_jsxs("div", {
      className: "mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8",
      children: [/*#__PURE__*/_jsxs("a", {
        href: "/",
        className: "flex items-center gap-3",
        children: [/*#__PURE__*/_jsx("span", {
          className: `${isHome ? "bg-white text-navy" : "bg-navy text-white"} grid h-10 w-10 place-items-center text-sm font-bold`,
          children: "JY"
        }), /*#__PURE__*/_jsxs("span", {
          children: [/*#__PURE__*/_jsx("span", {
            className: `block text-base font-bold tracking-wide ${isHome ? "text-white" : "text-navy"}`,
            children: "Jingyuan"
          }), /*#__PURE__*/_jsx("span", {
            className: `block text-xs uppercase tracking-[0.18em] ${isHome ? "text-white/70" : "text-steel"}`,
            children: "Filtration Systems"
          })]
        })]
      }), /*#__PURE__*/_jsx("nav", {
        className: "hidden items-center gap-1 lg:flex",
        children: navItems.map(([label, href]) => /*#__PURE__*/_jsx("a", {
          href: href,
          className: `px-3 py-2 text-sm font-medium transition hover:bg-fog hover:text-navy ${path === href || href === "/case-studies" && path.startsWith("/industries") || href === "/technology-blog" && path.startsWith("/technology") ? `border-b-2 border-accent ${isHome ? "text-white" : "text-navy"}` : `border-b-2 border-transparent ${isHome ? "text-white/85 hover:text-navy" : "text-slate-700"}`}`,
          children: label
        }, href))
      }), /*#__PURE__*/_jsx("a", {
        href: "/contact",
        className: `${isHome ? "border border-white/40 bg-white/10 text-white hover:bg-white hover:text-navy" : "bg-navy text-white hover:bg-accent"} hidden px-4 py-2 text-sm font-semibold transition lg:inline-flex`,
        children: "Request Consultation"
      }), /*#__PURE__*/_jsx("button", {
        className: `${isHome ? "border-white/35 text-white" : "border-line text-navy"} grid h-10 w-10 place-items-center border lg:hidden`,
        onClick: () => setOpen(!open),
        "aria-label": "Toggle navigation",
        children: open ? /*#__PURE__*/_jsx(X, {
          size: 20
        }) : /*#__PURE__*/_jsx(Menu, {
          size: 20
        })
      })]
    }), open && /*#__PURE__*/_jsx("nav", {
      className: "border-t border-line bg-white px-5 py-4 lg:hidden",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-1",
        children: navItems.map(([label, href]) => /*#__PURE__*/_jsx("a", {
          href: href,
          className: "px-3 py-3 text-sm font-semibold text-slate-800 hover:bg-fog",
          children: label
        }, href))
      })
    })]
  });
}