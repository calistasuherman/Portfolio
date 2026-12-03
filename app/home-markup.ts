// Homepage markup for the Neue Haas inspired redesign (Inter Tight,
// white, lowercase), ported from the approved preview at
// ~/workspace/mockups/cal1star-neue-full-preview.html.
// Rendered by app/page.tsx and wired up by app/components/HomeClient.tsx.
// Every id, class and data attribute HomeClient looks up is preserved.

export const HOME_HTML = `<div class="cursor-dot" id="cursorDot" aria-hidden="true"></div>
    <div class="cursor-ring" id="cursorRing" aria-hidden="true"></div>
    <header class="nav">
      <div class="wrap nav-inner">
        <a class="wordmark" href="#top" aria-label="Cal1star Editing, home" data-popup="Back to top" data-popup-pos="bottom"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="ce" alt="" /><span>cal1star editing</span></a>
        <nav class="links" aria-label="Site">
          <a class="roll" href="#top" data-popup="Home" data-popup-pos="bottom">home</a>
          <a class="roll" href="#about" data-popup="About me" data-popup-pos="bottom">about</a>
          <a class="roll" href="#work" data-popup="Pick a record" data-popup-pos="bottom">work</a>
          <a class="roll" href="#contact" data-popup="Say hi" data-popup-pos="bottom">contact</a>
        </nav>
      </div>
    </header>

    <main id="top">
      <!-- HERO -->
      <div class="hero">
        <div class="wrap">
          <h1>cal1star editing</h1>
          <p class="bio">calista suherman is a video editor (<a href="#about">140k</a>) based in san francisco who teaches editing through tutorials and templates. currently building <a href="#guide">editing 101</a>, a guide to learning capcut and davinci resolve from scratch.</p>
          <div class="index">
            <a class="row" href="#guide"><span class="num">[01]</span><span class="rowtitle roll">editing 101</span><span class="rowsub">the guide &middot; waitlist open</span></a>
            <a class="row" href="#worktogether"><span class="num">[02]</span><span class="rowtitle roll">brand partnerships</span><span class="rowsub">reels &amp; sponsored content</span></a>
            <a class="row" href="#worktogether"><span class="num">[03]</span><span class="rowtitle roll">freelance editing</span><span class="rowsub">editing for creators &amp; brands</span></a>
          </div>
        </div>
        <!-- Video wall: two rows of her own videos drifting in opposite
             directions, each row's set duplicated once for the seamless
             loop, streaming from the site's media address and lazy
             attached by HomeClient like the work galleries. -->
        <div class="hero-video-wall" aria-hidden="true">
          <div class="hero-row hero-row--right">
            <div class="hero-row-track">
              <div class="hero-row-set">
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve15.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/cinema/cinema1.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve14.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/yt/epidemicsound.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve13.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/cinema/cinema2.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve12.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/VideoStar5.mp4" tabindex="-1"></video>
              </div>
              <div class="hero-row-set">
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve15.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/cinema/cinema1.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve14.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/yt/epidemicsound.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve13.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/cinema/cinema2.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve12.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/VideoStar5.mp4" tabindex="-1"></video>
              </div>
            </div>
          </div>
          <div class="hero-row hero-row--left">
            <div class="hero-row-track">
              <div class="hero-row-set">
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/VideoStar1.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve11.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/cinema/cinema4.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve10.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/cinema/cinema5.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve9.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/cinema/cinema6.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve8.mp4" tabindex="-1"></video>
              </div>
              <div class="hero-row-set">
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/VideoStar1.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve11.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/cinema/cinema4.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve10.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/cinema/cinema5.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve9.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/cinema/cinema6.mp4" tabindex="-1"></video>
                <video autoplay muted loop playsinline preload="none" data-src="/media/ve/ve8.mp4" tabindex="-1"></video>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- MINI PLAYER: fixed to bottom left corner, wired by HomeClient
           to the shared GlobalUI audio singleton. Markup unchanged. -->
      <div class="player" id="miniPlayer" aria-label="Music player">
        <div class="player-top">
          <div class="disc" id="disc" aria-hidden="true">
            <span class="star"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17l-6 3.2 1.3-6.7-5-4.7 6.8-.8z"/></svg></span>
          </div>
          <div class="track-meta">
            <p class="track-title" id="trackTitle">The Lady in My Life</p>
            <p class="track-artist" id="trackArtist">Michael Jackson</p>
            <div class="progress" aria-hidden="true"><i id="progressFill"></i></div>
            <div class="times"><span id="timeNow">0:00</span><span id="timeTotal">--:--</span></div>
            <div class="controls">
              <button class="ctl" id="prevBtn" type="button" aria-label="Previous song"><svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5v14L9.5 12z"/></svg></button>
              <button class="ctl ctl-main" id="playBtn" type="button" aria-label="Play">
                <svg id="playIcon" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </button>
              <button class="ctl" id="nextBtn" type="button" aria-label="Next song"><svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5v14l10.5-7z"/></svg></button>
              <button class="ctl ctl-list" id="pickerToggle" type="button" aria-expanded="false" aria-controls="songPicker"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v2H4zM4 11h16v2H4zM4 16h10v2H4z"/></svg><span>Songs</span></button>
            </div>
          </div>
        </div>
        <div class="picker" id="songPicker">
          <h3>Pick a song</h3>
          <div id="songList">
            <button class="song active" type="button" data-index="0"><span class="n">01</span><span class="t">The Lady in My Life</span><span class="a">Michael Jackson</span></button>
            <button class="song" type="button" data-index="1"><span class="n">02</span><span class="t">(I Like) The Way You Love Me</span><span class="a">Michael Jackson</span></button>
            <button class="song" type="button" data-index="2"><span class="n">03</span><span class="t">All I Do Is Think Of You</span><span class="a">Michael Jackson</span></button>
            <button class="song" type="button" data-index="3"><span class="n">04</span><span class="t">The Girl Is Mine ft. Paul McCartney</span><span class="a">Michael Jackson</span></button>
            <button class="song" type="button" data-index="4"><span class="n">05</span><span class="t">You Rock My World</span><span class="a">Michael Jackson</span></button>
            <button class="song" type="button" data-index="5"><span class="n">06</span><span class="t">Loving You</span><span class="a">Michael Jackson</span></button>
          </div>
        </div>
      </div>

      <!-- TRUSTED BY -->
      <section class="trusted">
        <div class="wrap">
          <p class="label" data-reveal>trusted by</p>
        </div>
        <div class="brand-marquee" data-reveal style="--reveal-delay: .1s" aria-label="Trusted by invideo, Mirage, Insta360, Epidemic Sound, Higgsfield, CapCut and ElevenLabs">
          <div class="brand-track">
            <div class="brand-set">
              <span class="brand-slot"><img src="/logos/portfolio16.png" alt="invideo" /></span>
              <span class="brand-slot"><img src="/logos/portfolio17.png" alt="Mirage" /></span>
              <span class="brand-slot"><img src="/logos/portfolio18.png" alt="Insta360" /></span>
              <span class="brand-slot"><img src="/logos/portfolio15.png" alt="Epidemic Sound" /></span>
              <span class="brand-slot"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="brand-higgsfield" alt="Higgsfield" /></span>
              <span class="brand-slot"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="brand-capcut" alt="CapCut" /></span>
              <span class="brand-slot"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="brand-elevenlabs" alt="ElevenLabs" /></span>
            </div>
            <div class="brand-set" aria-hidden="true">
              <span class="brand-slot"><img src="/logos/portfolio16.png" alt="" /></span>
              <span class="brand-slot"><img src="/logos/portfolio17.png" alt="" /></span>
              <span class="brand-slot"><img src="/logos/portfolio18.png" alt="" /></span>
              <span class="brand-slot"><img src="/logos/portfolio15.png" alt="" /></span>
              <span class="brand-slot"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="brand-higgsfield" alt="" /></span>
              <span class="brand-slot"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="brand-capcut" alt="" /></span>
              <span class="brand-slot"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="brand-elevenlabs" alt="" /></span>
            </div>
            <div class="brand-set" aria-hidden="true">
              <span class="brand-slot"><img src="/logos/portfolio16.png" alt="" /></span>
              <span class="brand-slot"><img src="/logos/portfolio17.png" alt="" /></span>
              <span class="brand-slot"><img src="/logos/portfolio18.png" alt="" /></span>
              <span class="brand-slot"><img src="/logos/portfolio15.png" alt="" /></span>
              <span class="brand-slot"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="brand-higgsfield" alt="" /></span>
              <span class="brand-slot"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="brand-capcut" alt="" /></span>
              <span class="brand-slot"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="brand-elevenlabs" alt="" /></span>
            </div>
            <div class="brand-set" aria-hidden="true">
              <span class="brand-slot"><img src="/logos/portfolio16.png" alt="" /></span>
              <span class="brand-slot"><img src="/logos/portfolio17.png" alt="" /></span>
              <span class="brand-slot"><img src="/logos/portfolio18.png" alt="" /></span>
              <span class="brand-slot"><img src="/logos/portfolio15.png" alt="" /></span>
              <span class="brand-slot"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="brand-higgsfield" alt="" /></span>
              <span class="brand-slot"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="brand-capcut" alt="" /></span>
              <span class="brand-slot"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" data-asset="brand-elevenlabs" alt="" /></span>
            </div>
          </div>
        </div>
      </section>

      <!-- WORK: RECORDS IN SLEEVES -->
      <section id="work" class="work">
        <div class="wrap">
          <div id="vinylView">
            <p class="label" data-reveal>my work</p>
            <h2 class="pick" data-reveal style="--reveal-delay: .06s">pick a record</h2>
            <p class="work-sub" data-reveal style="--reveal-delay: .12s">three records, three sides of what i make. hover to slide one out, click to explore it.</p>
            <div class="vinyls">
              <div class="vinyl-item">
                <button class="vinyl record" type="button" data-cat="video-editing" aria-label="Explore Video Editing" data-popup="Click to explore" data-reveal>
                  <span class="disc-wrap"><span class="disc"><span class="vlabel">video editing</span><span class="vhole"></span></span></span>
                  <span class="sleeve"><span class="stitle">video editing</span><span class="ssub">cal1star editing</span></span>
                </button>
                <div class="vcount">20 videos</div>
              </div>
              <div class="vinyl-item">
                <button class="vinyl record" type="button" data-cat="videography" aria-label="Explore Videography" data-popup="Click to explore" data-reveal style="--reveal-delay: .1s">
                  <span class="disc-wrap"><span class="disc"><span class="vlabel">videography</span><span class="vhole"></span></span></span>
                  <span class="sleeve"><span class="stitle">videography</span><span class="ssub">cal1star editing</span></span>
                </button>
                <div class="vcount">14 videos</div>
              </div>
              <div class="vinyl-item">
                <button class="vinyl record" type="button" data-cat="partnerships" aria-label="Explore Partnerships" data-popup="Click to explore" data-reveal style="--reveal-delay: .2s">
                  <span class="disc-wrap"><span class="disc"><span class="vlabel">partnerships</span><span class="vhole"></span></span></span>
                  <span class="sleeve"><span class="stitle">partnerships</span><span class="ssub">cal1star editing</span></span>
                </button>
                <div class="vcount">4 videos</div>
              </div>
            </div>
          </div>

          <div id="workDetail" class="work-detail" hidden>
            <button class="work-back" id="workBack" type="button">&larr; back to records</button>
            <div class="work-detail-head" data-reveal>
              <p class="label" id="detailIdx">01 &middot; My work</p>
              <h2 class="dtitle" id="detailTitle">Video Editing</h2>
              <p class="work-desc" id="detailDesc"></p>
              <p class="work-count" id="detailCount"></p>
            </div>
            <div class="work-grid" id="workGallery"></div>
            <p class="work-note" data-reveal>hover a frame to preview &middot; click to watch</p>
          </div>
        </div>
      </section>

      <!-- ABOUT -->
      <section id="about">
        <div class="wrap">
          <p class="label" data-reveal>about</p>
          <div class="about-grid">
            <div>
              <p class="meta" data-reveal>get to know me &nbsp;&middot;&nbsp; <span class="js-followers-milestone">140k+</span> on instagram &nbsp;&middot;&nbsp; san francisco, ca</p>
              <p class="about-copy" data-reveal style="--reveal-delay: .08s">hi! i&rsquo;m calista, your friendly neighborhood video editor, and i&rsquo;m thrilled you&rsquo;ve found your way to my corner of the internet. i make the edits first, then i teach them: every effect i post comes with a tutorial or a template, so you can learn the exact steps behind it. editing made easy is the whole idea.</p>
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
              <span class="stack-hint">calista at capcut world &middot; click to flip through</span>
            </div>
          </div>
          <div class="stats">
            <div class="stat" data-reveal><div class="big js-followers-milestone">140k+</div><div class="lab">followers</div><div class="sub">on instagram</div></div>
            <div class="stat" data-reveal style="--reveal-delay: .06s"><div class="big">12.1m</div><div class="lab">reel views</div><div class="sub">last 30 days</div></div>
            <div class="stat" data-reveal style="--reveal-delay: .12s"><div class="big">1,266k</div><div class="lab">interactions</div><div class="sub">last 30 days</div></div>
            <div class="stat" data-reveal style="--reveal-delay: .18s"><div class="big">162k</div><div class="lab">profile visits</div><div class="sub">last 30 days</div></div>
          </div>
        </div>
      </section>

      <!-- TOOLKIT -->
      <section id="toolkit">
        <div class="wrap">
          <p class="label" data-reveal>my toolkit</p>
          <p class="toolkit" data-reveal style="--reveal-delay: .06s"><span class="tool"><img src="/apps/dr.png" alt="DaVinci Resolve app icon" /><b>davinci resolve</b></span><span class="sep">&middot;</span><span class="tool"><img src="/apps/cc.png" alt="CapCut app icon" />capcut</span><span class="sep">&middot;</span><span class="tool"><img src="/apps/fcp.png" alt="Final Cut Pro app icon" />final cut pro</span><span class="sep">&middot;</span><span class="tool"><img src="/apps/vs.png" alt="Video Star app icon" />video star</span><span class="sep">&middot;</span><span class="tool"><img src="/apps/c.png" alt="Canva app icon" />canva</span><span class="sep">&middot;</span><span class="tool"><img src="/apps/claude.png" alt="Claude app icon" />claude</span></p>
        </div>
      </section>

      <!-- GUIDE / WAITLIST -->
      <section class="course" id="course">
        <div class="wrap">
          <p class="label" data-reveal>the guide</p>
          <h2 class="guide-title" id="guide" data-reveal style="--reveal-delay: .06s">editing 101</h2>
          <p class="guide-text" data-reveal style="--reveal-delay: .12s">Editing changed my life, and I want to make it feel easy for you. I&rsquo;ll walk you through CapCut first, then DaVinci Resolve, then the fun stuff: the effects and transitions you see in my videos. No experience needed, just come as you are.</p>
          <p class="guide-text" data-reveal style="--reveal-delay: .18s">Along with the guide, I will be offering limited spots for 1:1 editing support, plus a Discord community where we can learn and grow together.</p>
          <form class="waitlist" id="waitlistForm" novalidate data-reveal style="--reveal-delay: .24s">
            <label class="sr" for="waitlistEmail" style="position:absolute; left:-9999px;">Your email</label>
            <input id="waitlistEmail" type="email" name="email" placeholder="your email" autocomplete="email" required />
            <button class="btn-submit roll" type="submit">join the waitlist</button>
          </form>
          <p class="form-note" id="formNote" role="status"></p>
          <p class="launch-line" data-reveal style="--reveal-delay: .3s">launching early january</p>
        </div>
      </section>

      <!-- WORK WITH ME -->
      <section id="worktogether">
        <div class="wrap">
          <p class="label" data-reveal>work with me</p>
          <div class="index">
            <a class="row" href="#contact"><span class="num">[01]</span><span class="rowtitle roll">brand partnerships</span><span class="rowsub">reels, tutorials &amp; bundles</span></a>
            <a class="row" href="#contact"><span class="num">[02]</span><span class="rowtitle roll">freelance editing</span><span class="rowsub">editing for creators &amp; brands</span></a>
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
    </footer>

    <!-- CAT PAL: a small animated cat who looks like Muse, Calista's
         assistant. Pure inline SVG, no image files. HomeClient walks
         him along the bottom edge and cycles him through sitting,
         sleeping and paw licking; the styling and keyframes live in
         home.css. Decorative only: aria hidden, pointer events off. -->
    <div class="cat-pal" id="catPal" aria-hidden="true">
      <span class="cat-z cat-z1">z</span>
      <span class="cat-z cat-z2">z</span>
      <span class="cat-z cat-z3">z</span>
      <svg class="cat-svg" viewBox="0 0 120 96" fill="none" aria-hidden="true">
        <ellipse cx="60" cy="90" rx="42" ry="5" fill="rgba(0, 0, 0, 0.10)" />
        <path class="cat-tail" d="M22 74 C6 71 2 57 11 47" stroke="#d98e46" stroke-width="9" stroke-linecap="round" />
        <g class="cat-body-g">
          <ellipse cx="57" cy="65" rx="41" ry="27" fill="#eda95f" />
          <ellipse cx="63" cy="75" rx="24" ry="14" fill="#f7e3c3" />
          <path d="M30 50 q6 3 12 1" stroke="#d98e46" stroke-width="3.5" stroke-linecap="round" />
          <path d="M27 60 q6 3 12 1" stroke="#d98e46" stroke-width="3.5" stroke-linecap="round" />
          <ellipse class="cat-leg leg-a" cx="38" cy="88" rx="9" ry="5" fill="#d98e46" />
          <ellipse class="cat-leg leg-b" cx="72" cy="88" rx="9" ry="5" fill="#d98e46" />
          <g class="cat-paw">
            <ellipse cx="90" cy="83" rx="12" ry="6.5" fill="#eda95f" />
            <path d="M95 79 v4 M100 80 v4" stroke="#d98e46" stroke-width="1.8" stroke-linecap="round" />
          </g>
          <g class="cat-head">
            <path d="M70 31 L66 11 L86 20 Z" fill="#eda95f" stroke="#eda95f" stroke-width="4" stroke-linejoin="round" />
            <path d="M102 20 L107 9 L114 27 Z" fill="#eda95f" stroke="#eda95f" stroke-width="4" stroke-linejoin="round" />
            <path d="M72 27 L70 17 L81 21 Z" fill="#f2a7a7" />
            <path d="M104 21 L107 14 L111 25 Z" fill="#f2a7a7" />
            <circle cx="89" cy="45" r="24" fill="#eda95f" />
            <path d="M80 24 q3 4 7 4 M89 22 q3 4 7 4" stroke="#d98e46" stroke-width="3" stroke-linecap="round" />
            <ellipse class="cat-eye" cx="80" cy="45" rx="2.4" ry="3.4" fill="#4a3220" />
            <ellipse class="cat-eye" cx="98" cy="45" rx="2.4" ry="3.4" fill="#4a3220" />
            <ellipse cx="89" cy="52" rx="3.2" ry="2.3" fill="#e88a8a" />
            <path d="M89 54 q-1 3 -4.5 3 M89 54 q1 3 4.5 3" stroke="#4a3220" stroke-width="1.6" stroke-linecap="round" />
            <path d="M64 50 h-9 M65 56 l-8 2 M114 50 h9 M113 56 l8 2" stroke="#d9b98c" stroke-width="1.6" stroke-linecap="round" />
          </g>
        </g>
      </svg>
    </div>

    <dialog class="lightbox" id="lightbox" aria-label="Watch work piece">
      <video id="lbVideo" controls playsinline></video>
      <div class="lb-bar">
        <p id="lbTag"></p>
        <button class="lb-close" id="lbClose" type="button">Close</button>
      </div>
    </dialog>`;
