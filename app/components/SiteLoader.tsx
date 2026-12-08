"use client";

import { useEffect, useState } from "react";
import { CAL1STAR_LOGO } from "../home-assets";

/* Site wide loading screen: the Cal1star Editing logo centred on white
   with "loading..." typed out over and over until the fake load timer
   runs out, then the whole screen fades away. It lives in the root
   layout, so it shows on the first load of any page and never again
   during in site navigation. While it is up, the scroll reveal
   animations are held at their first frame (html.loader-active), so
   the page fades in as the loader fades out instead of playing
   unseen behind it. The class starts on the html element in the
   root layout markup itself, so the hold applies from the very
   first frame, before any page script can start a reveal early. A CSS fallback fades the screen away at 4s even
   if the script never runs. */

const WORD = "loading...";
const TYPE_MS = 110;
const HOLD_MS = 380;
const LOAD_MS = 2300;
const FADE_MS = 650;

export default function SiteLoader() {
  const [text, setText] = useState("");
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("loader-active");
    document.body.style.overflow = "hidden";

    let i = 0;
    let timer: number | undefined;
    const type = () => {
      i += 1;
      setText(WORD.slice(0, i));
      if (i < WORD.length) {
        timer = window.setTimeout(type, reduced ? 30 : TYPE_MS);
      } else {
        timer = window.setTimeout(() => {
          i = 0;
          setText("");
          type();
        }, reduced ? 120 : HOLD_MS);
      }
    };
    type();

    const loadMs = reduced ? 500 : LOAD_MS;
    const leaveTimer = window.setTimeout(() => setLeaving(true), loadMs);
    const goneTimer = window.setTimeout(() => setGone(true), loadMs + FADE_MS);
    /* Safety net: whatever happens above, the hold on the page
       reveals must never outlive the loader by more than a moment. */
    const safetyTimer = window.setTimeout(() => {
      document.documentElement.classList.remove("loader-active");
      document.body.style.overflow = "";
    }, loadMs + FADE_MS + 2000);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(goneTimer);
      window.clearTimeout(safetyTimer);
      document.documentElement.classList.remove("loader-active");
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (leaving) {
      document.documentElement.classList.remove("loader-active");
    }
    if (gone) {
      document.body.style.overflow = "";
    }
  }, [leaving, gone]);

  if (gone) return null;

  return (
    <div className={"site-loader" + (leaving ? " site-loader--leaving" : "")} aria-hidden="true">
      <style>{`
        .site-loader { position: fixed; inset: 0; z-index: 2000; background: #ffffff; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 26px; opacity: 1; transition: opacity 0.65s ease; animation: siteLoaderFallback 0.6s ease 4s forwards; }
        .site-loader--leaving { opacity: 0; pointer-events: none; }
        .site-loader-logo { width: clamp(220px, 60vw, 340px); height: auto; display: block; }
        .site-loader-text { margin: 0; font-family: "Inter Tight", system-ui, sans-serif; font-size: 15px; letter-spacing: 0.04em; color: #6f6f6f; min-height: 22px; }
        .site-loader-caret { display: inline-block; width: 8px; height: 14px; margin-left: 3px; background: #6f6f6f; vertical-align: -2px; animation: siteLoaderBlink 0.8s steps(1) infinite; }
        @keyframes siteLoaderBlink { 0%, 55% { opacity: 1; } 56%, 100% { opacity: 0; } }
        @keyframes siteLoaderFallback { to { opacity: 0; visibility: hidden; } }
        html.loader-active [data-reveal] { animation-play-state: paused !important; transition: none !important; }
      `}</style>
      <img className="site-loader-logo" src={CAL1STAR_LOGO} alt="" />
      <p className="site-loader-text">
        {text}
        <span className="site-loader-caret" />
      </p>
    </div>
  );
}
