import React, { useMemo, useState } from "react";
import { CTASection, FilterTabs, ProductCard } from "../components/Cards.js?v=20260428a";
import { HeroSection } from "../components/HeroSection.js?v=20260428a";
import { productFamilies, products } from "../data/siteData.js?v=20260428a";
import { Section } from "./Home.js?v=20260428a";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "https://esm.sh/react@18.3.1/jsx-runtime";
export function ProductsPage() {
  const [active, setActive] = useState("All");
  const filtered = useMemo(() => active === "All" ? products : products.filter(item => item.category === active), [active]);
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(HeroSection, {
      compact: true,
      eyebrow: "Products",
      title: "Filtration Systems for Every Operating Scale",
      copy: "Filter by family to compare portable units, generator protection, industrial oil purification, high-flow skids, and difficult-fluid systems.",
      primary: "Ask for Configuration",
      secondary: "View Case Studies"
    }), /*#__PURE__*/_jsxs(Section, {
      title: "Product Families",
      children: [/*#__PURE__*/_jsx(FilterTabs, {
        items: productFamilies,
        active: active,
        onChange: setActive
      }), /*#__PURE__*/_jsx("div", {
        className: "mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
        children: filtered.map(item => /*#__PURE__*/_jsx(ProductCard, {
          item: item
        }, item.model))
      })]
    }), /*#__PURE__*/_jsx(CTASection, {})]
  });
}