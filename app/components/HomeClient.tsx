// @ts-nocheck
"use client";
import { useEffect } from "react";
import { BRAND_CAPCUT, BRAND_ELEVENLABS, BRAND_HIGGSFIELD, CAL1STAR_LOGO, CAPCUT_WORLD_1, CAPCUT_WORLD_2, CAPCUT_WORLD_3, CE_LOGO, COVER_COLLAGE, COVER_GRID, COVER_LOGO_SHINE, COVER_MASTER_BUNDLE, COVER_TEXT_SCRAMBLE, COVER_TILE_MASK, EDITING_101_CLEAN } from "../home-assets";
import { getAudio, playSong, currentTrack } from "./GlobalUI";

/* Homepage behaviours, ported from the approved preview's page script:
   follower milestone, the Michael Jackson mini player (real audio through
   the shared GlobalUI singleton), the photo
   stack flip and parallax, the work galleries and lightbox, the waitlist
   form (posting to /api/waitlist like the live course page), native
   scrolling with native smooth link scrolls, the scroll reveals, the custom
   cursor and the hero video wall. It runs once on mount and every handler
   that outlives the page checks for the homepage root first, so nothing
   here can leak into the other pages. */
export default function HomeClient() {
  useEffect(() => {
    initHome();
  }, []);
  return null;
}

function initHome() {

        "use strict";

        /* ---------- image assets: assigned from this bundle on mount ----------
           The markup ships a 1px placeholder in each <img data-asset> so the
           multi hundred KB of image data stays out of the HTML document
           (where the server render plus flight payload shipped it twice)
           and arrives once, in this cacheable JS file. */
        var ASSET_SRC = {
          "ce": CE_LOGO, "cal": CAL1STAR_LOGO,
          "capcut1": CAPCUT_WORLD_1, "capcut2": CAPCUT_WORLD_2, "capcut3": CAPCUT_WORLD_3,
          "brand-higgsfield": BRAND_HIGGSFIELD, "brand-capcut": BRAND_CAPCUT, "brand-elevenlabs": BRAND_ELEVENLABS,
          "editing101": EDITING_101_CLEAN,
          "cover-tile": COVER_TILE_MASK, "cover-collage": COVER_COLLAGE, "cover-shine": COVER_LOGO_SHINE,
          "cover-scramble": COVER_TEXT_SCRAMBLE, "cover-grid": COVER_GRID, "cover-bundle": COVER_MASTER_BUNDLE
        };
        document.querySelectorAll("img[data-asset]").forEach(function (img) {
          var real = ASSET_SRC[img.getAttribute("data-asset")];
          if (real) { img.src = real; }
        });

        /* ---------- follower count: milestone label from the one SITE DATA value ---------- */
        var followerData = window.CAL1STAR_DATA || { instagramFollowers: 0 };
        var followerCount = Number(followerData.instagramFollowers || 0);
        var followerMilestone = Math.floor(followerCount / 10000) * 10;
        var followerText = followerMilestone >= 10 ? followerMilestone + "k+" : followerCount.toLocaleString("en-US");
        document.querySelectorAll(".js-followers-milestone").forEach(function (el) { el.textContent = followerText; });

        /* ---------- music player: real audio via the shared GlobalUI singleton ----------
           The mini player drives the same module level audio element the
           course page vinyl uses (getAudio / playSong / currentTrack from
           ./GlobalUI), so pressing play streams the hosted MP4 for the
           current song, the progress bar follows the real playback
           position, and prev, next and the song list switch tracks
           through playSong. Nothing autoplays: audio only ever starts
           from a click below. The GlobalUI component itself steps aside
           on the homepage, so this is the only driver of the singleton
           here. The len values stay as the pre metadata fallback for the
           total time label; once the file metadata loads, the real
           duration takes over. */
        var songs = [
          { title: "The Lady in My Life", artist: "Michael Jackson", len: 298 },
          { title: "(I Like) The Way You Love Me", artist: "Michael Jackson", len: 257 },
          { title: "All I Do Is Think Of You", artist: "Michael Jackson", len: 287 },
          { title: "The Girl Is Mine ft. Paul McCartney", artist: "Michael Jackson", len: 222 },
          { title: "You Rock My World", artist: "Michael Jackson", len: 338 },
          { title: "Loving You", artist: "Michael Jackson", len: 189 }
        ];
        var audio = getAudio();
        var idx = currentTrack();
        var disc = document.getElementById("disc");
        var titleEl = document.getElementById("trackTitle");
        var artistEl = document.getElementById("trackArtist");
        var timeNow = document.getElementById("timeNow");
        var timeTotalEl = document.getElementById("timeTotal");
        var fill = document.getElementById("progressFill");
        var playBtn = document.getElementById("playBtn");
        var playIcon = document.getElementById("playIcon");
        var songBtns = Array.prototype.slice.call(document.querySelectorAll(".song"));
        var ICON_PLAY = "M8 5v14l11-7z";
        var ICON_PAUSE = "M6 5h4v14H6zM14 5h4v14h-4z";

        function fmt(s) {
          var m = Math.floor(s / 60), r = Math.floor(s % 60);
          return m + ":" + (r < 10 ? "0" : "") + r;
        }
        function totalLen() {
          if (audio && isFinite(audio.duration) && audio.duration > 0) { return audio.duration; }
          return songs[idx].len;
        }
        function render() {
          if (!document.getElementById("c1sRoot")) { detachAudio(); return; }
          var playing = audio ? !audio.paused : false;
          var elapsed = audio ? audio.currentTime : 0;
          var total = totalLen();
          titleEl.textContent = songs[idx].title;
          artistEl.textContent = songs[idx].artist;
          timeNow.textContent = fmt(elapsed);
          if (timeTotalEl) { timeTotalEl.textContent = fmt(total); }
          fill.style.width = Math.min(100, (elapsed / total) * 100) + "%";
          disc.classList.toggle("spinning", playing);
          playIcon.innerHTML = "";
          var p = document.createElementNS("http://www.w3.org/2000/svg", "path");
          p.setAttribute("d", playing ? ICON_PAUSE : ICON_PLAY);
          playIcon.appendChild(p);
          playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
          songBtns.forEach(function (b, i) { b.classList.toggle("active", i === idx); });
        }
        function onAudioEvent() {
          if (!document.getElementById("c1sRoot")) { detachAudio(); return; }
          idx = currentTrack();
          render();
        }
        function onEnded() {
          if (!document.getElementById("c1sRoot")) { detachAudio(); return; }
          playSong(idx + 1);
        }
        function detachAudio() {
          if (!audio) { return; }
          audio.removeEventListener("timeupdate", onAudioEvent);
          audio.removeEventListener("play", onAudioEvent);
          audio.removeEventListener("pause", onAudioEvent);
          audio.removeEventListener("loadedmetadata", onAudioEvent);
          audio.removeEventListener("durationchange", onAudioEvent);
          audio.removeEventListener("ended", onEnded);
          window.removeEventListener("cal1star:track", onAudioEvent);
          if (audio.__c1sDetach === detachAudio) { audio.__c1sDetach = null; }
        }
        if (audio) {
          /* a previous homepage mount may have left listeners on the
             singleton; drop them so this mount is the only driver */
          if (audio.__c1sDetach) { audio.__c1sDetach(); }
          audio.__c1sDetach = detachAudio;
          audio.addEventListener("timeupdate", onAudioEvent);
          audio.addEventListener("play", onAudioEvent);
          audio.addEventListener("pause", onAudioEvent);
          audio.addEventListener("loadedmetadata", onAudioEvent);
          audio.addEventListener("durationchange", onAudioEvent);
          audio.addEventListener("ended", onEnded);
          window.addEventListener("cal1star:track", onAudioEvent);
        }
        playBtn.addEventListener("click", function () {
          if (!audio) { return; }
          if (audio.paused) {
            if (currentTrack() !== idx) { playSong(idx); }
            else { audio.play().catch(function () {}); }
          } else {
            audio.pause();
          }
          render();
        });
        document.getElementById("prevBtn").addEventListener("click", function () { playSong(idx - 1); });
        document.getElementById("nextBtn").addEventListener("click", function () { playSong(idx + 1); });
        songBtns.forEach(function (b) {
          b.addEventListener("click", function () { playSong(parseInt(b.getAttribute("data-index"), 10)); });
        });
        var miniPlayer = document.getElementById("miniPlayer");
        var pickerToggle = document.getElementById("pickerToggle");
        if (pickerToggle && miniPlayer) {
          pickerToggle.addEventListener("click", function () {
            var expanded = miniPlayer.classList.toggle("expanded");
            pickerToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
            var label = pickerToggle.querySelector("span");
            if (label) { label.textContent = expanded ? "Close" : "Songs"; }
          });
        }
        render();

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
        var stackCards = Array.prototype.slice.call(stack.querySelectorAll(".stack-card"));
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
        renderStack();
        stack.addEventListener("click", function () {
          order.push(order.shift());
          renderStack();
        });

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

        /* ---------- cat pal: Muse the cat, roaming the whole screen ----------
           A small round beige cat (inline SVG in the markup, styles
           and pose keyframes in home.css) who wanders the viewport.
           He travels in straight lines between resting spots picked
           around the edges of the screen: strolls along the floor,
           pads up either side, and settles in corners, running his
           sit, sleep (the CSS floats his Zs) and paw lick cycle
           wherever he stops before wandering on. Because the spots
           hug the perimeter he crosses the middle only in passing
           and never parks on top of the words. He faces the way he
           is heading whenever he moves sideways. This loop only
           writes his wrapper transform and pose classes; every pose
           itself is a CSS animation, so the cost is one tiny
           composited layer. He is decorative: pointer events are
           off in CSS, and under reduced motion he never sets out
           (CSS also keeps him hidden). */
        (function initCatPal() {
          var cat = document.getElementById("catPal");
          if (!cat) { return; }
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }
          var SPEED = 55;
          var x = -140;
          var y = 0;
          var tx = 0;
          var ty = 0;
          var state = "walk";
          var stateUntil = 0;
          var last = performance.now();
          var settleCycle = ["sit", "sleep", "lick"];
          var settleIdx = 0;
          function floorY() { return Math.max(0, window.innerHeight - cat.offsetHeight - 4); }
          function maxX() { return Math.max(0, window.innerWidth - cat.offsetWidth); }
          function pickTarget() {
            var roll = Math.random();
            var fy = floorY();
            if (roll < 0.5) {
              tx = Math.random() * maxX();
              ty = fy;
            } else if (roll < 0.75) {
              tx = Math.random() < 0.5 ? 2 : Math.max(2, maxX() - 2);
              ty = Math.random() * fy * 0.62;
            } else {
              tx = Math.random() * maxX();
              ty = Math.random() < 0.5 ? 6 : Math.random() * fy * 0.25;
            }
          }
          function setState(next, now) {
            state = next;
            cat.classList.remove("is-walking", "is-sitting", "is-sleeping", "is-licking");
            if (next === "walk") {
              cat.classList.add("is-walking");
              pickTarget();
              stateUntil = now + 45000;
            } else {
              cat.classList.add(next === "sit" ? "is-sitting" : next === "sleep" ? "is-sleeping" : "is-licking");
              stateUntil = now + (next === "sleep" ? 7500 : 4800) + Math.random() * 2500;
            }
          }
          function face(dx) {
            if (dx < -0.5) { cat.classList.add("facing-left"); }
            else if (dx > 0.5) { cat.classList.remove("facing-left"); }
          }
          function frame(now) {
            var dt = Math.min(0.05, (now - last) / 1000);
            last = now;
            if (state === "walk") {
              var dx = tx - x;
              var dy = ty - y;
              var dist = Math.sqrt(dx * dx + dy * dy);
              var step = SPEED * dt;
              if (dist <= Math.max(2, step) || now >= stateUntil) {
                x = tx; y = ty;
                setState(settleCycle[settleIdx % settleCycle.length], now); settleIdx++;
              } else {
                x += dx / dist * step;
                y += dy / dist * step;
                face(dx);
              }
            } else if (now >= stateUntil) {
              setState("walk", now);
            }
            cat.style.transform = "translate3d(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px, 0)";
            requestAnimationFrame(frame);
          }
          y = floorY();
          ty = y;
          setState("walk", last);
          requestAnimationFrame(frame);
        })();

        /* ---------- work: every video from the live site, restored ----------
           Source of truth: app/work/page.tsx in calistasuherman/Portfolio
           (the code behind cal1star.com/work), checked 2026-11-13.
           Video Editing lists 21 videos in this exact order (the 20
           edits, then the Invideo tutorial last), Videography lists 14
           cinema clips, and Partnerships lists 4 brand videos. Files
           stream from the live site's own media
           address (cal1star.com/media, its /media proxy) and load lazily:
           nothing downloads until a frame nears the screen or is hovered,
           and full playback only starts on a click in the lightbox. */
        var MEDIA = "/media";
        function pad2(n) { return (n < 10 ? "0" : "") + n; }
        function fileLabel(f) { return f.replace(/\.[^.]+$/, ""); }
        var VE_FILES = ["ve15.mp4", "ve14.mp4", "ve13.mp4", "ve12.mp4", "ve11.mp4", "ve10.mp4", "ve9.mp4", "ve6.mov", "ve7.mov", "ve8.mp4", "ve1.mp4", "ve2.mp4", "ve3.mp4", "ve4.mp4", "ve5.mp4", "VideoStar5.mp4", "VideoStar4.mp4", "VideoStar3.mp4", "VideoStar2.mp4", "VideoStar1.mp4"];
        var CINEMA_FILES = ["cinema1.mp4", "cinema2.mp4", "cinema3.mp4", "cinema4.mp4", "cinema5.mp4", "cinema6.mp4", "cinema7.mp4", "cinema8.mp4", "cinema9.mp4", "cinema10.mp4", "cinema11.mp4", "cinema12.MP4", "cinema13.MOV", "cinema14.mp4"];
        var workData = {
          "video-editing": {
            idx: "01", title: "Video Editing",
            desc: "Short form edits, motion graphics, VFX, and dynamic transitions built to stop the scroll.",
            layout: "portrait",
            videos: VE_FILES.map(function (f) { return { src: MEDIA + "/ve/" + f, label: fileLabel(f) }; }).concat([{ src: MEDIA + "/yt/invideotutorial.mp4", label: "Invideo" }])
          },
          "videography": {
            idx: "02", title: "Videography",
            desc: "Cinematic short form and long form content filmed, directed, and edited from concept to final cut.",
            layout: "landscape",
            videos: CINEMA_FILES.map(function (f, i) { return { src: MEDIA + "/cinema/" + f, label: "Cinema " + (i + 1) }; })
          },
          "partnerships": {
            idx: "03", title: "Partnerships",
            desc: "Brand integrations and sponsored content that feel native.",
            layout: "wide",
            videos: [
              { src: MEDIA + "/yt/invideotutorial.mp4", label: "Invideo", category: "AI" },
              { src: MEDIA + "/yt/epidemicsound.mp4", label: "Epidemic Sound", category: "SFX" },
              { src: MEDIA + "/yt/captions2collab.mp4", label: "Captions 2.0", category: "AI" },
              { src: MEDIA + "/yt/invideocollab.mp4", label: "Invideo", category: "AI" }
            ]
          }
        };

        var dialog = document.getElementById("lightbox");
        var lbVideo = document.getElementById("lbVideo");
        var lbTag = document.getElementById("lbTag");
        function openLightbox(src, tag) {
          lbVideo.src = src;
          lbTag.textContent = tag;
          if (typeof dialog.showModal === "function") {
            dialog.showModal();
            var pr = lbVideo.play(); if (pr) { pr.catch(function () {}); }
          }
        }

        /* Frames show at once: when a category opens, every video in it
           is attached with preload "metadata" (see primeVideo in
           renderGallery) so its first frame renders immediately, with
           no hover needed, touch devices included. The
           IntersectionObserver stays as a safety net for any video that
           was not primed, and hovering still plays a preview. */
        var workIO = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { ensureVideo(en.target); workIO.unobserve(en.target); }
          });
        }, { rootMargin: "600px 0px" }) : null;
        function ensureVideo(v) {
          if (v && !v.getAttribute("src") && v.getAttribute("data-src")) {
            v.src = v.getAttribute("data-src");
          }
        }
        function primeVideo(v) {
          if (!v) { return; }
          v.preload = "metadata";
          ensureVideo(v);
        }
        function bindFrame(frame, v, watchBtn) {
          if (workIO && v) { workIO.observe(v); }
          frame.addEventListener("pointerenter", function () {
            ensureVideo(v);
            if (v) { var pr = v.play(); if (pr) { pr.catch(function () {}); } }
          });
          frame.addEventListener("pointerleave", function () { if (v) { v.pause(); } });
          watchBtn.addEventListener("click", function () {
            openLightbox(watchBtn.getAttribute("data-src"), watchBtn.getAttribute("data-tag"));
          });
        }
        /* Only Partnerships cards carry a title under the video (the brand
           names); Video Editing and Videography show the bare frame with
           its number tag, per Calista's request. */
        function createWorkCard(item, i, categoryTitle, titled) {
          var display = titled ? (item.category ? item.label : (item.label + " \u00B7 " + pad2(i + 1))) : pad2(i + 1);
          var card = document.createElement("div");
          card.className = "work-card work-card--in";
          card.style.animationDelay = Math.min(i * 60, 360) + "ms";
          var frame = document.createElement("div");
          frame.className = "frame";
          var v = document.createElement("video");
          v.muted = true; v.loop = true; v.playsInline = true;
          v.preload = "none";
          v.setAttribute("data-src", item.src);
          v.setAttribute("aria-label", categoryTitle + ": " + display);
          var play = document.createElement("span");
          play.className = "play"; play.setAttribute("aria-hidden", "true");
          play.innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
          /* Partnerships frames carry no tag at all: the dot and its
             word repeated the category (AI on three of the four brand
             videos, SFX on the other) that the label under each frame
             already shows, so Calista asked for the whole tag to go.
             Every other category keeps its number tag, and the
             Partnerships brand name labels under the frames stay
             exactly as they were. */
          var tag = null;
          if (categoryTitle !== "Partnerships") {
            tag = document.createElement("span");
            tag.className = "tag";
            tag.textContent = item.category || pad2(i + 1);
          }
          var watchBtn = document.createElement("button");
          watchBtn.className = "watch"; watchBtn.type = "button";
          watchBtn.setAttribute("data-src", item.src);
          watchBtn.setAttribute("data-tag", categoryTitle + " \u00B7 " + display);
          watchBtn.setAttribute("aria-label", "Watch " + display + " (" + categoryTitle + ")");
          frame.appendChild(v); frame.appendChild(play); if (tag) { frame.appendChild(tag); } frame.appendChild(watchBtn);
          card.appendChild(frame);
          if (titled) {
            var label = document.createElement("p");
            label.className = "work-card-label";
            label.textContent = item.label;
            if (item.category) {
              var cat = document.createElement("span");
              cat.textContent = item.category;
              label.appendChild(cat);
            }
            card.appendChild(label);
          }
          bindFrame(frame, v, watchBtn);
          return card;
        }
        function renderGallery(container, videos, layout, categoryTitle, titled) {
          container.innerHTML = "";
          container.className = "work-grid work-grid--" + layout;
          videos.forEach(function (item, i) { container.appendChild(createWorkCard(item, i, categoryTitle, titled)); });
          container.querySelectorAll("video").forEach(primeVideo);
        }

        var vinylView = document.getElementById("vinylView");
        var workDetail = document.getElementById("workDetail");
        var workGallery = document.getElementById("workGallery");
        document.querySelectorAll(".vinyl").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var d = workData[btn.getAttribute("data-cat")];
            if (!d) { return; }
            document.getElementById("detailIdx").textContent = d.idx + " \u00B7 My work";
            document.getElementById("detailTitle").textContent = d.title;
            document.getElementById("detailDesc").textContent = d.desc;
            var countEl = document.getElementById("detailCount");
            countEl.textContent = d.videos.length + (d.videos.length === 1 ? " video" : " videos");
            renderGallery(workGallery, d.videos, d.layout, d.title, btn.getAttribute("data-cat") === "partnerships");
            vinylView.hidden = true;
            workDetail.hidden = false;
            document.getElementById("work").scrollIntoView({ behavior: "smooth", block: "start" });
          });
        });
        document.getElementById("workBack").addEventListener("click", function () {
          workDetail.querySelectorAll("video").forEach(function (v) { v.pause(); });
          workDetail.hidden = true;
          vinylView.hidden = false;
          document.getElementById("work").scrollIntoView({ behavior: "smooth", block: "start" });
        });
        function closeLightbox() {
          lbVideo.pause();
          lbVideo.removeAttribute("src");
          lbVideo.load();
          dialog.close();
        }
        document.getElementById("lbClose").addEventListener("click", closeLightbox);
        dialog.addEventListener("click", function (e) { if (e.target === dialog) { closeLightbox(); } });
        dialog.addEventListener("cancel", function () { lbVideo.pause(); lbVideo.removeAttribute("src"); lbVideo.load(); });

        /* ---------- waitlist form: same behaviour as the live course page ----------
           Posts JSON to /api/waitlist, the site's own Pages Function, which
           saves the signup on the site and syncs it to Kit with the Course
           Waitlist tag (functions/api/waitlist.js, unchanged). Messages match
           the live course page word for word. */
        var form = document.getElementById("waitlistForm");
        var email = document.getElementById("waitlistEmail");
        var note = document.getElementById("formNote");
        var joinBtn = form ? form.querySelector('button[type="submit"]') : null;
        var joinBtnText = joinBtn ? joinBtn.innerHTML : "";
        form.addEventListener("submit", function (e) {
          e.preventDefault();
          var value = email.value.trim();
          var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
          if (!ok) {
            note.textContent = "That email looks incomplete. Check it and try again.";
            email.focus();
            return;
          }
          if (joinBtn) { joinBtn.disabled = true; joinBtn.innerHTML = "Joining&hellip;"; }
          fetch("/api/waitlist", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: value })
          }).then(function (res) {
            return res.json().catch(function () { return {}; }).then(function (data) {
              if (res.ok && data.ok) {
                note.textContent = data.confirm
                  ? "You\u2019re in! Check your inbox to confirm your spot."
                  : "You\u2019re in! I\u2019ll email you as soon as Editing 101 opens.";
                form.reset();
              } else {
                note.textContent = data.error || "Signup didn\u2019t go through. Please try again.";
              }
            });
          }).catch(function () {
            note.textContent = "Signup didn\u2019t go through. Please try again.";
          }).finally(function () {
            if (joinBtn) { joinBtn.disabled = false; joinBtn.innerHTML = joinBtnText; }
          });
        });

        /* ---------- in page links: one calm, sleek glide ----------
           Plain wheel, trackpad and touch scrolling is left entirely to
           the browser; only section link clicks animate. They used to
           use the browser's own smooth scrolling, which drifts slowly
           over this page's long distances, so clicks now run a tuned
           glide instead: the whole trip takes about 1.7s to 2.3s
           depending on distance (roughly two seconds for a typical
           trip), on an easeInOutQuart curve that starts gently and
           settles softly. The glide is written
           to stay smooth on this heavy page: the target position is
           measured once up front (the sections carry a scroll margin
           top of 84px for the sticky nav, so the glide aims 84px above
           the section top), the frame loop only writes window.scrollTo
           and never reads layout, and globals.css sets scroll-behavior
           smooth on the root element, which would make the browser
           re smooth every programmatic scroll and fight the glide, so
           it is switched off for the duration of the animation and
           restored after. A wheel, touch, pointer or key press cancels
           the glide at once and hands scrolling back to the visitor,
           and reduced motion gets an instant jump. */
        (function initSmoothScroll() {
          var reducedScroll = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          var rootEl = document.documentElement;
          var glideId = 0;
          var glideQuiet = false;

          /* While a glide runs, quiet the page: .glide-active pauses
             every CSS animation (see home.css) and the hero wall videos
             pause, so two seconds of scrolling is not competing with
             76 decoding clips, the marquee, the vinyls and the toolkit
             sheen for frames. pauseWall, playWall and wallOnScreen are
             the hero wall's own controls further down this script; the
             wall's observer checks .glide-active too, so it cannot
             restart the wall mid glide. Everything resumes the moment
             the glide ends or is cancelled. */
          function quietPage() {
            if (glideQuiet) { return; }
            glideQuiet = true;
            rootEl.classList.add("glide-active");
            if (typeof pauseWall === "function") { pauseWall(); }
          }
          function unquietPage() {
            if (!glideQuiet) { return; }
            glideQuiet = false;
            rootEl.classList.remove("glide-active");
            if (typeof playWall === "function" && typeof wallOnScreen !== "undefined" && wallOnScreen && !document.hidden) { playWall(); }
          }

          function stopGlide() {
            if (!glideId) { return; }
            cancelAnimationFrame(glideId);
            glideId = 0;
            rootEl.style.scrollBehavior = "";
            unquietPage();
          }
          ["wheel", "touchstart", "pointerdown", "keydown"].forEach(function (type) {
            window.addEventListener(type, stopGlide, { passive: true });
          });

          function glideTo(target) {
            var startY = window.scrollY || window.pageYOffset || 0;
            var endY = startY + target.getBoundingClientRect().top - 84;
            var maxY = Math.max(0, rootEl.scrollHeight - window.innerHeight);
            if (endY > maxY) { endY = maxY; }
            if (endY < 0) { endY = 0; }
            var distance = endY - startY;
            stopGlide();
            if (reducedScroll || Math.abs(distance) < 2) {
              rootEl.style.scrollBehavior = "auto";
              window.scrollTo(0, endY);
              rootEl.style.scrollBehavior = "";
              return;
            }
            var duration = Math.min(2300, Math.max(1700, 1400 + Math.abs(distance) * 0.3));
            var startTime = null;
            rootEl.style.scrollBehavior = "auto";
            quietPage();
            function step(now) {
              if (startTime === null) { startTime = now; }
              var t = (now - startTime) / duration;
              if (t >= 1) {
                window.scrollTo(0, endY);
                glideId = 0;
                rootEl.style.scrollBehavior = "";
                unquietPage();
                return;
              }
              var eased = t < 0.5 ? 8 * Math.pow(t, 4) : 1 - Math.pow(-2 * t + 2, 4) / 2;
              window.scrollTo(0, startY + distance * eased);
              glideId = requestAnimationFrame(step);
            }
            glideId = requestAnimationFrame(step);
          }

          document.querySelectorAll('a[href^="#"]').forEach(function (link) {
            link.addEventListener("click", function (e) {
              var hash = link.getAttribute("href");
              if (!hash || hash.length < 2) { return; }
              var target = document.querySelector(hash);
              if (!target) { return; }
              e.preventDefault();
              glideTo(target);
              if (window.history && window.history.pushState) { window.history.pushState(null, "", hash); }
              target.setAttribute("tabindex", "-1");
            });
          });
        })();

        /* ---------- scroll reveals: slide in on scroll, once each ----------
           Pairs with the reveal CSS and the small head script that adds
           html.reveal-on. If that class is missing (no
           IntersectionObserver, or reduced motion) this setup clears
           the fallback timer and leaves every element simply visible.
           Elements already inside the viewport when this runs get
           .is-instant and just show, with no slide and no flash;
           everything below is observed and revealed the first time it
           enters, then unobserved so it never replays. Only transform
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
              el.classList.add("is-visible", "is-instant");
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

        /* ---------- off screen animations: pause what cannot be seen ----------
           The hero rows, the Trusted by marquee and the vinyl float and
           spin run on infinite CSS loops. Hero video playback is
           visibility gated too (see the hero wall section below), but
           the CSS animations were not: they kept compositing while
           their section was far off screen and stole frames from
           scrolling. This observer toggles .anim-paused (see home.css)
           on each section as it leaves the viewport, with a small
           margin so motion resumes just before the section scrolls
           back into view. On screen, everything plays exactly as
           before. */
        (function initAnimVisibility() {
          if (!("IntersectionObserver" in window)) { return; }
          var targets = [document.querySelector(".hero"), document.querySelector(".trusted"), document.getElementById("work"), document.getElementById("toolkit")];
          var animIO = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              en.target.classList.toggle("anim-paused", !en.isIntersecting);
            });
          }, { rootMargin: "120px 0px" });
          targets.forEach(function (el) { if (el) { animIO.observe(el); } });
        })();

        /* ---------- hero video wall: rows drifting in opposite directions ----------
           The wall carries Calista's full catalog: all 38 videos from
           the My Work data above (20 Video Editing, 14 Videography,
           4 Partnerships, the tutorial counting once), split across
           three rows with each row's set duplicated once in the markup
           for the seamless loop. They stream from the same live site
           media address as the work galleries. With that many clips,
           playback only runs while the hero is on screen: an
           IntersectionObserver pauses the whole wall once it scrolls
           away and resumes it on return, so the rest of the page
           never pays for 76 playing videos. */
        var heroWallVideos = document.querySelectorAll(".hero-video-wall video");
        if (heroWallVideos.length) {
          var heroReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          /* Lazy attach: the markup carries data-src and preload="none", so
             none of the 76 clips fetch anything until the wall is actually
             started here; files then stream exactly as before. */
          var attachWall = function () {
            heroWallVideos.forEach(function (v) {
              var s = v.getAttribute("data-src");
              if (s && !v.getAttribute("src")) { v.src = s; }
            });
          };
          if (heroReduced) {
            attachWall();
            heroWallVideos.forEach(function (v) { v.preload = "metadata"; v.removeAttribute("autoplay"); v.pause(); });
          } else {
            var heroEl = document.querySelector(".hero");
            var wallOnScreen = false;
            var playWall = function () { attachWall(); heroWallVideos.forEach(function (v) { var pr = v.play(); if (pr) { pr.catch(function () {}); } }); };
            var pauseWall = function () { heroWallVideos.forEach(function (v) { v.pause(); }); };
            if (heroEl && "IntersectionObserver" in window) {
              var heroIO = new IntersectionObserver(function (entries) {
                entries.forEach(function (en) {
                  wallOnScreen = !!en.isIntersecting;
                  if (en.isIntersecting) { if (!document.documentElement.classList.contains("glide-active")) { playWall(); } } else { pauseWall(); }
                });
              }, { threshold: 0.02 });
              heroIO.observe(heroEl);
            } else {
              wallOnScreen = true;
              playWall();
            }
            /* A hidden tab should not keep decoding 76 videos either:
               pause the wall while the page is hidden, and resume on
               return if the hero is on screen. */
            document.addEventListener("visibilitychange", function () {
              if (!document.getElementById("c1sRoot")) { return; }
              if (document.hidden) { pauseWall(); }
              else if (wallOnScreen && !document.documentElement.classList.contains("glide-active")) { playWall(); }
            });
          }
        }
      
}
