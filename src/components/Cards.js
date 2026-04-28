import React from "react";
import { ArrowRight, Factory, Gauge, Layers, ShieldCheck } from "lucide-react";
import { assetPath } from "../utils/assets.js?v=20260428a";
import { jsx as _jsx, jsxs as _jsxs } from "https://esm.sh/react@18.3.1/jsx-runtime";
const iconMap = [ShieldCheck, Layers, Gauge, Factory];
export function ValueCard({
  item,
  index = 0
}) {
  const Icon = iconMap[index % iconMap.length];
  return /*#__PURE__*/_jsxs("article", {
    className: "card-line bg-white p-6 shadow-sm ring-1 ring-line transition hover:-translate-y-1 hover:shadow-industrial",
    children: [/*#__PURE__*/_jsx(Icon, {
      className: "mb-5 text-accent",
      size: 26
    }), /*#__PURE__*/_jsx("h3", {
      className: "text-lg font-bold text-navy",
      children: item.title
    }), /*#__PURE__*/_jsx("p", {
      className: "mt-3 text-sm leading-6 text-slate-600",
      children: item.text
    })]
  });
}
export function SolutionCard({
  item
}) {
  return /*#__PURE__*/_jsxs("article", {
    className: "flex h-full flex-col border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-industrial",
    children: [/*#__PURE__*/_jsx("p", {
      className: "text-xs font-bold uppercase tracking-[0.16em] text-accent",
      children: "Application"
    }), /*#__PURE__*/_jsx("h3", {
      className: "mt-3 text-xl font-bold text-navy",
      children: item.title
    }), /*#__PURE__*/_jsx("p", {
      className: "mt-3 text-sm leading-6 text-slate-600",
      children: item.problem
    }), /*#__PURE__*/_jsx("p", {
      className: "mt-5 text-sm font-semibold text-slate-700",
      children: item.useCases[0]
    }), /*#__PURE__*/_jsxs("a", {
      href: `/solutions/${item.slug}`,
      className: "mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-accent hover:text-navy",
      children: ["Explore Solution ", /*#__PURE__*/_jsx(ArrowRight, {
        size: 16
      })]
    })]
  });
}
export function IndustryCard({
  item
}) {
  return /*#__PURE__*/_jsxs("a", {
    href: `/case-studies?industry=${item.slug}`,
    className: "group relative min-h-[300px] overflow-hidden bg-navy text-white shadow-sm",
    children: [/*#__PURE__*/_jsx("div", {
      className: "absolute inset-0 image-fallback"
    }), /*#__PURE__*/_jsx("img", {
      src: assetPath(item.image),
      alt: "",
      className: "absolute inset-0 h-full w-full object-cover opacity-65 transition duration-300 group-hover:scale-105 group-hover:opacity-25"
    }), /*#__PURE__*/_jsx("div", {
      className: "absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-transparent"
    }), /*#__PURE__*/_jsxs("div", {
      className: "relative flex h-full min-h-[310px] flex-col justify-end p-6",
      children: [/*#__PURE__*/_jsx("p", {
        className: "text-xs font-bold uppercase tracking-[0.18em] text-cyan-200",
        children: "Industry"
      }), /*#__PURE__*/_jsx("h3", {
        className: "mt-3 text-2xl font-bold",
        children: item.title
      }), /*#__PURE__*/_jsx("p", {
        className: "mt-3 text-sm leading-6 text-slate-200 line-clamp-2",
        children: item.pain
      }), /*#__PURE__*/_jsxs("div", {
        className: "mt-4 overflow-hidden border-t border-white/20 pt-4 opacity-100 transition-all duration-300 lg:max-h-0 lg:pt-0 lg:opacity-0 lg:group-hover:max-h-56 lg:group-hover:pt-4 lg:group-hover:opacity-100",
        children: [/*#__PURE__*/_jsx("p", {
          className: "text-sm leading-6 text-slate-200",
          children: item.solutions.slice(0, 2).join(" / ")
        }), /*#__PURE__*/_jsx("span", {
          className: "mt-4 inline-flex text-sm font-bold text-white",
          children: "View Related Cases"
        })]
      })]
    })]
  });
}
export function ProductCard({
  item,
  compact = false
}) {
  return /*#__PURE__*/_jsxs("article", {
    className: "flex h-full flex-col border border-line bg-white p-5 transition hover:-translate-y-1 hover:shadow-industrial",
    children: [/*#__PURE__*/_jsx("div", {
      className: `${compact ? "h-52" : "h-36"} overflow-hidden bg-white`,
      children: /*#__PURE__*/_jsx("img", {
        src: assetPath(item.image),
        alt: "",
        className: "h-full w-full object-contain p-3"
      })
    }), /*#__PURE__*/_jsx("p", {
      className: "mt-5 text-xs font-bold uppercase tracking-[0.15em] text-accent",
      children: item.category
    }), /*#__PURE__*/_jsx("h3", {
      className: "mt-2 text-2xl font-bold text-navy",
      children: item.model
    }), compact ? /*#__PURE__*/_jsx("p", {
      className: "mt-4 text-sm leading-6 text-slate-600",
      children: item.applicationLine
    }) : /*#__PURE__*/_jsxs("dl", {
      className: "mt-4 grid gap-3 text-sm",
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("dt", {
          className: "font-bold text-slate-900",
          children: "Flow range"
        }), /*#__PURE__*/_jsx("dd", {
          className: "mt-1 text-slate-600",
          children: item.flow
        })]
      }), /*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("dt", {
          className: "font-bold text-slate-900",
          children: "Media"
        }), /*#__PURE__*/_jsx("dd", {
          className: "mt-1 text-slate-600",
          children: item.media
        })]
      })]
    }), !compact && /*#__PURE__*/_jsx("p", {
      className: "mt-4 text-sm leading-6 text-slate-600",
      children: item.advantage
    }), /*#__PURE__*/_jsxs("a", {
      href: compact ? "/products" : "/contact",
      className: "mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-accent hover:text-navy",
      children: [compact ? "View Product" : "Ask for Configuration", " ", /*#__PURE__*/_jsx(ArrowRight, {
        size: 16
      })]
    })]
  });
}
export function TechnologyCard({
  item
}) {
  return /*#__PURE__*/_jsxs("a", {
    href: `/technology-blog/${item.slug}`,
    className: "block h-full border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-industrial",
    children: [item.image && /*#__PURE__*/_jsx("div", {
      className: "mb-5 h-40 overflow-hidden bg-slate-200",
      children: /*#__PURE__*/_jsx("img", {
        src: assetPath(item.image),
        alt: "",
        className: "h-full w-full object-cover"
      })
    }), /*#__PURE__*/_jsx("p", {
      className: "text-xs font-bold uppercase tracking-[0.15em] text-accent",
      children: "Technology"
    }), /*#__PURE__*/_jsx("h3", {
      className: "mt-3 text-xl font-bold text-navy",
      children: item.title
    }), /*#__PURE__*/_jsx("p", {
      className: "mt-3 text-sm leading-6 text-slate-600",
      children: item.summary
    }), /*#__PURE__*/_jsxs("span", {
      className: "mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent",
      children: ["Read More ", /*#__PURE__*/_jsx(ArrowRight, {
        size: 16
      })]
    })]
  });
}
export function CaseStudyCard({
  item,
  featured = false
}) {
  return /*#__PURE__*/_jsxs("article", {
    className: `border border-line bg-white ${featured ? "grid lg:grid-cols-[0.85fr_1.15fr]" : ""}`,
    children: [/*#__PURE__*/_jsx("div", {
      className: `image-fallback overflow-hidden ${featured ? "min-h-[340px]" : "h-44"}`,
      children: /*#__PURE__*/_jsx("img", {
        src: assetPath(item.image),
        alt: "",
        className: "h-full w-full object-cover opacity-75 mix-blend-overlay"
      })
    }), /*#__PURE__*/_jsxs("div", {
      className: featured ? "p-6 lg:p-8" : "p-5",
      children: [/*#__PURE__*/_jsx("p", {
        className: "text-[11px] font-bold uppercase tracking-[0.16em] text-accent",
        children: item.industry
      }), /*#__PURE__*/_jsx("h3", {
        className: `mt-3 font-bold leading-tight text-navy ${featured ? "text-2xl" : "text-lg"}`,
        children: item.title
      }), /*#__PURE__*/_jsx("p", {
        className: `mt-3 text-slate-600 ${featured ? "text-sm leading-6" : "text-[13px] leading-5"}`,
        children: item.challenge
      }), /*#__PURE__*/_jsx("div", {
        className: `mt-5 grid gap-3 ${featured ? "sm:grid-cols-3" : "grid-cols-1"}`,
        children: item.metrics.slice(0, 3).map(([label, before, after]) => /*#__PURE__*/_jsx(MetricBlock, {
          label: label,
          value: after,
          sub: before ? `Before: ${before}` : ""
        }, label))
      }), /*#__PURE__*/_jsxs("a", {
        href: `/case-studies/${item.slug}`,
        className: "mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-navy",
        children: ["View Case Study ", /*#__PURE__*/_jsx(ArrowRight, {
          size: 16
        })]
      })]
    })]
  });
}
export function MetricBlock({
  label,
  value,
  sub
}) {
  return /*#__PURE__*/_jsxs("div", {
    className: "border-l-2 border-accent bg-fog p-3",
    children: [/*#__PURE__*/_jsx("p", {
      className: "text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500",
      children: label
    }), /*#__PURE__*/_jsx("p", {
      className: "mt-2 text-sm font-bold leading-5 text-navy md:text-base",
      children: value
    }), sub && /*#__PURE__*/_jsx("p", {
      className: "mt-1 text-xs text-slate-600",
      children: sub
    })]
  });
}
export function CTASection({
  title = "Not Sure Which System Fits Your Application?",
  copy = "Send us your fluid type, flow rate, contamination challenge, and operating environment. Our team will recommend a system configuration based on your process needs.",
  primary = "Request Consultation",
  secondary = "Submit Application Details"
}) {
  return /*#__PURE__*/_jsx("section", {
    className: "bg-navy px-5 py-14 text-white lg:px-8",
    children: /*#__PURE__*/_jsxs("div", {
      className: "mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between",
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("h2", {
          className: "text-3xl font-bold",
          children: title
        }), /*#__PURE__*/_jsx("p", {
          className: "mt-4 max-w-3xl leading-7 text-slate-300",
          children: copy
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "flex shrink-0 flex-col gap-3 sm:flex-row",
        children: [/*#__PURE__*/_jsx("a", {
          href: "/contact",
          className: "bg-accent px-5 py-3 text-center text-sm font-bold text-white hover:bg-navy hover:ring-1 hover:ring-white",
          children: primary
        }), /*#__PURE__*/_jsx("a", {
          href: "/contact",
          className: "border border-white/25 px-5 py-3 text-center text-sm font-bold text-white hover:bg-white hover:text-navy",
          children: secondary
        })]
      })]
    })
  });
}
export function FilterTabs({
  items,
  active,
  onChange
}) {
  return /*#__PURE__*/_jsx("div", {
    className: "flex gap-2 overflow-x-auto pb-2",
    children: items.map(item => /*#__PURE__*/_jsx("button", {
      className: `shrink-0 border px-3 py-2 text-xs font-bold transition md:text-sm ${active === item ? "border-navy bg-navy text-white" : "border-line bg-white text-slate-700 hover:border-accent hover:text-accent"}`,
      onClick: () => onChange(item),
      children: item
    }, item))
  });
}