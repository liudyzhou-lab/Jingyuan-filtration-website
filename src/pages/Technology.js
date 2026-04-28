import React from "react";
import { CTASection, TechnologyCard } from "../components/Cards.js?v=20260428a";
import { HeroSection } from "../components/HeroSection.js?v=20260428a";
import { technologies } from "../data/siteData.js?v=20260428a";
import { Section } from "./Home.js?v=20260428a";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "https://esm.sh/react@18.3.1/jsx-runtime";
export function TechnologyPage() {
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(HeroSection, {
      compact: true,
      eyebrow: "Technology Blog",
      title: "Technical Insights",
      copy: "Educational articles on membrane filtration, wedge wire systems, dynamic membrane filtration, centrifugal separation, and system selection."
    }), /*#__PURE__*/_jsx(Section, {
      title: "Technical Articles",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3",
        children: technologies.map(item => /*#__PURE__*/_jsx(TechnologyCard, {
          item: item
        }, item.slug))
      })
    }), /*#__PURE__*/_jsx(CTASection, {})]
  });
}
export function TechnologyDetail({
  technology
}) {
  if (!technology) return null;
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(HeroSection, {
      compact: true,
      eyebrow: "Technology Blog",
      title: technology.title,
      copy: technology.summary,
      primary: "Ask About This Technology",
      secondary: "View Selection Guide"
    }), /*#__PURE__*/_jsx(Section, {
      title: "How It Works",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-4 lg:grid-cols-2",
        children: technology.points.map(point => /*#__PURE__*/_jsx("div", {
          className: "border border-line bg-white p-6 leading-7 text-slate-700",
          children: point
        }, point))
      })
    }), /*#__PURE__*/_jsx(Section, {
      title: "Business Value",
      className: "bg-white",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-5 md:grid-cols-3",
        children: ["Lower consumable spending", "Less maintenance labor", "More predictable operation"].map(item => /*#__PURE__*/_jsxs("article", {
          className: "border border-line bg-fog p-6",
          children: [/*#__PURE__*/_jsx("h3", {
            className: "text-xl font-bold text-navy",
            children: item
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-3 text-sm leading-6 text-slate-600",
            children: "Technology is selected according to fluid behavior and contamination load so the system supports cleaner output and lower operating burden."
          })]
        }, item))
      })
    }), /*#__PURE__*/_jsx(CTASection, {})]
  });
}