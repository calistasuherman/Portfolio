// @ts-nocheck
"use client";
import { useEffect } from "react";
import { CAL1STAR_LOGO, CAPCUT_WORLD_1, CAPCUT_WORLD_2, CAPCUT_WORLD_3, CE_LOGO } from "../home-assets";

/* About page behaviours, ported from HomeClient.tsx: the image asset
   hydration, the scroll reveals, the photo stack flip and parallax,
   and the custom cursor. Only the pieces the About page markup needs. */
export default function AboutClient() {
  useEffect(() => {
    initAbout();
  }, []);
  return null;
}

function initAbout() {

        "use strict";

        /* ---------- image assets: assigned from this bundle on mount ----------
           The markup ships a 1px placeholder in each <img data-asset> so the
           multi hundred KB of image data stays out of the HTML document
           (where the server render plus flight payload shipped it twice)
           and arrives once, in this cacheable JS file. */
        var ASSET_SRC = {
          "ce": CE_LOGO, "cal": CAL1STAR_LOGO,
          "capcut1": CAPCUT_WORLD_1, "capcut2": CAPCUT_WORLD_2, "capcut3": CAPCUT_WORLD_3
        };
        document.querySelectorAll("img[data-asset]").forEach(function (img) {
          var real = ASSET_SRC[img.getAttribute("data-asset")];
          if (real) { img.src = real; }
        });

        /* ---------- photo stack: exact port of the live site ----------
           Source of truth: the photo stack component in the live
           cal1star.com homepage bundle (function u in app/page chunk,
           read 2026-11-13). The live code keeps an order array, renders
           every photo once, and on click does order.push(order.shift()):
           the front photo takes the back slot and every other photo
           shifts one slot forward, each animating only its transform
           over 0.4s with cubic-bezier(0.16, 1, 0.3, 1). POS below is the
           live slot table, value for value. There is deliberately no
           flip lock, no timeout, no src swapping and no shadow or 3D
           animation: that machinery was the lag. */
        var POS = [
          { rotate: 0, tx: 0, ty: 0 },
          { rotate: -3, tx: -8, ty: 0 },
          { rotate: 5, tx: 10, ty: 0 },
          { rotate: -6, tx: -14, ty: 0 },
          { rotate: 3, tx: 6, ty: 0 },
          { rotate: -4, tx: -10, ty: 0 },
          { rotate: 7, tx: 12, ty: 0 }
        ];
        var stack = document.getElementById("photoStack");
        var stackCards = stack ? Array.prototype.slice.call(stack.querySelectorAll(".stack-card")) : [];
        var order = stackCards.map(function (_, i) { return i; });
        function renderStack() {
          order.forEach(function (photoIdx, slot) {
            var card = stackCards[photoIdx];
            var pos = POS[slot] || POS[POS.length - 1];
            card.style.transform = "translate(" + pos.tx + "px, " + pos.ty + "px) rotate(" + pos.rotate + "deg)";
            card.style.zIndex = String(order.length - slot);
            if (slot === 0) { card.removeAttribute("aria-hidden"); } else { card.setAttribute("aria-hidden", "true"); }
          });
        }
        if (stack) {
          renderStack();
          stack.addEventListener("click", function () {
            order.push(order.shift());
            renderStack();
          });
        }

        /* ---------- photo stack parallax: wrapper only, flip untouched ----------
           The drift is written straight to the transform of .stack-zone
           (the wrapper) and of the .stack-shadow layer, eased in its own
           rAF loop; it never writes to a .stack-card transform, so the
           flip above keeps the live site's exact 0.4s transform tween
           and gains no lag. The transforms are written directly, not
           through CSS variables: a transform that depends on a custom
           property cannot be composited, so every eased frame used to
           force a style recalculation and a full repaint of the whole
           stack (three large photo layers plus the blurred shadow),
           which was the About section lag. Direct transform writes on
           these will-change layers composite instead. The shadow used
           to be the zone's ::before for the same reason: a pseudo
           element's transform can only be driven through variables, so
           it is now a real .stack-shadow element with identical styles.
           The parallax also freezes for the length of a flip (430ms):
           while a card is mid flip the wrapper holds perfectly still,
           and the drift resumes once the flip has settled. Mouse only:
           it never runs for touch pointers or under reduced motion.
           The range is deliberately tiny, max about 6px, so the stack
           feels like it has depth without ever sliding around. */
        (function initStackParallax() {
          if (!window.matchMedia("(pointer: fine)").matches) { return; }
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }
          var zone = stack.closest(".stack-zone");
          var about = document.getElementById("about");
          if (!zone || !about) { return; }
          var shadow = zone.querySelector(".stack-shadow");
          var tx = 0, ty = 0, cx = 0, cy = 0, raf = null, freezeUntil = 0;
          function loop() {
            raf = null;
            if (performance.now() < freezeUntil) { raf = requestAnimationFrame(loop); return; }
            cx += (tx - cx) * 0.055;
            cy += (ty - cy) * 0.055;
            if (Math.abs(tx - cx) < 0.002 && Math.abs(ty - cy) < 0.002) { cx = tx; cy = ty; }
            zone.style.transform = "translate3d(" + (cx * 6).toFixed(2) + "px, " + (cy * 5).toFixed(2) + "px, 0)";
            if (shadow) { shadow.style.transform = "translate(calc(-50% + " + (cx * -9).toFixed(2) + "px), calc(-46% + " + (cy * -7).toFixed(2) + "px)) scale(0.92)"; }
            if (cx !== tx || cy !== ty) { raf = requestAnimationFrame(loop); }
          }
          function kick() { if (!raf) { raf = requestAnimationFrame(loop); } }
          /* The zone centre is measured once and cached in document
             coordinates (stable across scrolling), instead of calling
             getBoundingClientRect on every pointermove: a layout read
             at pointer rate forces reflows and makes the page feel
             choppy. The cache is dropped on resize and remeasured on
             the next move. */
          var centerX = 0, centerY = 0, centerKnown = false;
          function measureCenter() {
            var r = zone.getBoundingClientRect();
            centerX = r.left + r.width / 2 + window.scrollX;
            centerY = r.top + r.height / 2 + window.scrollY;
            centerKnown = true;
          }
          window.addEventListener("resize", function () { centerKnown = false; }, { passive: true });
          about.addEventListener("pointermove", function (e) {
            if (e.pointerType && e.pointerType !== "mouse") { return; }
            if (!centerKnown) { measureCenter(); }
            var nx = (e.clientX + window.scrollX - centerX) / 340;
            var ny = (e.clientY + window.scrollY - centerY) / 340;
            tx = Math.max(-1, Math.min(1, nx));
            ty = Math.max(-1, Math.min(1, ny));
            kick();
          }, { passive: true });
          about.addEventListener("pointerleave", function () { tx = 0; ty = 0; kick(); }, { passive: true });
          stack.addEventListener("click", function () { freezeUntil = performance.now() + 430; kick(); });
        })();

        /* ---------- scroll reveals: slide in on scroll, once each ----------
           Pairs with the reveal CSS and the small head script that adds
           html.reveal-on. If that class is missing (no
           IntersectionObserver, or reduced motion) this setup clears
           the fallback timer and leaves every element simply visible.
           Elements already inside the viewport when this runs are
           marked visible right away too, so the top of the page fades
           in on load with its stagger delays, the way the waitlist
           page does; everything below is observed and revealed the
           first time it enters, then unobserved so it never replays. Only transform
           and opacity are animated (by the CSS animation), so
           scrolling stays smooth. The work detail head and note sit
           inside the hidden detail view: they report a zero rect here,
           are observed, and reveal when a vinyl click shows them. */
        (function initScrollReveals() {
          if (window.__revealFallback) { clearTimeout(window.__revealFallback); window.__revealFallback = null; }
          if (!document.documentElement.classList.contains("reveal-on")) { return; }
          var els = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
          if (!els.length) { return; }
          if (!("IntersectionObserver" in window)) {
            els.forEach(function (el) { el.classList.add("is-visible", "is-instant"); });
            return;
          }
          var vh = window.innerHeight || document.documentElement.clientHeight || 0;
          /* Reveals wait out a section glide: a two second glide sweeps
             past most of the page, and without this every element it
             crosses would take its .is-visible class mid glide, forcing
             style recalculations on this large DOM inside glide frames
             and queueing a slide up animation that can only sit frozen
             (animations are paused while gliding) until the landing,
             when they would all fire at once. Instead, elements the
             glide crosses are collected and revealed in one batch the
             moment the glide ends or is cancelled (the glide removes
             .glide-active from the root element in both cases, which
             the MutationObserver below watches for). Ordinary scrolling
             never sets .glide-active, so reveals behave exactly as
             before outside a glide. */
          var canDeferReveals = "MutationObserver" in window;
          var glidePending = [];
          function flushGlidePending() {
            if (!glidePending.length) { return; }
            var batch = glidePending;
            glidePending = [];
            batch.forEach(function (el) { el.classList.add("is-visible"); });
          }
          if (canDeferReveals) {
            new MutationObserver(function () {
              if (!document.documentElement.classList.contains("glide-active")) { flushGlidePending(); }
            }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
          }
          var revealIO = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (en.isIntersecting) {
                revealIO.unobserve(en.target);
                if (canDeferReveals && document.documentElement.classList.contains("glide-active")) {
                  if (glidePending.indexOf(en.target) === -1) { glidePending.push(en.target); }
                } else {
                  en.target.classList.add("is-visible");
                }
              }
            });
          }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
          els.forEach(function (el) {
            var r = el.getBoundingClientRect();
            if (r.top < vh && r.bottom > 0) {
              el.classList.add("is-visible");
              return;
            }
            revealIO.observe(el);
          });
        })();

        /* ---------- custom cursor (restored) ---------- */
        (function initCursor() {
          var fine = window.matchMedia("(pointer: fine)").matches;
          var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          if (!fine || reduced) { return; }
          var dot = document.getElementById("cursorDot");
          var ring = document.getElementById("cursorRing");
          if (!dot || !ring) { return; }
          var c1sRoot = document.getElementById("c1sRoot"); if (c1sRoot) { c1sRoot.classList.add("has-custom-cursor"); }
          var mx = -100, my = -100, rx = -100, ry = -100, raf = null;
          /* The ring is 24px, or 18px while pressed (.is-down in the
             CSS). Its size is tracked here instead of being read from
             ring.offsetWidth inside the loop: a layout read on every
             animation frame can force a reflow and chop the page. */
          var ringSize = 24;
          function loop() {
            rx += (mx - rx) * 0.16;
            ry += (my - ry) * 0.16;
            dot.style.transform = "translate(" + (mx - 3) + "px," + (my - 3) + "px)";
            ring.style.transform = "translate(" + (rx - ringSize / 2) + "px," + (ry - ringSize / 2) + "px)";
            if (Math.abs(mx - rx) > 0.4 || Math.abs(my - ry) > 0.4) { raf = requestAnimationFrame(loop); } else { raf = null; }
          }
          function kick() { if (!raf) { raf = requestAnimationFrame(loop); } }
          document.addEventListener("pointermove", function (e) { mx = e.clientX; my = e.clientY; kick(); }, { passive: true });
          document.addEventListener("pointerdown", function () { ring.classList.add("is-down"); ringSize = 18; });
          document.addEventListener("pointerup", function () { ring.classList.remove("is-down"); ringSize = 24; });
          var hoverSel = "a, button, input, .tool, .vinyl, .stack, .song, .frame, [data-popup]";
          document.addEventListener("pointerover", function (e) { if (e.target.closest(hoverSel)) { ring.classList.add("is-hover"); } });
          document.addEventListener("pointerout", function (e) { if (e.target.closest(hoverSel)) { ring.classList.remove("is-hover"); } });
        })();
}
