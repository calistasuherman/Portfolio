import "../home.css";
import AboutClient from "../components/AboutClient";
import { ABOUT_HTML } from "../about-markup";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Calista Suherman",
  description: "About Calista Suherman, the video editor behind Cal1star Editing",
};

/* Scroll reveals gate, same as the homepage: enable the hidden pre
   reveal state only when an IntersectionObserver can actually run and
   motion is allowed, with a fallback timer that unhides everything if
   the setup never runs. */
const GATE_SCRIPT =
  "(function () { try { if (!(\"IntersectionObserver\" in window)) { return; } " +
  "if (window.matchMedia(\"(prefers-reduced-motion: reduce)\").matches) { return; } " +
  "document.documentElement.classList.add(\"reveal-on\"); " +
  "window.__revealFallback = setTimeout(function () { document.documentElement.classList.remove(\"reveal-on\"); }, 3000); " +
  "} catch (e) {} })();";

/* Rolling text hover, same as the homepage: every .roll label is split
   into letters that roll up on hover with a small per letter stagger. */
const ROLL_SCRIPT =
  "(function () { try { " +
  "document.querySelectorAll(\".roll\").forEach(function (el) { " +
  "if (el.querySelector(\".ltr\")) { return; } " +
  "var text = el.textContent; if (!text) { return; } " +
  "el.setAttribute(\"aria-label\", text); el.textContent = \"\"; " +
  "text.split(\"\").forEach(function (ch, i) { " +
  "if (ch === \" \") { el.appendChild(document.createTextNode(\"\\u00A0\")); return; } " +
  "var w = document.createElement(\"span\"); w.className = \"ltr\"; " +
  "var inner = document.createElement(\"span\"); inner.className = \"ltr-in\"; " +
  "inner.style.transitionDelay = (i * 24) + \"ms\"; " +
  "var a = document.createElement(\"i\"); a.textContent = ch; " +
  "var b = document.createElement(\"i\"); b.textContent = ch; " +
  "inner.appendChild(a); inner.appendChild(b); w.appendChild(inner); el.appendChild(w); " +
  "}); }); " +
  "} catch (e) {} })();";

export default function AboutPage() {
  return (
    <div className="c1s about-page" id="c1sRoot">
      <script dangerouslySetInnerHTML={{ __html: GATE_SCRIPT }} />
      <div dangerouslySetInnerHTML={{ __html: ABOUT_HTML }} />
      <script dangerouslySetInnerHTML={{ __html: ROLL_SCRIPT }} />
      <AboutClient />
    </div>
  );
}
