import "./home.css";
import HomeClient from "./components/HomeClient";
import { HOME_HTML } from "./home-markup";

/* The follower count the whole page renders from, in milestone form
   (101,357 shows as 100k+ and steps up at the next ten thousand). Checked
   live through Instagram on 2026-11-20. */
const DATA_SCRIPT = "window.CAL1STAR_DATA = { instagramFollowers: 137139 };";

/* Scroll reveals: enable the hidden pre reveal state only when an
   IntersectionObserver can actually run and motion is allowed, with a
   fallback timer that unhides everything if the setup never runs. */
const GATE_SCRIPT =
  "(function () { try { if (!(\"IntersectionObserver\" in window)) { return; } " +
  "if (window.matchMedia(\"(prefers-reduced-motion: reduce)\").matches) { return; } " +
  "document.documentElement.classList.add(\"reveal-on\"); " +
  "window.__revealFallback = setTimeout(function () { document.documentElement.classList.remove(\"reveal-on\"); }, 3000); " +
  "} catch (e) {} })();";

/* Rolling text hover (ported from the approved preview, which mirrors
   itseileenyang.com): every .roll label is split into letters, each in a
   clipped window with two stacked copies; on hover the column rolls up
   with a small per letter stagger. Runs as a parser script right after
   the markup so the split is in place before HomeClient captures the
   waitlist button's innerHTML (it restores that HTML after a submit).
   The same script drives the background glow's slow scroll travel. */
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
  "var glow = document.querySelector(\".bg-glow-travel\"); " +
  "if (glow && !window.matchMedia(\"(prefers-reduced-motion: reduce)\").matches) { " +
  "var tick = false; " +
  "window.addEventListener(\"scroll\", function () { " +
  "if (tick) { return; } tick = true; " +
  "requestAnimationFrame(function () { glow.style.transform = \"translate3d(0,\" + (window.scrollY * 0.25) + \"px,0)\"; tick = false; }); " +
  "}, { passive: true }); } " +
  "} catch (e) {} })();";

export default function HomePage() {
  return (
    <div className="c1s" id="c1sRoot">
      <script dangerouslySetInnerHTML={{ __html: DATA_SCRIPT }} />
      <script dangerouslySetInnerHTML={{ __html: GATE_SCRIPT }} />
      <div dangerouslySetInnerHTML={{ __html: HOME_HTML }} />
      <script dangerouslySetInnerHTML={{ __html: ROLL_SCRIPT }} />
      <HomeClient />
    </div>
  );
}
