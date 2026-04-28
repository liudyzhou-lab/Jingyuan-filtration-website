import React from "react";
import { HeroSection } from "../components/HeroSection.js?v=20260428a";
import { Section } from "./Home.js?v=20260428a";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "https://esm.sh/react@18.3.1/jsx-runtime";
const fields = ["Name", "Company", "Email", "Phone", "Country/region", "Industry", "Fluid type", "Flow rate", "Contamination issue", "Current filtration method", "Required cleanliness target", "Operating temperature", "Viscosity"];
export function ContactPage() {
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx(HeroSection, {
      compact: true,
      eyebrow: "Technical Consultation",
      title: "Submit Your Application Details",
      copy: "Our team will recommend a filtration configuration based on your fluid, flow rate, contamination type, and operating environment.",
      primary: "Send Application",
      secondary: "Explore Products"
    }), /*#__PURE__*/_jsx(Section, {
      title: "Application Form",
      children: /*#__PURE__*/_jsxs("form", {
        className: "grid gap-5 border border-line bg-white p-6 shadow-sm lg:grid-cols-2",
        children: [fields.map(field => /*#__PURE__*/_jsxs("label", {
          className: "grid gap-2 text-sm font-bold text-navy",
          children: [field, /*#__PURE__*/_jsx("input", {
            className: "border border-line bg-fog px-4 py-3 font-normal text-slate-800 outline-none focus:border-accent",
            placeholder: field
          })]
        }, field)), /*#__PURE__*/_jsxs("label", {
          className: "grid gap-2 text-sm font-bold text-navy",
          children: ["Desired installation type", /*#__PURE__*/_jsxs("select", {
            className: "border border-line bg-fog px-4 py-3 font-normal text-slate-800 outline-none focus:border-accent",
            children: [/*#__PURE__*/_jsx("option", {
              children: "Mobile"
            }), /*#__PURE__*/_jsx("option", {
              children: "Skid"
            }), /*#__PURE__*/_jsx("option", {
              children: "Container"
            }), /*#__PURE__*/_jsx("option", {
              children: "Inline"
            }), /*#__PURE__*/_jsx("option", {
              children: "Custom"
            })]
          })]
        }), /*#__PURE__*/_jsxs("label", {
          className: "grid gap-2 text-sm font-bold text-navy",
          children: ["Upload file", /*#__PURE__*/_jsx("input", {
            type: "file",
            className: "border border-line bg-fog px-4 py-3 font-normal text-slate-800 outline-none focus:border-accent"
          })]
        }), /*#__PURE__*/_jsxs("label", {
          className: "grid gap-2 text-sm font-bold text-navy lg:col-span-2",
          children: ["Message", /*#__PURE__*/_jsx("textarea", {
            rows: "6",
            className: "border border-line bg-fog px-4 py-3 font-normal text-slate-800 outline-none focus:border-accent",
            placeholder: "Describe the process, contamination issue, operating schedule, and any required cleanliness target."
          })]
        }), /*#__PURE__*/_jsx("div", {
          className: "lg:col-span-2",
          children: /*#__PURE__*/_jsx("button", {
            type: "button",
            className: "bg-accent px-6 py-3 text-sm font-bold text-white hover:bg-cyan-700",
            children: "Submit application details"
          })
        })]
      })
    })]
  });
}