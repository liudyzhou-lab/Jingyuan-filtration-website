import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Header } from "./components/Header.js?v=20260428a";
import { Footer } from "./components/Footer.js?v=20260428a";
import { Home } from "./pages/Home.js?v=20260428a";
import { SolutionsPage, SolutionDetail } from "./pages/Solutions.js?v=20260428a";
import { IndustriesPage, IndustryDetail } from "./pages/Industries.js?v=20260428a";
import { TechnologyDetail, TechnologyPage } from "./pages/Technology.js?v=20260428a";
import { ProductsPage } from "./pages/Products.js?v=20260428a";
import { CaseStudiesPage, CaseStudyDetail } from "./pages/CaseStudies.js?v=20260428a";
import { ResourcesPage } from "./pages/Resources.js?v=20260428a";
import { AboutPage } from "./pages/About.js?v=20260428a";
import { ContactPage } from "./pages/Contact.js?v=20260428a";
import { caseStudies, industries, solutions, technologies } from "./data/siteData.js?v=20260428a";
import { currentRoutePath, navigateToRoute } from "./utils/assets.js?v=20260428a";
import { jsx as _jsx, jsxs as _jsxs } from "https://esm.sh/react@18.3.1/jsx-runtime";
function App() {
  const [path, setPath] = useState(getCurrentPath());
  useEffect(() => {
    const updatePath = () => setPath(getCurrentPath());
    const onClick = event => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.("a[href]");
      const href = link?.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//") || link.target === "_blank") return;
      event.preventDefault();
      navigateToRoute(href);
      updatePath();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    };
    window.addEventListener("hashchange", updatePath);
    window.addEventListener("popstate", updatePath);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", updatePath);
      window.removeEventListener("popstate", updatePath);
      document.removeEventListener("click", onClick);
    };
  }, []);
  const page = resolvePage(path);
  return /*#__PURE__*/_jsxs("div", {
    className: "min-h-screen bg-fog",
    children: [/*#__PURE__*/_jsx(Header, {}), /*#__PURE__*/_jsx("main", {
      id: "main",
      children: page
    }), /*#__PURE__*/_jsx(Footer, {})]
  });
}
function getCurrentPath() {
  return currentRoutePath();
}
function resolvePage(path) {
  if (path === "/") return /*#__PURE__*/_jsx(Home, {});
  if (path === "/solutions") return /*#__PURE__*/_jsx(SolutionsPage, {});
  if (path.startsWith("/solutions/")) {
    return /*#__PURE__*/_jsx(SolutionDetail, {
      solution: solutions.find(item => item.slug === path.split("/").pop())
    });
  }
  if (path === "/industries") return /*#__PURE__*/_jsx(IndustriesPage, {});
  if (path.startsWith("/industries/")) {
    return /*#__PURE__*/_jsx(IndustryDetail, {
      industry: industries.find(item => item.slug === path.split("/").pop())
    });
  }
  if (path === "/technology" || path === "/technology-blog") return /*#__PURE__*/_jsx(TechnologyPage, {});
  if (path.startsWith("/technology/") || path.startsWith("/technology-blog/")) {
    return /*#__PURE__*/_jsx(TechnologyDetail, {
      technology: technologies.find(item => item.slug === path.split("/").pop())
    });
  }
  if (path === "/products") return /*#__PURE__*/_jsx(ProductsPage, {});
  if (path === "/case-studies") return /*#__PURE__*/_jsx(CaseStudiesPage, {});
  if (path.startsWith("/case-studies/")) {
    return /*#__PURE__*/_jsx(CaseStudyDetail, {
      study: caseStudies.find(item => item.slug === path.split("/").pop())
    });
  }
  if (path === "/resources") return /*#__PURE__*/_jsx(ResourcesPage, {});
  if (path === "/about") return /*#__PURE__*/_jsx(AboutPage, {});
  if (path === "/contact") return /*#__PURE__*/_jsx(ContactPage, {});
  return /*#__PURE__*/_jsx(NotFound, {});
}
function NotFound() {
  return /*#__PURE__*/_jsx("section", {
    className: "px-5 py-24 lg:px-8",
    children: /*#__PURE__*/_jsxs("div", {
      className: "mx-auto max-w-3xl border border-line bg-white p-8",
      children: [/*#__PURE__*/_jsx("h1", {
        className: "text-3xl font-bold text-navy",
        children: "Page not found"
      }), /*#__PURE__*/_jsx("p", {
        className: "mt-4 text-slate-600",
        children: "The requested Jingyuan page is not available."
      }), /*#__PURE__*/_jsx("a", {
        href: "/",
        className: "mt-6 inline-block bg-navy px-5 py-3 text-sm font-bold text-white",
        children: "Return home"
      })]
    })
  });
}
createRoot(document.getElementById("root")).render(/*#__PURE__*/_jsx(App, {}));