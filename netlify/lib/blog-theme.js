// The Mamas & Mentors look for mamasandmentors.com/blog.
// Ligna renders the blog with a blank theme, so this file wraps each blog page in
// the main site's header, colors, fonts and footer. On the blog's front page it
// also adds a hero, and a "first stories coming soon" note while no post is live.
// The note disappears by itself as soon as the first published post shows up.

const SITE = 'https://mamasandmentors.com';
const LOGO_COLOR = `${SITE}/brand/logo-color.png`;
const LOGO_WHITE = `${SITE}/brand/logo-white.png`;

const LINKS = {
  REGISTER: 'https://register.mamasandmentors.com',
  RELEASE: 'https://sales.mamasandmentors.com/the-release/sales-page',
  JOIN_COMMUNITY:
    'https://community.c3global.co/communities/groups/mama-mentor-nexus/home?invite=69fc72c1876900a91b76921d',
  LIVE_ARENA: 'https://live.mamasandmentors.com',
  INSTAGRAM: 'https://www.instagram.com/immvc2026',
  TIKTOK: 'https://www.tiktok.com/@immvc2026',
  FACEBOOK: 'https://www.facebook.com/DrCharityTVPage',
  YOUTUBE: 'https://www.youtube.com/DrCharityTV',
  EMAIL: 'mailto:hello@mamasandmentors.com',
};

const NAV_PRIMARY = [
  ['/', 'Home'],
  ['/motherhood-otherhood', 'Motherhood & Otherhood'],
  ['/mentorship-leadership', 'Mentorship & Leadership'],
  ['/healing-wellness', 'Healing & Wellness'],
  ['/grief-grace', 'Grief & Grace'],
  ['/immvc', 'IMMVC'],
];

const NAV_SECONDARY = [
  ['/about', 'About'],
  ['/community', 'Join the Community'],
  ['/resources', 'Resource Hub'],
  ['/blog/', 'Blog'],
  ['/connect', 'Connect'],
];

const FONTS =
  'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lato:wght@300;400;700;900&family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&display=swap';

const CSS = `
:root{--mm-magenta:#db3d9e;--mm-coral:#ff2768;--mm-teal:#079fa6;--mm-blush:#ffc4d4;--mm-gold:#D4AF37;--mm-gold-light:#f3d97a;--mm-ink:#14101b}
body.mm-blog{margin:0;background:#fff;color:var(--mm-ink);font-family:Lato,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
body.mm-blog h1,body.mm-blog h2,body.mm-blog h3{font-family:'Playfair Display',Georgia,serif}
body.mm-blog a{color:var(--mm-magenta)}
.mm-wrap{max-width:1280px;margin:0 auto;padding:0 20px;box-sizing:border-box}
@media(min-width:640px){.mm-wrap{padding:0 32px}}
@media(min-width:1024px){.mm-wrap{padding:0 48px}}
.mm-gold-line{height:2px;background:linear-gradient(90deg,transparent 0%,var(--mm-gold) 15%,var(--mm-gold-light) 50%,var(--mm-gold) 85%,transparent 100%)}
.mm-eyebrow{font:700 11px/1.4 Lato,sans-serif;text-transform:uppercase;letter-spacing:.32em;margin:0}
.mm-btn{white-space:nowrap;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:999px;padding:16px 32px;font:700 11px/1 Lato,sans-serif;text-transform:uppercase;letter-spacing:.22em;text-decoration:none;transition:transform .3s,box-shadow .3s}
body.mm-blog .mm-btn-magenta{color:#fff;background:linear-gradient(135deg,#db3d9e 0%,#ff2768 100%);box-shadow:0 14px 30px -12px rgba(219,61,158,.55)}
.mm-btn-magenta:hover{transform:translateY(-2px);box-shadow:0 22px 50px -14px rgba(219,61,158,.7)}
body.mm-blog .mm-btn-outline{color:var(--mm-magenta);border:2px solid var(--mm-gold);padding:14px 30px}
.mm-btn-outline:hover{background:var(--mm-gold);color:var(--mm-ink)}

/* Header */
.mm-header{position:sticky;top:0;z-index:1000;background:rgba(255,255,255,.95);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid rgba(212,175,55,.4);box-shadow:0 4px 20px -12px rgba(20,16,27,.15)}
.mm-header-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding-top:12px;padding-bottom:12px}
.mm-header-row>a{flex-shrink:0}
.mm-header img{display:block;height:48px;width:auto;max-width:none}
.mm-nav{display:none;align-items:center;gap:22px}
body.mm-blog .mm-nav a,body.mm-blog .mm-drawer nav a{color:rgba(20,16,27,.75);text-decoration:none;font:700 11px/1 Lato,sans-serif;text-transform:uppercase;letter-spacing:.14em;white-space:nowrap;transition:color .3s}
body.mm-blog .mm-nav a:hover,body.mm-blog .mm-drawer nav a:hover{color:var(--mm-magenta)}
.mm-actions{display:none;align-items:center;gap:10px}
.mm-actions .mm-btn{padding:12px 18px}
.mm-actions .mm-btn-outline{padding:10px 16px}
.mm-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--mm-magenta)}
.mm-drawer{position:relative}
.mm-drawer summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;border:2px solid var(--mm-gold);box-sizing:border-box}
.mm-drawer summary::-webkit-details-marker{display:none}
.mm-burger,.mm-burger:before,.mm-burger:after{display:block;width:20px;height:2px;background:var(--mm-ink);position:relative;content:''}
.mm-burger:before{position:absolute;top:-6px}.mm-burger:after{position:absolute;top:6px}
.mm-drawer nav{position:absolute;right:0;top:56px;width:min(86vw,340px);background:#fff;border:1px solid rgba(212,175,55,.5);border-radius:20px;box-shadow:0 30px 70px -30px rgba(20,16,27,.35);padding:16px 22px 22px;display:flex;flex-direction:column}
body.mm-blog .mm-drawer nav a{display:block;padding:13px 0;font-size:13px;letter-spacing:.16em;border-bottom:1px solid rgba(20,16,27,.06)}
body.mm-blog .mm-drawer nav a.mm-btn{margin-top:16px;border-bottom:0;align-self:flex-start;color:#fff}
@media(min-width:1280px){.mm-nav,.mm-actions{display:flex}.mm-drawer{display:none}.mm-header img{height:52px}}

/* Hero */
.mm-hero{position:relative;overflow:hidden;color:#fff;text-align:center;background:linear-gradient(135deg,#db3d9e 0%,#ff2768 100%);padding:72px 0 80px}
@media(min-width:640px){.mm-hero{padding:96px 0 104px}}
.mm-vline{position:absolute;top:0;bottom:0;width:2px;background:linear-gradient(180deg,transparent 0%,var(--mm-gold) 15%,var(--mm-gold-light) 50%,var(--mm-gold) 85%,transparent 100%)}
body.mm-blog .mm-hero h1{font-family:'Bebas Neue',Anton,sans-serif;font-weight:400;text-transform:uppercase;font-size:clamp(3rem,8vw,6.5rem);line-height:.95;letter-spacing:.02em;margin:24px 0 0;color:#fff}
.mm-hero h1 span{display:block;font-family:'Playfair Display',Georgia,serif;font-style:italic;text-transform:none;letter-spacing:0;font-size:clamp(1.5rem,3.4vw,2.6rem);line-height:1.2;margin-top:14px;color:#ffe6a8}
.mm-hero .mm-gold-line{width:160px;margin:32px auto 0}
.mm-hero p.mm-intro{max-width:720px;margin:28px auto 0;font:italic 400 clamp(1.05rem,2vw,1.3rem)/1.6 'Playfair Display',Georgia,serif;color:rgba(255,255,255,.95)}

/* Coming soon */
.mm-soon{padding:72px 0 88px;background:linear-gradient(180deg,#fff 0%,#fff3f7 100%)}
.mm-soon-card{max-width:760px;margin:0 auto;text-align:center;background:#fff;border:2px solid var(--mm-gold);border-radius:28px;box-shadow:0 20px 50px -30px rgba(212,175,55,.6);padding:48px 28px}
@media(min-width:640px){.mm-soon-card{padding:56px 56px}}
.mm-soon-card .mm-eyebrow{color:#a07f17}
body.mm-blog .mm-soon-card h2{font:700 clamp(1.8rem,4vw,2.6rem)/1.15 'Playfair Display',Georgia,serif;margin:18px 0 0;color:var(--mm-ink)}
.mm-soon-card p{font-size:17px;line-height:1.7;color:rgba(20,16,27,.8);margin:20px auto 0;max-width:600px}
.mm-soon-card ul{list-style:none;padding:0;margin:28px auto 0;max-width:560px;text-align:left}
.mm-soon-card li{position:relative;padding:12px 0 12px 30px;border-top:1px solid rgba(212,175,55,.3);font:italic 400 17px/1.5 'Playfair Display',Georgia,serif}
.mm-soon-card li:before{content:'';position:absolute;left:4px;top:21px;width:10px;height:10px;border-radius:50%;background:linear-gradient(135deg,#db3d9e,#ff2768)}
.mm-soon-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-top:36px}

/* Footer */
.mm-footer{background:#0b0b10;color:#fff;position:relative}
.mm-footer-grid{display:grid;gap:40px;padding-top:64px;padding-bottom:56px}
@media(min-width:768px){.mm-footer-grid{grid-template-columns:1.4fr 1fr 1fr 1.3fr}}
.mm-footer img{display:block;height:60px;width:auto;max-width:none}
.mm-footer p.mm-about{font-size:14px;line-height:1.7;color:rgba(255,255,255,.7);max-width:300px;margin:18px 0 0}
.mm-footer p.mm-tag{font:italic 400 16px/1.4 'Playfair Display',Georgia,serif;color:var(--mm-blush);margin:14px 0 0}
.mm-footer h4{font:700 11px/1.4 Lato,sans-serif;text-transform:uppercase;letter-spacing:.32em;color:var(--mm-blush);margin:0 0 16px}
.mm-footer ul{list-style:none;margin:0;padding:0}
.mm-footer li{margin:0 0 9px}
body.mm-blog .mm-footer a{color:rgba(255,255,255,.85);text-decoration:none;font-size:14px}
body.mm-blog .mm-footer a:hover{color:var(--mm-gold-light)}
.mm-footer-base{border-top:1px solid rgba(255,255,255,.1);padding-top:22px;padding-bottom:26px;display:flex;flex-wrap:wrap;gap:10px 24px;justify-content:space-between;font:400 11px/1.5 Lato,sans-serif;text-transform:uppercase;letter-spacing:.22em;color:rgba(255,255,255,.55)}
.mm-footer-base span:last-child{color:rgba(255,196,212,.85)}

/* Ligna's blog list (bv3-blog-*) */
.bv3-blog-index{max-width:1200px;margin:0 auto;padding:64px 24px 96px;box-sizing:border-box}
.bv3-blog-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px}
@media(max-width:960px){.bv3-blog-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:620px){.bv3-blog-index{padding:40px 18px 64px}.bv3-blog-grid{grid-template-columns:1fr;gap:24px}}
.bv3-blog-card{background:#fff;border:1px solid rgba(212,175,55,.35);border-radius:20px;overflow:hidden;box-shadow:0 18px 40px -28px rgba(20,16,27,.35);transition:transform .25s,box-shadow .25s}
.bv3-blog-card:hover{transform:translateY(-4px);box-shadow:0 26px 50px -26px rgba(219,61,158,.45)}
body.mm-blog .bv3-blog-card-link{display:flex;flex-direction:column;height:100%;color:inherit;text-decoration:none}
.bv3-blog-card-link:focus-visible{outline:3px solid var(--mm-magenta);outline-offset:3px}
.bv3-blog-card-media img{display:block;width:100%;aspect-ratio:16/10;height:auto;object-fit:cover;background:var(--mm-blush)}
.bv3-blog-card-body{display:flex;flex-direction:column;gap:10px;flex:1;padding:22px 24px 26px}
.bv3-blog-card-cat{font:700 11px/1.4 Lato,sans-serif;text-transform:uppercase;letter-spacing:.18em;color:var(--mm-magenta)}
body.mm-blog .bv3-blog-card-title{font:700 1.3rem/1.3 'Playfair Display',Georgia,serif;color:var(--mm-ink);margin:0}
.bv3-blog-card-summary{font-size:15px;line-height:1.65;color:rgba(20,16,27,.72);margin:0}
.bv3-blog-card-meta,.bv3-blog-post-meta{display:flex;flex-wrap:wrap;gap:4px 0;font-size:12px;letter-spacing:.04em;color:rgba(20,16,27,.55);margin-top:auto}
.bv3-blog-card-meta span+span:before,.bv3-blog-post-meta span+span:before{content:'·';margin:0 10px;color:var(--mm-gold)}
.bv3-blog-card-meta span:first-child{display:none}
.bv3-blog-card-meta span:nth-child(2):before{content:none}
/* Ligna's single post */
body.mm-blog article:not(.bv3-blog-card){max-width:780px;margin:0 auto;padding:64px 24px 96px;box-sizing:border-box;font-size:17px;line-height:1.8}
body.mm-blog article:not(.bv3-blog-card) h1{font:700 clamp(2rem,5vw,3rem)/1.15 'Playfair Display',Georgia,serif;color:var(--mm-ink);margin:12px 0 16px}
body.mm-blog article:not(.bv3-blog-card) h2{font-size:clamp(1.4rem,3vw,1.75rem);line-height:1.3;margin:2.2em 0 .6em}
body.mm-blog article:not(.bv3-blog-card) h5{font:700 12px/1.4 Lato,sans-serif;text-transform:uppercase;letter-spacing:.2em;color:var(--mm-magenta);margin:3em 0 .5em;padding-top:2em;border-top:1px solid rgba(212,175,55,.4)}
body.mm-blog article:not(.bv3-blog-card) > div:first-child{font:700 11px/1.6 Lato,sans-serif;text-transform:uppercase;letter-spacing:.18em;color:var(--mm-magenta)}
body.mm-blog article:not(.bv3-blog-card) > div:first-child h1{text-transform:none;letter-spacing:0}
body.mm-blog article:not(.bv3-blog-card) > div:first-child > :not(h1){color:rgba(20,16,27,.55)}
body.mm-blog article:not(.bv3-blog-card) > div:first-child > :first-child{color:var(--mm-magenta)}
body.mm-blog article img{max-width:100%;height:auto}
body.mm-blog article:not(.bv3-blog-card) > img,.bv3-blog-post-hero{display:block;width:100%;border-radius:20px;margin:28px 0 36px}
body.mm-blog article li{margin:.35em 0}
@media(max-width:620px){body.mm-blog article:not(.bv3-blog-card){padding:40px 18px 64px;font-size:16px}}
`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const link = ([href, label], cls = '') =>
  `<a href="${SITE}${href}"${cls ? ` class="${cls}"` : ''}>${esc(label)}</a>`;
const out = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${esc(label)}</a>`;

const HEADER = `
<header class="mm-header"><div class="mm-wrap mm-header-row">
  <a href="${SITE}/" aria-label="Mamas &amp; Mentors International home"><img src="${LOGO_COLOR}" alt="Mamas &amp; Mentors International"></a>
  <nav class="mm-nav" aria-label="Main">${NAV_PRIMARY.map((l) => link(l)).join('')}</nav>
  <div class="mm-actions">
    <a class="mm-btn mm-btn-outline" href="${LINKS.RELEASE}"><span class="mm-dot"></span>The Release</a>
    <a class="mm-btn mm-btn-magenta" href="${LINKS.REGISTER}" target="_blank" rel="noopener">Register Free</a>
  </div>
  <details class="mm-drawer"><summary aria-label="Menu"><span class="mm-burger"></span></summary>
    <nav aria-label="Main">${NAV_PRIMARY.map((l) => link(l)).join('')}${link(['/blog/', 'Blog'])}
      <a class="mm-btn mm-btn-magenta" href="${LINKS.REGISTER}" target="_blank" rel="noopener">Register Free</a>
    </nav>
  </details>
</div></header>`;

const HERO = `
<section class="mm-hero">
  <span class="mm-vline" style="left:8%"></span><span class="mm-vline" style="right:8%"></span>
  <div class="mm-wrap">
    <p class="mm-eyebrow" style="color:rgba(255,255,255,.85)">The Mamas &amp; Mentors Blog</p>
    <h1>Real Stories<span>for the mama, the mentor, and every woman in between</span></h1>
    <div class="mm-gold-line"></div>
    <p class="mm-intro">Honest encouragement on motherhood, otherhood, mentorship, healing and grace, for every stage of life.</p>
  </div>
</section>`;

const COMING_SOON = `
<section class="mm-soon"><div class="mm-wrap"><div class="mm-soon-card">
  <p class="mm-eyebrow">First stories coming soon</p>
  <h2>Our first stories are on the way</h2>
  <p>We're putting the finishing touches on our first posts, and we can't wait to share them with you. Here's a peek at what's coming:</p>
  <ul>
    <li>How to check in on a mama who's struggling</li>
    <li>Simple ways to mentor a younger mama</li>
    <li>Celebrating otherhood without leaving anyone out</li>
  </ul>
  <p>Until then, come sit with us. There's always room for you here.</p>
  <div class="mm-soon-actions">
    <a class="mm-btn mm-btn-magenta" href="${LINKS.JOIN_COMMUNITY}" target="_blank" rel="noopener">Join the Community</a>
    <a class="mm-btn mm-btn-outline" href="${SITE}/resources">Visit the Resource Hub</a>
  </div>
</div></div></section>`;

const footer = (year) => `
<footer class="mm-footer"><div class="mm-gold-line"></div>
  <div class="mm-wrap mm-footer-grid">
    <div>
      <img src="${LOGO_WHITE}" alt="Mamas &amp; Mentors International">
      <p class="mm-about">A faith-led community celebrating motherhood and otherhood at every stage of life: the good, the bad, the messy, the pretty, and everything in between.</p>
      <p class="mm-tag">Push, pour, and prosper together.</p>
    </div>
    <div><h4>Explore</h4><ul>${NAV_PRIMARY.map((l) => `<li>${link(l)}</li>`).join('')}</ul></div>
    <div><h4>More</h4><ul>${NAV_SECONDARY.map((l) => `<li>${link(l)}</li>`).join('')}</ul></div>
    <div><h4>Stay Close</h4><ul>
      <li>${out(LINKS.LIVE_ARENA, 'Live Arena')}</li>
      <li><a href="${LINKS.EMAIL}">hello@mamasandmentors.com</a></li>
      <li>${out(LINKS.INSTAGRAM, 'Instagram · @immvc2026')}</li>
      <li>${out(LINKS.TIKTOK, 'TikTok · @immvc2026')}</li>
      <li>${out(LINKS.FACEBOOK, 'Facebook · Dr. Charity TV')}</li>
      <li>${out(LINKS.YOUTUBE, 'YouTube · Dr. Charity TV')}</li>
    </ul></div>
  </div>
  <div class="mm-wrap mm-footer-base"><span>© ${year} Mamas and Mentors International. All Rights Reserved</span><span>Founded by Dr. Charity C. Campbell-Kapela, DM</span></div>
</footer>`;

const NON_POST = /^(?:category|tag|tags|page|author|feed|search|rss)$/i;

// True when the page links to at least one blog post (mamasandmentors.com/blog/<slug>).
export function hasPosts(html) {
  const re = /href=["'](?:https?:\/\/(?:www\.)?mamasandmentors\.com)?\/blog\/([^"'?#/]+)/gi;
  let m;
  while ((m = re.exec(html))) if (!NON_POST.test(decodeURIComponent(m[1]))) return true;
  return false;
}

export function isFrontPage(path) {
  return /^\/blog\/?$/i.test(path);
}

// Wraps a Ligna blog page in the Mamas & Mentors design.
export function dressPage(html, path, year = new Date().getFullYear()) {
  if (html.includes('class="mm-header"')) return html;
  // Ligna's blog pages can leave out the opening <body> tag; add one after </head>.
  if (!/<body\b/i.test(html)) {
    html = /<\/head>/i.test(html) ? html.replace(/<\/head>/i, '</head><body>') : '<body>' + html;
  }
  const head = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${FONTS}"><style id="mm-blog-theme">${CSS}</style>`;
  const top = HEADER + (isFrontPage(path) ? HERO + (hasPosts(html) ? '' : COMING_SOON) : '');

  let out = /<\/head>/i.test(html) ? html.replace(/<\/head>/i, `${head}</head>`) : head + html;
  out = out.replace(/<body\b([^>]*)>/i, (tag, attrs) => {
    const withClass = /\bclass=["']/i.test(attrs)
      ? attrs.replace(/\bclass=(["'])/i, 'class=$1mm-blog ')
      : `${attrs} class="mm-blog"`;
    return `<body${withClass}>${top}`;
  });
  const foot = footer(year);
  return /<\/body>/i.test(out) ? out.replace(/<\/body>(?![\s\S]*<\/body>)/i, `${foot}</body>`) : out + foot;
}
