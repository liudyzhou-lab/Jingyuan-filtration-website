import React from "react";
import { ArrowRight } from "lucide-react";
import { assetPath } from "../utils/assets.js?v=20260428a";
import { jsx as _jsx, jsxs as _jsxs } from "https://esm.sh/react@18.3.1/jsx-runtime";
export function HeroSection({
  eyebrow,
  title,
  copy,
  image = "/images/hero/hero-filtration-system.jpg",
  primary = "Request a Technical Consultation",
  secondary = "Explore Solutions",
  compact = false
}) {
  if (!compact) {
    return /*#__PURE__*/_jsxs("section", {
      className: "relative min-h-[740px] overflow-hidden bg-navy text-white md:min-h-[760px]",
      children: [/*#__PURE__*/_jsx("img", {
        src: assetPath(image),
        alt: "",
        className: "absolute inset-0 h-full w-full object-cover"
      }), /*#__PURE__*/_jsx("div", {
        className: "absolute inset-0 bg-black/45"
      }), /*#__PURE__*/_jsx("div", {
        className: "absolute inset-0 bg-gradient-to-r from-black/88 via-black/68 to-black/35"
      }), /*#__PURE__*/_jsx("div", {
        className: "technical-grid absolute inset-0 opacity-45"
      }), /*#__PURE__*/_jsx("div", {
        className: "relative mx-auto flex min-h-[740px] max-w-7xl items-center px-5 pt-20 md:min-h-[760px] lg:px-8",
        children: /*#__PURE__*/_jsxs("div", {
          className: "max-w-2xl",
          children: [eyebrow && /*#__PURE__*/_jsx("p", {
            className: "mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-white/70",
            children: eyebrow
          }), /*#__PURE__*/_jsx("div", {
            className: "mb-6 h-[3px] w-56 bg-accent"
          }), /*#__PURE__*/_jsx("h1", {
            className: "max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl",
            children: title
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-6 max-w-xl text-base leading-8 text-white/82 md:text-lg",
            children: copy
          }), /*#__PURE__*/_jsxs("div", {
            className: "mt-9 flex flex-col gap-3 sm:flex-row",
            children: [/*#__PURE__*/_jsxs("a", {
              href: primary.includes("Explore") ? "/solutions" : "/contact",
              className: "inline-flex items-center justify-center gap-2 rounded-full border border-white/45 bg-white/10 px-7 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition hover:border-white hover:bg-white hover:text-navy",
              children: [primary, " ", /*#__PURE__*/_jsx(ArrowRight, {
                size: 17
              })]
            }), /*#__PURE__*/_jsx("a", {
              href: secondary.includes("Products") ? "/products" : "/solutions",
              className: "inline-flex items-center justify-center rounded-full border border-white/45 px-7 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition hover:border-accent hover:bg-accent",
              children: secondary
            })]
          })]
        })
      })]
    });
  }
  return /*#__PURE__*/_jsx("section", {
    className: "relative overflow-hidden bg-navy py-16 text-white",
    children: /*#__PURE__*/_jsxs("div", {
      className: "technical-grid relative mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:px-8",
      children: [/*#__PURE__*/_jsxs("div", {
        children: [eyebrow && /*#__PURE__*/_jsx("p", {
          className: "mb-5 border-l-2 border-accent pl-4 text-sm font-semibold uppercase tracking-[0.22em] text-white/65",
          children: eyebrow
        }), /*#__PURE__*/_jsx("h1", {
          className: `${compact ? "text-4xl" : "text-4xl md:text-6xl"} max-w-4xl font-bold leading-tight tracking-tight`,
          children: title
        }), /*#__PURE__*/_jsx("p", {
          className: "mt-6 max-w-2xl text-lg leading-8 text-slate-300",
          children: copy
        }), /*#__PURE__*/_jsxs("div", {
          className: "mt-8 flex flex-col gap-3 sm:flex-row",
          children: [/*#__PURE__*/_jsxs("a", {
            href: primary.includes("Explore") ? "/solutions" : "/contact",
            className: "inline-flex items-center justify-center gap-2 bg-white px-5 py-3 text-sm font-bold text-navy transition hover:bg-accent hover:text-white",
            children: [primary, " ", /*#__PURE__*/_jsx(ArrowRight, {
              size: 17
            })]
          }), /*#__PURE__*/_jsx("a", {
            href: secondary.includes("Products") ? "/products" : "/solutions",
            className: "inline-flex items-center justify-center border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:border-blue hover:text-white",
            children: secondary
          })]
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "relative min-h-[320px] overflow-hidden border border-white/10 bg-slate-800 shadow-industrial",
        children: [/*#__PURE__*/_jsx("div", {
          className: "absolute inset-0 image-fallback"
        }), /*#__PURE__*/_jsx("img", {
          src: assetPath(image),
          alt: "",
          className: "absolute inset-0 h-full w-full object-cover mix-blend-overlay"
        }), /*#__PURE__*/_jsx("div", {
          className: "absolute inset-x-0 bottom-0 border-t border-white/15 bg-navy/75 p-5 backdrop-blur",
          children: /*#__PURE__*/_jsxs("div", {
            className: "grid grid-cols-3 gap-4 text-xs uppercase tracking-[0.14em] text-slate-300",
            children: [/*#__PURE__*/_jsx("span", {
              children: "Field proven"
            }), /*#__PURE__*/_jsx("span", {
              children: "Cleanable media"
            }), /*#__PURE__*/_jsx("span", {
              children: "Skid systems"
            })]
          })
        })]
      })]
    })
  });
}