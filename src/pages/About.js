import React from "react";
import { CTASection } from "../components/Cards.js?v=20260428a";
import { HeroSection } from "../components/HeroSection.js?v=20260428a";
import { Section } from "./Home.js?v=20260428a";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "https://esm.sh/react@18.3.1/jsx-runtime";
export function AboutPage() {
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(HeroSection, {
      compact: true,
      eyebrow: "About Jingyuan",
      title: "Industrial Filtration Equipment Built Around Long-Term Operation",
      copy: "Jingyuan manufactures filtration systems for fuel, oil, field service, high-flow transfer, and difficult industrial fluids, with emphasis on regenerable membrane technology and application-specific configuration."
    }), /*#__PURE__*/_jsx(Section, {
      title: "Engineering Focus",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-5 md:grid-cols-3",
        children: ["Application-first selection", "Long-life cleanable filtration", "Industrial operating discipline"].map(item => /*#__PURE__*/_jsxs("article", {
          className: "border border-line bg-white p-6",
          children: [/*#__PURE__*/_jsx("h2", {
            className: "text-xl font-bold text-navy",
            children: item
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-4 leading-7 text-slate-600",
            children: "Jingyuan connects filtration technology to operating cost, maintenance access, fluid behavior, contamination type, and uptime requirements."
          })]
        }, item))
      })
    }), /*#__PURE__*/_jsx(CTASection, {})]
  });
}