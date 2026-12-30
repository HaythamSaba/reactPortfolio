import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Lenis as ReactLenis } from "@studio-freight/react-lenis";
import { Analytics } from "@vercel/analytics/react";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/layout/ScrollToTop";

// Lazy-loaded: a case study page is long and media-heavy, and most visitors
// never leave the home page, so it shouldn't grow the main bundle.
const CaseStudy = lazy(() => import("./pages/CaseStudy"));

function App() {
  return (
    <ReactLenis root>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route index element={<Home />} />
          <Route
            path="/projects/:slug"
            element={
              <Suspense fallback={<div className="min-h-screen bg-darkBackground" />}>
                <CaseStudy />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <Analytics />
    </ReactLenis>
  );
}

export default App;
