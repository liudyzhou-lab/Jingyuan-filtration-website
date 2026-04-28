import React from "react";
import { CTASection, SolutionCard } from "../components/Cards.js?v=20260428a";
import { HeroSection } from "../components/HeroSection.js?v=20260428a";
import { solutions, technologies, industries } from "../data/siteData.js?v=20260428a";
import { Section } from "./Home.js?v=20260428a";
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "https://esm.sh/react@18.3.1/jsx-runtime";
export function SolutionsPage() {
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(HeroSection, {
      compact: true,
      eyebrow: "Solutions",
      title: "Application-Focused Filtration Systems",
      copy: "Choose by the operating problem first: field filtration, in-plant oil purification, fuel storage, high-flow transfer, or difficult fluids."
    }), /*#__PURE__*/_jsx(Section, {
      title: "Solutions by Application",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3",
        children: solutions.map(item => /*#__PURE__*/_jsx(SolutionCard, {
          item: item
        }, item.slug))
      })
    }), /*#__PURE__*/_jsx(CTASection, {})]
  });
}
export function SolutionDetail({
  solution
}) {
  if (!solution) return null;
  const relatedTech = technologies.filter(tech => solution.technologies.includes(tech.title));
  const relatedIndustries = industries.filter(industry => solution.industries.includes(industry.title));
  const blocks = [["Problem", solution.detail.problem], ["Why traditional filtration falls short", solution.detail.traditional], ["Jingyuan solution approach", solution.detail.approach]];
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(HeroSection, {
      compact: true,
      eyebrow: "Solution",
      title: solution.title,
      copy: solution.problem,
      primary: "Submit Application Details",
      secondary: "View Products"
    }), /*#__PURE__*/_jsx(Section, {
      title: "Application Overview",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-5 lg:grid-cols-3",
        children: blocks.map(([title, text]) => /*#__PURE__*/_jsxs("article", {
          className: "border border-line bg-white p-6",
          children: [/*#__PURE__*/_jsx("h2", {
            className: "text-xl font-bold text-navy",
            children: title
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-4 leading-7 text-slate-600",
            children: text
          })]
        }, title))
      })
    }), /*#__PURE__*/_jsx(Section, {
      title: "Relevant Technologies",
      className: "bg-white",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-5 md:grid-cols-2",
        children: relatedTech.map(tech => /*#__PURE__*/_jsxs("a", {
          className: "border border-line bg-fog p-6 hover:shadow-industrial",
          href: `/technology/${tech.slug}`,
          children: [/*#__PURE__*/_jsx("h3", {
            className: "text-xl font-bold text-navy",
            children: tech.title
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-3 leading-7 text-slate-600",
            children: tech.summary
          })]
        }, tech.slug))
      })
    }), /*#__PURE__*/_jsx(Section, {
      title: "Recommended Product Families",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-5 md:grid-cols-2 lg:grid-cols-3",
        children: solution.detail.families.map(family => /*#__PURE__*/_jsxs("div", {
          className: "border border-line bg-white p-6",
          children: [/*#__PURE__*/_jsx("h3", {
            className: "text-xl font-bold text-navy",
            children: family
          }), /*#__PURE__*/_jsxs("p", {
            className: "mt-3 text-sm leading-6 text-slate-600",
            children: ["Recommended models: ", solution.products.join(", ")]
          })]
        }, family))
      })
    }), /*#__PURE__*/_jsx(Section, {
      title: "Related Industries and Case Studies",
      className: "bg-white",
      children: /*#__PURE__*/_jsxs("div", {
        className: "grid gap-5 md:grid-cols-2",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "border border-line bg-fog p-6",
          children: [/*#__PURE__*/_jsx("h3", {
            className: "font-bold text-navy",
            children: "Related industries"
          }), /*#__PURE__*/_jsx("div", {
            className: "mt-4 flex flex-wrap gap-2",
            children: relatedIndustries.map(item => /*#__PURE__*/_jsx("a", {
              className: "bg-white px-3 py-2 text-sm font-semibold text-accent",
              href: `/industries/${item.slug}`,
              children: item.title
            }, item.slug))
          })]
        }), /*#__PURE__*/_jsxs("div", {
          className: "border border-line bg-fog p-6",
          children: [/*#__PURE__*/_jsx("h3", {
            className: "font-bold text-navy",
            children: "Related case studies"
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-4 text-sm leading-6 text-slate-600",
            children: solution.detail.cases.length ? solution.detail.cases.join(", ") : "No public case study is attached yet. Contact Jingyuan for comparable application references."
          })]
        })]
      })
    }), /*#__PURE__*/_jsx(CTASection, {})]
  });
}