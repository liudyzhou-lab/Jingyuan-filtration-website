import React from "react";
import { ArrowRight } from "lucide-react";
import { CTASection, IndustryCard, ProductCard, SolutionCard, TechnologyCard } from "../components/Cards.js?v=20260428a";
import { HeroSection } from "../components/HeroSection.js?v=20260428a";
import { caseStudies, industries, products, solutions, technologies } from "../data/siteData.js?v=20260428a";
import { assetPath } from "../utils/assets.js?v=20260428a";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "https://esm.sh/react@18.3.1/jsx-runtime";
const proofItems = ["Multi-year membrane service life", "Industrial fuel & oil applications", "Custom skid and mobile systems", "North America-ready applications"];
const featuredProducts = ["JY-DX40", "JY-DX5", "JY-DL60", "JY-Q325", "JY-H130", "JY-G100", "JY-N95"];
export function Home() {
  const featured = products.filter(item => featuredProducts.includes(item.model));
  const insightCards = technologies.filter(item => item.slug !== "selection-guide").slice(0, 4);
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(HeroSection, {
      eyebrow: "Jingyuan industrial filtration",
      title: "Industrial Filtration Systems Built for Long-Term Operation",
      copy: "Jingyuan designs filtration systems for diesel, oil, fuel storage, and difficult fluids, helping industrial operators reduce maintenance, downtime, and consumable cost.",
      image: "/images/hero/hero-filtration-system.jpg",
      primary: "Explore Solutions",
      secondary: "View Products"
    }), /*#__PURE__*/_jsx(ProofStrip, {}), /*#__PURE__*/_jsx(Section, {
      title: "Built from Years of Field Experience",
      eyebrow: "About Jingyuan",
      compact: true,
      children: /*#__PURE__*/_jsxs("div", {
        className: "grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "max-w-md",
          children: [/*#__PURE__*/_jsx("p", {
            className: "text-lg leading-8 text-slate-700",
            children: "Jingyuan was built around a simple idea: filtration should make industrial operations easier, not add another maintenance burden. With years of experience in fuel, oil, and difficult-fluid applications, our team designs systems around real operating conditions, from mobile field service to plant-side purification and high-flow transfer environments."
          }), /*#__PURE__*/_jsxs("a", {
            href: "/about",
            className: "mt-7 inline-flex items-center gap-2 border-b-2 border-accent pb-1 text-sm font-bold text-navy",
            children: ["Learn More About Jingyuan ", /*#__PURE__*/_jsx(ArrowRight, {
              size: 16
            })]
          })]
        }), /*#__PURE__*/_jsxs("div", {
          children: [/*#__PURE__*/_jsx("div", {
            className: "aspect-[16/8] overflow-hidden bg-white shadow-sm",
            children: /*#__PURE__*/_jsx("img", {
              src: assetPath("/images/company/factory-or-team.png"),
              alt: "",
              className: "h-full w-full object-cover"
            })
          }), /*#__PURE__*/_jsxs("div", {
            className: "mt-5 grid grid-cols-2 gap-x-8 gap-y-4 border-t-2 border-navy pt-6 text-sm font-bold text-navy md:grid-cols-4",
            children: [/*#__PURE__*/_jsx("span", {
              children: "Field service"
            }), /*#__PURE__*/_jsx("span", {
              children: "Plant purification"
            }), /*#__PURE__*/_jsx("span", {
              children: "Bulk transfer"
            }), /*#__PURE__*/_jsx("span", {
              children: "Difficult fluids"
            })]
          })]
        })]
      })
    }), /*#__PURE__*/_jsx(Section, {
      title: "Industries We Serve",
      intro: "Explore how filtration challenges change across industries, and view related case studies.",
      compact: true,
      className: "bg-white",
      children: /*#__PURE__*/_jsx("div", {
        className: "grid gap-5 md:grid-cols-2 lg:grid-cols-4",
        children: industries.map(item => /*#__PURE__*/_jsx(IndustryCard, {
          item: item
        }, item.slug))
      })
    }), /*#__PURE__*/_jsxs(Section, {
      title: "Solutions by Application",
      intro: "Five entry points for the most common industrial filtration challenges.",
      compact: true,
      children: [/*#__PURE__*/_jsx("div", {
        className: "grid gap-5 md:grid-cols-2 xl:grid-cols-5",
        children: solutions.map(item => /*#__PURE__*/_jsx(SolutionCard, {
          item: item
        }, item.slug))
      }), /*#__PURE__*/_jsx(SectionCTA, {
        href: "/solutions",
        label: "Explore All Solutions"
      })]
    }), /*#__PURE__*/_jsxs("section", {
      className: "relative overflow-hidden bg-navy px-5 py-16 text-white lg:px-8 lg:py-20",
      children: [/*#__PURE__*/_jsx("img", {
        src: assetPath("/images/company/filter-production.jpg"),
        alt: "",
        className: "absolute inset-0 h-full w-full object-cover opacity-35"
      }), /*#__PURE__*/_jsx("div", {
        className: "absolute inset-0 bg-black/62"
      }), /*#__PURE__*/_jsxs("div", {
        className: "relative mx-auto max-w-7xl",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "mb-10 max-w-3xl",
          children: [/*#__PURE__*/_jsx("p", {
            className: "mb-3 text-xs font-bold uppercase tracking-[0.18em] text-white/70",
            children: "Knowledge Center"
          }), /*#__PURE__*/_jsx("h2", {
            className: "text-3xl font-bold md:text-4xl",
            children: "Technical Insights"
          }), /*#__PURE__*/_jsx("div", {
            className: "mt-5 h-[2px] w-56 bg-white"
          })]
        }), /*#__PURE__*/_jsx("div", {
          className: "grid gap-5 md:grid-cols-2 lg:grid-cols-4",
          children: insightCards.map(item => /*#__PURE__*/_jsx(TechnologyCard, {
            item: item
          }, item.slug))
        })]
      })]
    }), /*#__PURE__*/_jsxs(Section, {
      title: "Featured Systems",
      intro: "Representative systems across skid, mobile, high-flow, and media-free filtration platforms.",
      compact: true,
      children: [/*#__PURE__*/_jsx("div", {
        className: "-mx-5 flex snap-x gap-5 overflow-x-auto px-5 pb-4 lg:mx-0 lg:px-0",
        children: featured.map(item => /*#__PURE__*/_jsx("div", {
          className: "w-[280px] shrink-0 snap-start sm:w-[320px]",
          children: /*#__PURE__*/_jsx(ProductCard, {
            item: item,
            compact: true
          })
        }, item.model))
      }), /*#__PURE__*/_jsx(SectionCTA, {
        href: "/products",
        label: "View All Products"
      })]
    }), /*#__PURE__*/_jsx(Section, {
      title: "Featured Case Study",
      compact: true,
      className: "bg-white",
      children: /*#__PURE__*/_jsx(FeaturedCaseStudy, {})
    }), /*#__PURE__*/_jsx(CTASection, {
      copy: "Send us your fluid type, flow rate, contamination issue, and operating environment. Our team can help recommend the right system configuration."
    })]
  });
}
function FeaturedCaseStudy() {
  const study = caseStudies[0];
  const metrics = [["ISO cleanliness", "ISO 21/19/16 -> ISO 15/13/10"], ["Rework rate", "About 5% -> below 0.2%"], ["Deployment", "Expanded from 1 unit to 4 systems"]];
  return /*#__PURE__*/_jsxs("article", {
    className: "grid overflow-hidden border border-line bg-white lg:grid-cols-[1fr_1.1fr]",
    children: [/*#__PURE__*/_jsx("div", {
      className: "image-fallback min-h-[320px]",
      children: /*#__PURE__*/_jsx("img", {
        src: assetPath(study.image),
        alt: "",
        className: "h-full w-full object-cover opacity-80 mix-blend-overlay"
      })
    }), /*#__PURE__*/_jsxs("div", {
      className: "p-6 lg:p-9",
      children: [/*#__PURE__*/_jsx("p", {
        className: "text-xs font-bold uppercase tracking-[0.18em] text-accent",
        children: "Case Study"
      }), /*#__PURE__*/_jsx("h3", {
        className: "mt-3 max-w-2xl text-3xl font-bold leading-tight text-navy",
        children: "Texas Lubricant Manufacturer Improves Oil Cleanliness and Reduces Rework"
      }), /*#__PURE__*/_jsx("p", {
        className: "mt-4 max-w-2xl leading-7 text-slate-600",
        children: "JY-DX40 systems were installed from blending tank outlet to automatic filling line to improve final oil cleanliness and reduce rework."
      }), /*#__PURE__*/_jsx("div", {
        className: "mt-6 grid gap-3 sm:grid-cols-3",
        children: metrics.map(([label, value]) => /*#__PURE__*/_jsxs("div", {
          className: "border-l-2 border-accent bg-fog p-4",
          children: [/*#__PURE__*/_jsx("p", {
            className: "text-xs font-bold uppercase tracking-[0.14em] text-steel",
            children: label
          }), /*#__PURE__*/_jsx("p", {
            className: "mt-2 text-base font-bold text-navy",
            children: value
          })]
        }, label))
      }), /*#__PURE__*/_jsxs("a", {
        href: `/case-studies/${study.slug}`,
        className: "mt-7 inline-flex items-center gap-2 bg-navy px-5 py-3 text-sm font-bold text-white transition hover:bg-accent",
        children: ["View Case Study ", /*#__PURE__*/_jsx(ArrowRight, {
          size: 16
        })]
      })]
    })]
  });
}
function ProofStrip() {
  return /*#__PURE__*/_jsx("section", {
    className: "border-b border-line bg-white px-5 lg:px-8",
    children: /*#__PURE__*/_jsx("div", {
      className: "mx-auto grid max-w-7xl gap-0 md:grid-cols-4",
      children: proofItems.map((item, index) => /*#__PURE__*/_jsxs("div", {
        className: "border-line py-6 md:border-l md:px-6 first:md:border-l-0",
        children: [/*#__PURE__*/_jsxs("p", {
          className: "text-xs font-bold uppercase tracking-[0.18em] text-steel",
          children: ["0", index + 1]
        }), /*#__PURE__*/_jsx("p", {
          className: "mt-2 text-sm font-bold text-navy",
          children: item
        })]
      }, item))
    })
  });
}
function SectionCTA({
  href,
  label
}) {
  return /*#__PURE__*/_jsx("div", {
    className: "mt-8",
    children: /*#__PURE__*/_jsxs("a", {
      href: href,
      className: "inline-flex items-center gap-2 bg-navy px-5 py-3 text-sm font-bold text-white transition hover:bg-accent",
      children: [label, " ", /*#__PURE__*/_jsx(ArrowRight, {
        size: 16
      })]
    })
  });
}
export function Section({
  title,
  intro,
  children,
  className = "",
  eyebrow = "Jingyuan",
  compact = false
}) {
  return /*#__PURE__*/_jsx("section", {
    className: `px-5 ${compact ? "py-12 lg:py-16" : "py-14 lg:py-20"} lg:px-8 ${className}`,
    children: /*#__PURE__*/_jsxs("div", {
      className: "mx-auto max-w-7xl",
      children: [/*#__PURE__*/_jsxs("div", {
        className: "mb-8 max-w-3xl",
        children: [/*#__PURE__*/_jsx("p", {
          className: "mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent",
          children: eyebrow
        }), /*#__PURE__*/_jsx("h2", {
          className: "text-3xl font-bold tracking-tight text-navy md:text-4xl",
          children: title
        }), intro && /*#__PURE__*/_jsx("p", {
          className: "mt-4 leading-7 text-slate-600",
          children: intro
        })]
      }), children]
    })
  });
}