import React, { useEffect } from "react";
import {
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { PageShell } from "./components/Layout";
import Home from "./components/Home";
import About from "./components/About";
import Trips from "./components/Trips";
import Contact from "./components/Contact";
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);
  return null;
}
function NotFound() {
  return (
    <section className="not-found">
      <h1>Lost your way?</h1>
      <p>
        Every great journey has a detour.
      </p>
      <a href="/">
        Back to home
      </a>
    </section>
  );
}
export default function App() {
  return (
    <>
      <ScrollToTop />
      <PageShell>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />
          <Route
            path="/about"
            element={<About />}
          />
          <Route
            path="/trips"
            element={<Trips />}
          />
          <Route
            path="/contact"
            element={<Contact />}
          />
          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>
      </PageShell>
    </>
  );
}