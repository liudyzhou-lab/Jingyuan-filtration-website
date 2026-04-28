import React, { useMemo, useState } from "react";
import { CaseStudyCard, CTASection, FilterTabs, MetricBlock } from "../components/Cards.js?v=20260428a";
import { HeroSection } from "../components/HeroSection.js?v=20260428a";
import { caseStudies, industries } from "../data/siteData.js?v=20260428a";
import { Section } from "./Home.js?v=20260428a";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "https://esm.sh/react@18.3.1/jsx-runtime";
const industryFilters = Array.from(new Set(caseStudies.map(item => item.industry))).sort();
const filters = ["All", ...industryFilters];
export function CaseStudiesPage() {
  const queryString = window.location.protocol === "file:" ? window.location.hash.split("?")[1] || "" : window.location.search;
  const initialIndustry = new URLSearchParams(queryString).get("industry");
  const initialIndustryTitle = industries.find(item => item.slug === initialIndustry)?.title || "All";
  const [active, setActive] = useState(initialIndustryTitle);
  const filtered = useMemo(() => active === "All" ? caseStudies : caseStudies.filter(item => [item.industry, item.application, item.system].includes(active)), [active]);
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(HeroSection, {
      compact: true,
      eyebrow: "Industries & Case Studies",
      title: "Case Studies by Industry",
      copy: "Browse proof points by operating environment, application, fluid type, and filtration system."
    }), /*#__PURE__*/_jsxs(Section, {
      title: "Industry and Case Study Library",
      compact: true,
      children: [/*#__PURE__*/_jsx(FilterTabs, {
        items: filters,
        active: active,
        onChange: setActive
      }), /*#__PURE__*/_jsx("div", {
        className: "mt-8",
        children: active === "All" && filtered.length ? /*#__PURE__*/_jsx(GroupedCaseStudies, {
          cases: filtered
        }) : filtered.length ? /*#__PURE__*/_jsx("div", {
          className: "grid gap-5",
          children: filtered.map(item => /*#__PURE__*/_jsx(CaseStudyCard, {
            item: item,
            featured: true
          }, item.slug))
        }) : /*#__PURE__*/_jsxs("div", {
          className: "border border-line bg-white p-8",
          children: [/*#__PURE__*/_jsx("h2", {
            className: "text-2xl font-bold text-navy",
            children: "Application references available on request"
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-3 text-slate-600",
            children: "This industry does not have a public case study yet. Jingyuan can discuss comparable operating conditions during consultation."
          })]
        })
      })]
    }), /*#__PURE__*/_jsx(CTASection, {})]
  });
}
function GroupedCaseStudies({
  cases
}) {
  const groups = cases.reduce((acc, item) => {
    acc[item.industry] = acc[item.industry] || [];
    acc[item.industry].push(item);
    return acc;
  }, {});
  return /*#__PURE__*/_jsx("div", {
    className: "grid gap-12",
    children: Object.entries(groups).sort(([a], [b]) => a.localeCompare(b)).map(([industry, items]) => /*#__PURE__*/_jsxs("section", {
      children: [/*#__PURE__*/_jsxs("div", {
        className: "mb-5 flex items-end justify-between gap-4 border-b border-line pb-3",
        children: [/*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("p", {
            className: "text-[11px] font-bold uppercase tracking-[0.18em] text-accent",
            children: "Industry"
          }), /*#__PURE__*/_jsx("h2", {
            className: "mt-1 text-xl font-bold text-navy md:text-2xl",
            children: industry
          })]
        }), /*#__PURE__*/_jsxs("p", {
          className: "text-xs font-bold uppercase tracking-[0.12em] text-steel",
          children: [items.length, " cases"]
        })]
      }), /*#__PURE__*/_jsx("div", {
        className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
        children: items.map(item => /*#__PURE__*/_jsx(CaseStudyCard, {
          item: item
        }, item.slug))
      })]
    }, industry))
  });
}
export function CaseStudyDetail({
  study
}) {
  if (!study) return null;
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(HeroSection, {
      compact: true,
      eyebrow: "Case Study",
      title: study.title,
      copy: `${study.background} Application: ${study.application}. System: ${study.system}.`,
      image: study.image,
      primary: "Discuss Similar Application",
      secondary: "View Products"
    }), /*#__PURE__*/_jsx(Section, {
      title: "Customer Background",
      children: /*#__PURE__*/_jsxs("div", {
        className: "grid gap-5 lg:grid-cols-3",
        children: [/*#__PURE__*/_jsxs("article", {
          className: "border border-line bg-white p-6 lg:col-span-2",
          children: [/*#__PURE__*/_jsx("h2", {
            className: "text-xl font-bold text-navy",
            children: "Challenge"
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-4 leading-7 text-slate-600",
            children: study.challenge
          })]
        }), /*#__PURE__*/_jsxs("article", {
          className: "border border-line bg-white p-6",
          children: [/*#__PURE__*/_jsx("h2", {
            className: "text-xl font-bold text-navy",
            children: "System installed"
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-4 leading-7 text-slate-600",
            children: study.system
          })]
        })]
      })
    }), /*#__PURE__*/_jsx(Section, {
      title: "Results Table",
      className: "bg-white",
      children: /*#__PURE__*/_jsx("div", {
        className: "overflow-x-auto border border-line",
        children: /*#__PURE__*/_jsxs("table", {
          className: "w-full min-w-[720px] border-collapse bg-white text-left text-sm",
          children: [/*#__PURE__*/_jsx("thead", {
            className: "bg-navy text-white",
            children: /*#__PURE__*/_jsxs("tr", {
              children: [/*#__PURE__*/_jsx("th", {
                className: "p-4",
                children: "Metric"
              }), /*#__PURE__*/_jsx("th", {
                className: "p-4",
                children: "Before"
              }), /*#__PURE__*/_jsx("th", {
                className: "p-4",
                children: "After"
              })]
            })
          }), /*#__PURE__*/_jsx("tbody", {
            children: study.metrics.map(([metric, before, after]) => /*#__PURE__*/_jsxs("tr", {
              className: "border-t border-line",
              children: [/*#__PURE__*/_jsx("td", {
                className: "p-4 font-bold text-navy",
                children: metric
              }), /*#__PURE__*/_jsx("td", {
                className: "p-4 text-slate-600",
                children: before
              }), /*#__PURE__*/_jsx("td", {
                className: "p-4 text-slate-900",
                children: after
              })]
            }, metric))
          })]
        })
      })
    }), /*#__PURE__*/_jsxs(Section, {
      title: "Business Impact",
      children: [/*#__PURE__*/_jsx("div", {
        className: "grid gap-5 md:grid-cols-3",
        children: study.metrics.slice(0, 3).map(([label, before, after]) => /*#__PURE__*/_jsx(MetricBlock, {
          label: label,
          value: after,
          sub: before ? `Before: ${before}` : ""
        }, label))
      }), /*#__PURE__*/_jsx("p", {
        className: "mt-8 max-w-3xl leading-7 text-slate-700",
        children: study.impact
      })]
    }), /*#__PURE__*/_jsx(CTASection, {})]
  });
}