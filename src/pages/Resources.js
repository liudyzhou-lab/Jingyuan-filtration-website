import React from "react";
import { CTASection } from "../components/Cards.js?v=20260428a";
import { HeroSection } from "../components/HeroSection.js?v=20260428a";
import { resources } from "../data/siteData.js?v=20260428a";
import { Section } from "./Home.js?v=20260428a";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "https://esm.sh/react@18.3.1/jsx-runtime";
export function ResourcesPage() {
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(HeroSection, {
      compact: true,
      eyebrow: "Resources",
      title: "Technical Resources for Filtration Selection",
      copy: "Practical guides for matching filtration technology to fluid type, contamination load, cleanliness target, and installation environment."
    }), /*#__PURE__*/_jsx(Section, {
      title: "Article Library",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-5 md:grid-cols-2 lg:grid-cols-4",
        children: resources.map(title => /*#__PURE__*/_jsxs("article", {
          className: "border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-industrial",
          children: [/*#__PURE__*/_jsx("p", {
            className: "text-xs font-bold uppercase tracking-[0.16em] text-accent",
            children: "Guide"
          }), /*#__PURE__*/_jsx("h2", {
            className: "mt-3 text-xl font-bold text-navy",
            children: title
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-4 text-sm leading-6 text-slate-600",
            children: "A technical article placeholder ready for detailed Jingyuan application content, diagrams, and product recommendations."
          }), /*#__PURE__*/_jsx("a", {
            className: "mt-6 inline-block text-sm font-bold text-accent",
            href: "/contact",
            children: "Request guide"
          })]
        }, title))
      })
    }), /*#__PURE__*/_jsx(CTASection, {})]
  });
}