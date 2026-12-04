// About page markup: the homepage About section on its own page,
// with the same header and footer as the homepage. Rendered by
// app/about/page.tsx and wired up by app/components/AboutClient.tsx.

export const ABOUT_HTML = `<div class="cursor-dot" id="cursorDot" aria-hidden="true"></div>
    <div class="cursor-ring" id="cursorRing" aria-hidden="true"></div>
    <header class="nav">
      <div class="wrap nav-inner">
        <a class="wordmark" href="/" aria-label="Cal1star Editing, home"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="ce" alt="" /><span>cal1star editing</span></a>
        <nav class="links" aria-label="Site">
          <a class="roll" href="/" data-popup="Home" data-popup-pos="bottom">home</a>
          <a class="roll" href="/about" data-popup="About me" data-popup-pos="bottom">about</a>
          <a class="roll" href="/#work" data-popup="Pick a record" data-popup-pos="bottom">work</a>
          <a class="roll" href="/#contact" data-popup="Say hi" data-popup-pos="bottom">contact</a>
        </nav>
      </div>
    </header>

    <main id="top">
<section id="about">
        <div class="wrap">
          <p class="label" data-reveal>about</p>
          <div class="about-grid">
            <div>
              <p class="about-copy" data-reveal style="--reveal-delay: .08s">hi! i&rsquo;m calista, your friendly neighborhood video editor, and i&rsquo;m thrilled you&rsquo;ve found your way to my corner of the internet.</p>
              <ul class="labels" data-reveal style="--reveal-delay: .16s">
                <li>Content Creator</li>
                <li>World Traveler</li>
                <li>Woman of God</li>
                <li>Coffee Connoisseur</li>
                <li>Gen Z (21 Y/O)</li>
                <li>Fashion Lover</li>
              </ul>
            </div>
            <div class="about-photo">
              <div class="stack-zone">
                <span class="stack-shadow" aria-hidden="true"></span>
                <button class="stack" id="photoStack" type="button" aria-label="Flip through Calista photos" data-popup="Click to flip">
                  <span class="stack-card"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="capcut2" alt="Calista holding a CapCut sign inside the big frame at the CapCut World event" draggable="false" /></span>
                  <span class="stack-card" aria-hidden="true"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="capcut1" alt="" draggable="false" /></span>
                  <span class="stack-card" aria-hidden="true"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="capcut3" alt="" draggable="false" /></span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- FOOTER / CONTACT -->
    <footer id="contact">
      <div class="wrap">
        <img class="foot-logo" data-reveal src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="cal" alt="Cal1star Editing" />
        <div class="foot-row" data-reveal style="--reveal-delay: .08s">
          <span>lets work together: <a href="mailto:cal1starpartnerships@gmail.com">cal1starpartnerships@gmail.com</a></span>
          <span><a href="https://www.instagram.com/cal1star" target="_blank" rel="noopener">instagram @cal1star</a></span>
        </div>
        <p class="foot-verse" data-reveal style="--reveal-delay: .14s">&copy; 2026 cal1star editing &middot; psalm 46:5</p>
      </div>
    </footer>`;
