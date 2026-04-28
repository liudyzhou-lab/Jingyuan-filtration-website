import React from "react";
import { navItems, solutions, industries } from "../data/siteData.js?v=20260428a";
import { jsx as _jsx, jsxs as _jsxs } from "https://esm.sh/react@18.3.1/jsx-runtime";
export function Footer() {
  return /*#__PURE__*/_jsxs("footer", {
    className: "bg-navy text-white",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-4 lg:px-8",
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("p", {
          className: "text-lg font-bold",
          children: "Jingyuan"
        }), /*#__PURE__*/_jsx("p", {
          className: "mt-3 text-sm leading-6 text-slate-300",
          children: "Industrial filtration systems for diesel, lubricating oil, fuel storage, high-flow transfer, mobile field service, and difficult fluids."
        })]
      }), /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("p", {
          className: "mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400",
          children: "Solutions"
        }), /*#__PURE__*/_jsx("div", {
          className: "grid gap-2",
          children: solutions.slice(0, 5).map(item => /*#__PURE__*/_jsx("a", {
            className: "text-sm text-slate-300 hover:text-white",
            href: `/solutions/${item.slug}`,
            children: item.title
          }, item.slug))
        })]
      }), /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("p", {
          className: "mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400",
          children: "Industries"
        }), /*#__PURE__*/_jsx("div", {
          className: "grid gap-2",
          children: industries.slice(0, 5).map(item => /*#__PURE__*/_jsx("a", {
            className: "text-sm text-slate-300 hover:text-white",
            href: `/industries/${item.slug}`,
            children: item.title
          }, item.slug))
        })]
      }), /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("p", {
          className: "mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-400",
          children: "Navigate"
        }), /*#__PURE__*/_jsx("div", {
          className: "grid grid-cols-2 gap-2",
          children: navItems.map(([label, href]) => /*#__PURE__*/_jsx("a", {
            className: "text-sm text-slate-300 hover:text-white",
            href: href,
            children: label
          }, href))
        })]
      })]
    }), /*#__PURE__*/_jsx("div", {
      className: "border-t border-white/10 px-5 py-5 text-center text-xs text-slate-400",
      children: "\xA9 2026 Jingyuan. Technical filtration systems for industrial operations."
    })]
  });
}