import React from "react";
import { CTASection, IndustryCard } from "../components/Cards.js?v=20260428a";
import { HeroSection } from "../components/HeroSection.js?v=20260428a";
import { industries } from "../data/siteData.js?v=20260428a";
import { Section } from "./Home.js?v=20260428a";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "https://esm.sh/react@18.3.1/jsx-runtime";
export function IndustriesPage() {
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(HeroSection, {
      compact: true,
      eyebrow: "Industries",
      title: "Filtration for High-Accountability Industrial Operations",
      copy: "Industry pages focus on where the contamination risk shows up, what it can cost, and which Jingyuan systems fit the operating environment."
    }), /*#__PURE__*/_jsx(Section, {
      title: "Industries We Serve",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-5 md:grid-cols-2 lg:grid-cols-4",
        children: industries.map(item => /*#__PURE__*/_jsx(IndustryCard, {
          item: item
        }, item.slug))
      })
    }), /*#__PURE__*/_jsx(CTASection, {})]
  });
}
export function IndustryDetail({
  industry
}) {
  if (!industry) return null;
  const risks = ["Contaminated fluid can shorten component life and increase maintenance frequency.", "Unexpected filter changeout can interrupt production, fueling, or standby readiness.", "Poor cleanliness control can create rework, quality claims, or downstream equipment risk."];
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(HeroSection, {
      compact: true,
      eyebrow: "Industry",
      title: industry.title,
      copy: industry.pain,
      image: industry.image,
      primary: "Discuss This Application",
      secondary: "View Solutions"
    }), /*#__PURE__*/_jsx(Section, {
      title: "Industry-Specific Problem",
      children: /*#__PURE__*/_jsxs("div", {
        className: "grid gap-5 lg:grid-cols-3",
        children: [/*#__PURE__*/_jsxs("article", {
          className: "border border-line bg-white p-6 lg:col-span-2",
          children: [/*#__PURE__*/_jsx("h2", {
            className: "text-xl font-bold text-navy",
            children: "Operating challenge"
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-4 leading-7 text-slate-600",
            children: industry.pain
          })]
        }), /*#__PURE__*/_jsxs("article", {
          className: "border border-line bg-white p-6",
          children: [/*#__PURE__*/_jsx("h2", {
            className: "text-xl font-bold text-navy",
            children: "Recommended products"
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-4 leading-7 text-slate-600",
            children: industry.products.join(", ")
          })]
        })]
      })
    }), /*#__PURE__*/_jsx(Section, {
      title: "Operational Risks",
      className: "bg-white",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-5 md:grid-cols-3",
        children: risks.map(risk => /*#__PURE__*/_jsx("div", {
          className: "border border-line bg-fog p-6 leading-7 text-slate-700",
          children: risk
        }, risk))
      })
    }), /*#__PURE__*/_jsx(Section, {
      title: "Relevant Jingyuan Solutions",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-5 md:grid-cols-2",
        children: industry.solutions.map(solution => /*#__PURE__*/_jsxs("div", {
          className: "border border-line bg-white p-6",
          children: [/*#__PURE__*/_jsx("h3", {
            className: "text-xl font-bold text-navy",
            children: solution
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-3 text-sm text-slate-600",
            children: "Configured according to fluid type, flow rate, contamination load, and installation environment."
          })]
        }, solution))
      })
    }), /*#__PURE__*/_jsx(Section, {
      title: "Related Technologies and Case Studies",
      className: "bg-white",
      children: /*#__PURE__*/_jsxs("div", {
        className: "grid gap-5 md:grid-cols-2",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "border border-line bg-fog p-6",
          children: [/*#__PURE__*/_jsx("h3", {
            className: "font-bold text-navy",
            children: "Related technologies"
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-4 text-slate-600",
            children: industry.technologies.join(", ")
          })]
        }), /*#__PURE__*/_jsxs("div", {
          className: "border border-line bg-fog p-6",
          children: [/*#__PURE__*/_jsx("h3", {
            className: "font-bold text-navy",
            children: "Related case studies"
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-4 text-slate-600",
            children: industry.cases.length ? industry.cases.join(", ") : "Application references available during technical consultation."
          })]
        })]
      })
    }), /*#__PURE__*/_jsx(CTASection, {})]
  });
}