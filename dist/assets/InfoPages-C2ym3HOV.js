import{c as S,j as e,R as u,G as C,m as F,C as f,F as p,i as P,k as c,n as z,M as L,e as T,X as b,l as v,o as N,h as q,A as I,W as w,V as H}from"./index-CvPcNAtT.js";import{L as o,b as y,e as B}from"./vendor-react-Ceb-Zf1M.js";import{U as M,F as V,C as W}from"./user-check-B3Q5C8XE.js";import{a as O,C as j,S as U}from"./sparkles-DtlGmMW3.js";import{C as Y}from"./car-DPQjY4PH.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],$=S("ChevronDown",G);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],k=S("Clock",_),K=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n),s=n=>n.trim().replace(/\s+(\S+)$/," $1"),D=n=>{const i=s(n),r=i.split(/(white-glove)/gi);return r.length===1?i:r.map((l,d)=>/^white-glove$/i.test(l)?e.jsx("span",{style:{whiteSpace:"nowrap"},children:l},d):l)};function h(n){const i=y.useRef(null);return y.useEffect(()=>{const r=i.current;if(!r)return;const l=Array.from(r.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(l.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){l.forEach(t=>t.classList.add("is-visible"));return}const a=new IntersectionObserver(t=>{t.forEach(m=>{m.isIntersecting&&(m.target.classList.add("is-visible"),a.unobserve(m.target))})},{threshold:.12});return l.forEach(t=>{t.classList.contains("is-visible")||a.observe(t)}),()=>a.disconnect()},[n]),i}const g=`
  .info-page {
    background-color: #ebe7de;
    color: #133922;
    min-height: 100vh;
    overflow-x: clip;
  }

  .info-hero {
    background-color: #152a16;
    color: #ffffff;
    padding: 170px 0 80px;
    text-align: center;
    position: relative;
    border-bottom: 2px solid #c2a05b;
    overflow-x: clip;
  }

  .info-container {
    width: min(100% - 60px, 1280px);
    margin: 0 auto;
  }

  .info-eyebrow {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 1rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c2a05b;
    margin: 0 auto 14px;
    text-align: center;
    text-wrap: balance;
  }

  .info-hero h1 {
    font-family: DINCondensed, sans-serif;
    font-size: 5rem;
    line-height: 0.95em;
    letter-spacing: 0.28rem;
    text-transform: uppercase;
    color: #ffffff;
    margin: 0 auto;
    text-align: center;
    text-wrap: balance;
  }

  .info-hero-lead {
    max-width: 720px;
    margin: 22px auto 0;
    font-family: DINLight, sans-serif;
    font-size: 1.05rem;
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.88);
    text-align: center;
    text-wrap: pretty;
  }

  .info-band {
    padding: 84px 0;
    overflow-x: clip;
  }

  .info-band.sand {
    background-color: #ebe7de;
    color: #133922;
  }

  .info-band.grey {
    background-color: #dad6cc;
    color: #133922;
  }

  .info-band.grey .info-band-sub,
  .info-band.grey .info-milestone-year {
    color: #644B1A;
  }

  .info-band.green {
    background-color: #152a16;
    color: #ffffff;
  }

  .info-band-title {
    font-family: DINCondensed, sans-serif;
    font-size: 3.4rem;
    line-height: 0.98em;
    letter-spacing: 0.22rem;
    text-transform: uppercase;
    color: #133922;
    margin: 0 auto 14px;
    text-align: center;
    text-wrap: balance;
    max-width: 960px;
  }

  .info-band.green .info-band-title {
    color: #ffffff;
  }

  .info-band-sub {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 1rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #7C5F25;
    margin: 0 auto 36px;
    text-align: center;
    text-wrap: balance;
    max-width: 760px;
  }

  .info-band.green .info-band-sub {
    color: #c2a05b;
  }

  .info-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
  }

  .info-stat-card {
    background: #f2eee7;
    padding: 28px 24px;
    border-top: 3px solid #c2a05b;
    text-align: center;
    box-shadow: 0 14px 20px -14px rgba(0, 0, 0, 0.12);
  }

  .info-stat-num {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 2.3rem;
    line-height: 1;
    color: #7C5F25;
    margin: 0 0 8px;
    text-transform: uppercase;
  }

  .info-stat-label {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 0.95rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #133922;
    margin: 0;
    text-wrap: balance;
  }

  .info-split {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 48px;
    align-items: center;
  }

  .info-split-copy {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .info-cta-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 14px;
    margin-top: 26px;
  }

  .info-image-frame {
    aspect-ratio: 15 / 10;
    overflow: hidden;
    background: #152a16;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.12);
  }

  .info-image-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .info-copy {
    font-family: DINLight, sans-serif;
    font-size: 1.02rem;
    line-height: 1.72;
    color: #133922;
    margin: 0 auto 18px;
    max-width: 760px;
    text-align: center;
    text-wrap: pretty;
  }

  .info-split-copy .info-copy,
  .info-copy.info-prose {
    width: 100%;
    max-width: 58ch;
    text-align: left;
    text-wrap: pretty;
  }

  .info-band.green .info-copy {
    color: rgba(255, 255, 255, 0.88);
  }

  .info-grid-3 {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  .info-grid-2 {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
  }

  .info-card {
    background: #f2eee7;
    padding: 28px;
    border-top: 3px solid #c2a05b;
    box-shadow: 0 16px 24px -14px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 12px;
  }

  .info-card h3 {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.65rem;
    line-height: 1.05;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #133922;
    margin: 0;
    text-wrap: balance;
  }

  .info-card-meta {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 0.88rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #7C5F25;
    margin: 0;
    text-align: center;
    text-wrap: balance;
  }

  .faq-concierge-banner .info-card-meta {
    color: #c2a05b;
  }

  .info-card-rate {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.75rem;
    color: #7C5F25;
    margin: 4px 0;
    text-transform: uppercase;
  }

  .info-checklist {
    list-style: none;
    padding: 0;
    margin: 8px auto 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    max-width: 520px;
  }

  .info-checklist li {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    text-align: center;
    gap: 8px;
    font-family: DINRegular, sans-serif;
    font-size: 0.95rem;
    line-height: 1.45;
    color: #133922;
    text-wrap: pretty;
  }

  .info-milestone-row {
    display: grid;
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
    gap: 8px;
    padding: 26px 0;
    border-bottom: 1px solid rgba(19, 57, 34, 0.2);
  }

  .info-milestone-row:last-child {
    border-bottom: none;
  }

  .info-milestone-year {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 2rem;
    color: #7C5F25;
    line-height: 1;
  }

  .info-milestone-title {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.35rem;
    text-transform: uppercase;
    color: #133922;
    margin: 0 0 6px;
    text-wrap: balance;
  }

  /* Partner / Venue Grid matching mygarage.dk */
  .venue-partner-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  .venue-tile {
    background: #f2eee7;
    padding: 30px 24px 34px;
    text-align: center;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    min-height: 190px;
    box-shadow: 0 14px 20px -14px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
  }

  .venue-tile::after {
    content: "";
    position: absolute;
    left: calc(50% - 60px);
    bottom: 0;
    width: 120px;
    height: 3px;
    background: #133922;
    transition: background 0.3s ease;
  }

  .venue-tile:hover {
    transform: translateY(-6px);
  }

  .venue-tile:hover::after {
    background: #c2a05b;
  }

  .venue-tile-cat {
    font-family: DINMediumCondensed, sans-serif;
    font-size: 0.82rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #7C5F25;
    margin: 0 0 8px;
  }

  .venue-tile h3 {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.45rem;
    text-transform: uppercase;
    color: #133922;
    margin: 0 0 10px;
    text-wrap: balance;
  }

  .venue-tile p {
    font-family: DINLight, sans-serif;
    font-size: 0.92rem;
    line-height: 1.5;
    color: #133922;
    margin: 0 auto;
    text-wrap: pretty;
  }

  /* Stories */
  .story-filter-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-bottom: 42px;
  }

  .story-filter-btn {
    background: transparent;
    border: 2px solid #c2a05b;
    color: #133922;
    padding: 10px 22px;
    font-family: DINBoldCondensed, sans-serif;
    font-size: 0.95rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.25s ease;
  }

  .story-filter-btn.active,
  .story-filter-btn:hover {
    background: #7C5F25;
    border-color: #7C5F25;
    color: #ffffff;
  }

  .story-card {
    background: #f2eee7;
    overflow: hidden;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.09);
    display: flex;
    flex-direction: column;
    text-align: center;
    transition: transform 0.35s ease;
  }

  .story-card:hover {
    transform: translateY(-8px);
  }

  .story-card-img {
    position: relative;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background: #152a16;
  }

  .story-card-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .story-year-pill {
    position: absolute;
    top: 12px;
    right: 12px;
    background: #152a16;
    color: #c2a05b;
    padding: 5px 12px;
    font-family: DINBoldCondensed, sans-serif;
    font-size: 0.9rem;
    letter-spacing: 0.08em;
  }

  .story-card-body {
    padding: 24px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 10px;
    flex: 1;
  }

  /* FAQ Accordion */
  .info-page .faq-accordion {
    max-width: 960px;
    margin: 0 auto;
    border-top: none;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .faq-row {
    background: #f2eee7;
    border: 2px solid #c2a05b;
    transition: border-color 0.25s ease;
  }

  .faq-row[data-open="true"] {
    border-color: #133922;
  }

  .faq-row-trigger {
    width: 100%;
    background: transparent;
    border: none;
    padding: 22px 26px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    text-align: center;
    cursor: pointer;
    color: #133922;
  }

  .faq-row-num {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.25rem;
    color: #7C5F25;
    flex-shrink: 0;
  }

  .faq-row-q {
    font-family: DINBoldCondensed, sans-serif;
    font-size: 1.38rem;
    line-height: 1.15;
    text-transform: uppercase;
    color: #133922;
    flex: 1;
    text-align: center;
    text-wrap: balance;
  }

  .faq-row-chevron {
    color: #7C5F25;
    transition: transform 0.28s ease;
    flex-shrink: 0;
  }

  .faq-row[data-open="true"] .faq-row-chevron {
    transform: rotate(180deg);
    color: #133922;
  }

  .faq-row-panel {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.3s ease;
  }

  .faq-row[data-open="true"] .faq-row-panel {
    grid-template-rows: 1fr;
  }

  .faq-row-panel-inner {
    overflow: hidden;
  }

  .faq-row-answer {
    padding: 0 32px 24px;
    max-width: 58ch;
    margin: 0 auto;
    font-family: DINLight, sans-serif;
    font-size: 1rem;
    line-height: 1.7;
    color: #133922;
    text-align: left;
    text-wrap: pretty;
  }

  .faq-concierge-banner {
    max-width: 960px;
    margin: 48px auto 0;
    background: #152a16;
    color: #ffffff;
    padding: 36px 32px;
    border-top: 4px solid #c2a05b;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 18px;
  }

  /* Outstation Coverage Chips */
  .coverage-chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin: 18px auto 26px;
  }

  .coverage-chip {
    background: #152a16;
    color: #c2a05b;
    padding: 8px 16px;
    font-family: DINBoldCondensed, sans-serif;
    font-size: 0.95rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .legal-tabs {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    margin-bottom: 36px;
    padding-bottom: 20px;
    border-bottom: 2px solid #c2a05b;
  }

  .legal-tab {
    padding: 10px 18px;
    border: 1.5px solid #133922;
    color: #133922;
    text-decoration: none;
    font-family: DINBoldCondensed, sans-serif;
    font-size: 0.92rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    transition: all 0.25s ease;
  }

  .legal-tab.active,
  .legal-tab:hover {
    background: #133922;
    color: #c2a05b;
  }

  .sitemap-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 28px;
  }

  .sitemap-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  .sitemap-list a {
    color: #133922;
    text-decoration: none;
    font-family: DINRegular, sans-serif;
    font-size: 0.98rem;
    border-bottom: 1px solid rgba(194, 160, 91, 0.4);
    padding-bottom: 4px;
    transition: color 0.2s ease;
  }

  .sitemap-list a:hover {
    color: #7C5F25;
  }

  .info-contact-cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  @media (max-width: 1024px) {
    .info-stats-grid,
    .venue-partner-grid,
    .info-grid-3,
    .info-contact-cards,
    .sitemap-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .info-split,
    .info-grid-2 {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 767px) {
    .info-hero {
      padding: 135px 0 60px;
    }

    .info-container {
      width: min(100% - 30px, 1280px);
    }

    .info-hero h1 {
      font-size: 3rem;
      letter-spacing: 0.16rem;
    }

    .info-band {
      padding: 56px 0;
    }

    .info-band-title {
      font-size: 2.3rem;
      letter-spacing: 0.12rem;
    }

    .info-stats-grid,
    .venue-partner-grid,
    .info-grid-3,
    .info-contact-cards,
    .sitemap-grid {
      grid-template-columns: 1fr;
    }

    .info-milestone-row {
      grid-template-columns: 1fr;
      gap: 6px;
    }

    .faq-row-trigger {
      padding: 18px;
    }

    .faq-row-answer {
      padding: 0 18px 20px 18px;
    }
  }
`,x=({eyebrow:n,title:i,lead:r})=>e.jsx("section",{className:"info-hero",children:e.jsxs("div",{className:"info-container",children:[e.jsx("p",{className:"info-eyebrow",children:n}),e.jsx("h1",{children:i}),e.jsx("p",{className:"info-hero-lead",children:D(r)})]})}),Q=[{year:"2002",title:"Founded on Kanke Road, Ranchi",detail:"Established with two ceremonial sedans dedicated exclusively to Ranchi family weddings, temple muhurats, and dignified hotel departures."},{year:"2011",title:"Preferred Partner Across Ranchi Hotels",detail:"Formalised staging protocols with Chanakya BNR Hotel, Radisson Blu Ranchi, and Hotel Capitol Hill to guarantee smooth portico arrivals."},{year:"2018",title:"Heritage Vintage Restoration Wing",detail:"Introduced flatbed-staged classics led by the 1934 Crimson & Silver Open-Top Tourer for grand open-air Ranchi baraat entries."},{year:"2026",title:"1,400+ Royal Baraats & Vidaais",detail:"Operating Jharkhand’s curated fleet of 5 signature luxury and vintage wedding cars with dedicated standby backup protection on peak lagan dates."}],ne=()=>{const n=h();return e.jsxs("main",{ref:n,className:"info-page",children:[e.jsx("style",{children:g}),e.jsx(x,{eyebrow:`EST. ${u.since} · RANCHI, JHARKHAND`,title:"ABOUT OUR HERITAGE",lead:u.summary}),e.jsx("section",{className:"info-band sand",children:e.jsx("div",{className:"info-container",children:e.jsxs("div",{className:"info-stats-grid",children:[e.jsxs("div",{className:"info-stat-card",children:[e.jsx("p",{className:"info-stat-num",children:"2002"}),e.jsx("p",{className:"info-stat-label",children:"Serving Ranchi Since"})]}),e.jsxs("div",{className:"info-stat-card",children:[e.jsx("p",{className:"info-stat-num",children:"1,400+"}),e.jsx("p",{className:"info-stat-label",children:"Royal Baraats & Vidaais"})]}),e.jsxs("div",{className:"info-stat-card",children:[e.jsx("p",{className:"info-stat-num",children:"30–45 MIN"}),e.jsx("p",{className:"info-stat-label",children:"Early Muhurat Arrival"})]}),e.jsxs("div",{className:"info-stat-card",children:[e.jsx("p",{className:"info-stat-num",children:"5"}),e.jsx("p",{className:"info-stat-label",children:"Luxury & Vintage Icons"})]})]})})}),e.jsx("section",{className:"info-band grey",children:e.jsxs("div",{className:"info-container info-split",children:[e.jsx("div",{className:"info-image-frame mg-slide-left",children:e.jsx("img",{src:"/weddingrental/showcase/mercedes-e-class-white.webp",alt:"Polar White Mercedes-Benz E-Class flagship staged in Ranchi"})}),e.jsxs("div",{className:"info-split-copy mg-slide-right",children:[e.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:u.title}),e.jsx("h2",{className:"info-band-title",children:"RANCHI'S WEDDING TRANSPORT ATELIER"}),e.jsx("p",{className:"info-copy",children:s(`Across ${u.venues.join(", ")}, our chauffeurs know every portico clearance, baraat turn radius, and peak-season traffic bypass. We operate exclusively as a chauffeur-driven ceremonial house — never self-drive rentals or aggregator hand-offs.`)}),e.jsxs("p",{className:"info-copy",children:[e.jsxs("strong",{children:[C.title,":"]})," ",s(C.description)]}),e.jsxs("div",{className:"info-cta-row",children:[e.jsxs(o,{to:"/fleet",className:"button stroke gold w250",children:["EXPLORE THE FLEET",e.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]}),e.jsxs(o,{to:"/faq",className:"button stroke gold w200",children:["READ POLICIES",e.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})]})}),e.jsx("section",{className:"info-band sand",children:e.jsxs("div",{className:"info-container",children:[e.jsx("h2",{className:"info-band-title",children:"CHAUFFEUR & PROTOCOL STANDARDS"}),e.jsxs("p",{className:"info-band-sub",children:["Strictly Chauffeur-Driven ·"," ",e.jsx("span",{style:{whiteSpace:"nowrap"},children:"White-Glove"})," Ceremonial Dress Code"]}),e.jsxs("div",{className:"info-grid-3",children:[e.jsxs("article",{className:"info-card mg-slide-left",children:[e.jsx(M,{size:28,color:"#7C5F25","aria-hidden":"true"}),e.jsx("h3",{children:"Modern Luxury Livery"}),e.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:s("Chauffeurs assigned to the Mercedes-Benz E-Class, Audi A3 Cabriolet, Honda Civic, and Toyota Innova Crysta arrive in tailored dark suits, crisp white shirts, and white gloves for door & umbrella protocol.")})]}),e.jsxs("article",{className:"info-card mg-slide-right",children:[e.jsx(F,{size:28,color:"#7C5F25","aria-hidden":"true"}),e.jsx("h3",{children:"Vintage Concours Attire"}),e.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:s("Heritage models including the 1934 Crimson & Silver Open-Top Tourer are piloted by concours chauffeurs in classic ceremonial attire or traditional turbaned livery on request, paired with a mechanical attendant.")})]}),e.jsxs("article",{className:"info-card mg-slide-left",children:[e.jsx(O,{size:28,color:"#7C5F25","aria-hidden":"true"}),e.jsx("h3",{children:"Standby Backup Guarantee"}),e.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:s("During busy November–February and April–May lagan nights, a pre-detailed standby luxury vehicle remains on call at our Kanke Road hub so your muhurat never slips.")})]})]})]})}),e.jsx("section",{className:"info-band grey",children:e.jsxs("div",{className:"info-container",children:[e.jsx("h2",{className:"info-band-title",children:"OUR JOURNEY"}),e.jsx("p",{className:"info-band-sub",children:"Two Decades of Royal Arrivals Across Jharkhand"}),e.jsx("div",{children:Q.map((i,r)=>e.jsxs("div",{className:`info-milestone-row ${r%2===0?"mg-slide-left":"mg-slide-right"}`,children:[e.jsx("div",{className:"info-milestone-year",children:i.year}),e.jsxs("div",{children:[e.jsx("h3",{className:"info-milestone-title",children:i.title}),e.jsx("p",{className:"info-copy",style:{margin:0},children:s(i.detail)})]})]},i.year))})]})}),e.jsx(f,{id:"about-inquiry"}),e.jsx(p,{})]})},J=[{name:"THE WHITE EXECUTIVE CONVOY",tier:"FLAGSHIP + 2 FAMILY ESCORTS",rate:36e3,composition:"White Mercedes-Benz E-Class lead + White Honda Civic & Toyota Innova Crysta escorts",highlights:["Matching ivory phalaenopsis orchid & silk ribbon styling","Dedicated route pilot & 30–45 min early venue staging","Synchronized portico entrance at Chanakya BNR or Radisson Blu"]},{name:"ROYAL FAMILY ESCORT TRIO",tier:"VIP GUEST & ELDER SUITE",rate:39e3,composition:"3x Super White Toyota Innova Crysta 2.4 Z synchronized family & airport fleet",highlights:["Coordinated colour-matched jasmine garlands across every vehicle","Plush 2nd-row captain chairs for parents, elders & heavy bridal attire","Flexible extra-hour standby buffer for late-night vidaais"]},{name:"CRIMSON HERITAGE & AC VIDAAI",tier:"HERITAGE BARAAT + AC VIDAAI",rate:112e3,composition:"1934 Crimson & Silver Open-Top Tourer + White Mercedes-Benz E-Class (AC)",highlights:["Open-top 1930s roadster drama for the evening baraat procession","Whisper-quiet air-conditioned E-Class waiting for late-night vidaai","Flatbed staging & dedicated mechanical attendant included locally"]},{name:"RED-CARPET CONVERTIBLE DUO",tier:"OPEN-TOP CINEMA & FAMILY",rate:62e3,composition:"Audi A3 Cabriolet (Misano Red) + White Mercedes-Benz E-Class family escort",highlights:["18-second power soft top for open-air groom & couple portraits","Show-wax ceramic detailing ahead of evening venue spotlights","Optional minimal unadorned finish for cinematic wedding films"]}],re=()=>{const n=h();return e.jsxs("main",{ref:n,className:"info-page",children:[e.jsx("style",{children:g}),e.jsx(x,{eyebrow:"MULTI-CAR PROCESSIONS & PAINT-SAFE FLORALS",title:"CONVOY & DECOR",lead:"Coordinated baraat escorts, groom-and-family sedan fleets, and bespoke bridal floral dressing crafted safely for mirror-finish luxury and vintage lacquer."}),e.jsx("section",{className:"info-band sand",children:e.jsxs("div",{className:"info-container",children:[e.jsx("h2",{className:"info-band-title",children:"BARAAT & FAMILY CONVOY TIERS"}),e.jsx("p",{className:"info-band-sub",children:"Synchronized Multi-Car Arrivals Across Ranchi"}),e.jsx("div",{className:"info-grid-2",children:J.map((i,r)=>e.jsxs("article",{className:`info-card ${r%2===0?"mg-slide-left":"mg-slide-right"}`,children:[e.jsx("p",{className:"info-card-meta",children:i.tier}),e.jsx("h3",{children:i.name}),e.jsxs("p",{className:"info-card-rate",children:["Starting ",K(i.rate)]}),e.jsx("p",{className:"info-copy",style:{margin:0},children:s(i.composition)}),e.jsx("ul",{className:"info-checklist",children:i.highlights.map(l=>e.jsxs("li",{children:[e.jsx(j,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),e.jsx("span",{children:s(l)})]},l))}),e.jsx("div",{className:"info-cta-row",style:{marginTop:18},children:e.jsxs("a",{href:T(i.name),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",children:["CHECK CONVOY AVAILABILITY",e.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]},i.name))})]})}),e.jsx("section",{className:"info-band grey",children:e.jsxs("div",{className:"info-container",children:[e.jsx("h2",{className:"info-band-title",children:"PAINT-SAFE BRIDAL FLORAL & RIBBON POLICY"}),e.jsx("p",{className:"info-band-sub",children:"Included Styling & Outside Florist Guidelines"}),e.jsxs("div",{className:"info-grid-2",children:[e.jsxs("div",{className:"info-card mg-slide-left",children:[e.jsx(V,{size:28,color:"#7C5F25","aria-hidden":"true"}),e.jsx("h3",{children:"Permitted & Recommended"}),e.jsxs("ul",{className:"info-checklist",children:[e.jsxs("li",{children:[e.jsx(j,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),e.jsx("span",{children:s("Soft cotton, organza, or satin ribbons tied around mirrors and handles")})]}),e.jsxs("li",{children:[e.jsx(j,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),e.jsx("span",{children:s("Padded florist foam collars and paint-safe suction cups on modern clearcoats")})]}),e.jsxs("li",{children:[e.jsx(j,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),e.jsx("span",{children:s("Colour-matched orchids, ivory roses, tuberose, jasmine, and marigold strands")})]}),e.jsxs("li",{children:[e.jsx(j,{size:16,color:"#7C5F25",style:{flexShrink:0,marginTop:3}}),e.jsx("span",{children:s("Outside wedding florists welcome at zero extra surcharge with prior coordination")})]})]})]}),e.jsxs("div",{className:"info-card mg-slide-right",style:{borderTopColor:"#133922"},children:[e.jsx(O,{size:28,color:"#133922","aria-hidden":"true"}),e.jsx("h3",{children:"Strictly Prohibited on Fleet Paint"}),e.jsxs("ul",{className:"info-checklist",children:[e.jsxs("li",{children:[e.jsx(b,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),e.jsx("span",{children:s("No cellophane tape, double-sided industrial tape, or adhesive glue on bonnets")})]}),e.jsxs("li",{children:[e.jsx(b,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),e.jsx("span",{children:s("No bare metal wire, staples, or abrasive zip-ties on chrome or vintage lacquer")})]}),e.jsxs("li",{children:[e.jsx(b,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),e.jsx("span",{children:s("No wet dye-bleeding garlands or synthetic colour powders near open interiors")})]}),e.jsxs("li",{children:[e.jsx(b,{size:16,color:"#133922",style:{flexShrink:0,marginTop:3}}),e.jsx("span",{children:s("No heavy structural props mounted directly on heritage brass lamps or roofs")})]})]})]})]})]})}),e.jsx(f,{id:"convoy-inquiry"}),e.jsx(p,{})]})},X=[{title:"BARAAT ARRIVAL",subtitle:"6–8 HRS · OPEN-TOP & CONVERTIBLE",description:"Staged 30–45 minutes before the band starts. Ideal for the 1934 Crimson & Silver Open-Top Tourer or Misano Red Audi A3 Cabriolet with route-pilot pacing.",recommended:"1934 Open-Top Tourer · Audi A3 Cabriolet"},{title:"VIDAAI & DEPARTURE",subtitle:"8 HRS · ACOUSTIC COMFORT",description:"Plush leather seating and whisper-quiet air conditioning for emotional late-night departures, tailored to heavy bridal lehengas and calm highway drives.",recommended:"Mercedes-Benz E-Class · Honda Civic"},{title:"GRAND RECEPTION",subtitle:"8 HRS / 80 KM · PORTICO PROTOCOL",description:"Chandelier-ready metallic finishes, white-glove umbrella escort, and coordinated family arrival timing at Chanakya BNR, Radisson Blu, and Capitol Hill.",recommended:"Mercedes-Benz E-Class · Toyota Innova Crysta"},{title:"PRE-WEDDING SHOOTS",subtitle:"HALF-DAY & GOLDEN HOUR",description:'Curated vintage and convertible silhouettes staged at Kanke Dam, Patratu Valley hairpins, and heritage estates with custom "Just Married" brass plates.',recommended:"Audi A3 Cabriolet · 1934 Open-Top Tourer"}],te=()=>{const n=h();return e.jsxs("main",{ref:n,className:"info-page",children:[e.jsx("style",{children:g}),e.jsx(x,{eyebrow:"RANCHI CITY & OUTSTATION JHARKHAND",title:"BARAAT & EVENTS",lead:"Dedicated wedding-day transport packages across Baraat entries, serene Vidaais, grand receptions, and golden-hour pre-wedding shoots."}),e.jsx("section",{className:"info-band sand",children:e.jsxs("div",{className:"info-container",children:[e.jsx("h2",{className:"info-band-title",children:"CEREMONY PACKAGES"}),e.jsx("p",{className:"info-band-sub",children:"Tailored Duration, Decor & Chauffeur Etiquette"}),e.jsx("div",{className:"info-grid-2",children:X.map((i,r)=>e.jsxs("article",{className:`info-card ${r%2===0?"mg-slide-left":"mg-slide-right"}`,children:[e.jsx("p",{className:"info-card-meta",children:i.subtitle}),e.jsx("h3",{children:i.title}),e.jsx("p",{className:"info-copy info-prose",style:{margin:0},children:D(i.description)}),e.jsxs("p",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1rem",letterSpacing:"0.06em",color:"#133922",margin:"8px 0 0",textTransform:"uppercase"},children:["Recommended: ",e.jsx("span",{style:{color:"#7C5F25"},children:i.recommended})]})]},i.title))})]})}),e.jsx("section",{className:"info-band grey",children:e.jsxs("div",{className:"info-container info-split",children:[e.jsxs("div",{className:"info-split-copy mg-slide-left",children:[e.jsx("p",{className:"info-band-sub",style:{marginBottom:12},children:"PRIMARY & OUTSTATION COVERAGE"}),e.jsx("h2",{className:"info-band-title",children:"SERVING ALL JHARKHAND"}),e.jsx("p",{className:"info-copy",children:s(v.terms)}),e.jsxs("div",{className:"coverage-chips",children:[e.jsxs("span",{className:"coverage-chip",children:[v.primary," (Base)"]}),v.outstation.map(i=>e.jsx("span",{className:"coverage-chip",children:i},i))]}),e.jsxs(o,{to:"/fleet",className:"button stroke gold w250",children:["BROWSE ALL VEHICLES",e.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]}),e.jsx("div",{className:"info-image-frame mg-slide-right",children:e.jsx("img",{src:"/weddingrental/showcase/toyota-innova-crysta-white.webp",alt:"White Toyota Innova Crysta staged for destination Jharkhand wedding"})})]})}),e.jsx("section",{className:"info-band sand",children:e.jsxs("div",{className:"info-container",children:[e.jsx("h2",{className:"info-band-title",children:"KEY BOOKING QUESTIONS"}),e.jsx("p",{className:"info-band-sub",children:"Quick Policy Preview Before You Reserve"}),e.jsx("div",{className:"info-grid-3",children:N.slice(0,3).map((i,r)=>e.jsxs("article",{className:`info-card ${r%2===0?"mg-slide-left":"mg-slide-right"}`,children:[e.jsx("h3",{children:i.question}),e.jsx("p",{className:"info-copy info-prose",style:{margin:0,fontSize:"0.94rem"},children:s(i.answer)})]},i.id))}),e.jsx("div",{className:"info-cta-row",style:{marginTop:40},children:e.jsxs(o,{to:"/faq",className:"button stroke gold w250",children:["VIEW ALL 6 FAQS",e.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),e.jsx(f,{id:"events-inquiry"}),e.jsx(p,{})]})},oe=()=>{const n=h();return e.jsxs("main",{ref:n,className:"info-page",children:[e.jsx("style",{children:g}),e.jsx(x,{eyebrow:"12 TRUSTED RANCHI VENUES & SERVICE DIVISIONS",title:"VENUES & PARTNERS",lead:"Coordinated portico access, baraat staging, floral styling, and standby vehicle support across Ranchi’s finest wedding destinations."}),e.jsx("section",{className:"info-band sand",children:e.jsxs("div",{className:"info-container",children:[e.jsx("h2",{className:"info-band-title",children:"RANCHI HOSPITALITY & ATELIER NETWORK"}),e.jsxs("p",{className:"info-band-sub",children:[u.title," · ",u.weddingsServed]}),e.jsx("div",{className:"venue-partner-grid",children:H.map((i,r)=>e.jsx("article",{className:`venue-tile ${r%2===0?"mg-slide-left":"mg-slide-right"}`,children:e.jsxs("div",{children:[e.jsx("p",{className:"venue-tile-cat",children:i.category}),e.jsx("h3",{children:i.name}),e.jsx("p",{children:s(i.description)})]})},i.slug))}),e.jsx("div",{className:"info-cta-row",style:{marginTop:52},children:e.jsxs(o,{to:"/fleet",className:"button stroke gold w250",children:["VIEW MATCHING FLEET",e.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})})]})}),e.jsx(f,{id:"venues-inquiry"}),e.jsx(p,{})]})},le=()=>{const[n,i]=y.useState("all"),r=h(n),l=y.useMemo(()=>Array.from(new Set(w.map(t=>t.year))).sort((t,m)=>Number(m)-Number(t)),[]),d=y.useMemo(()=>n==="all"?w:w.filter(a=>a.year===n),[n]);return e.jsxs("main",{ref:r,className:"info-page",children:[e.jsx("style",{children:g}),e.jsx(x,{eyebrow:"REAL RANCHI WEDDING DISPATCHES",title:"STORIES",lead:"Highlights from baraat processions, Chanakya BNR receptions, and Patratu Valley shoots driven by our chauffeur team."}),e.jsx("section",{className:"info-band sand",children:e.jsxs("div",{className:"info-container",children:[e.jsxs("div",{className:"story-filter-row",role:"group","aria-label":"Filter stories by year",children:[e.jsx("button",{type:"button",className:`story-filter-btn ${n==="all"?"active":""}`,onClick:()=>i("all"),children:"All Years"}),l.map(a=>e.jsx("button",{type:"button",className:`story-filter-btn ${n===a?"active":""}`,onClick:()=>i(a),children:a},a))]}),e.jsx("div",{className:"info-grid-3",children:d.map((a,t)=>e.jsxs("article",{className:`story-card ${t%2===0?"mg-slide-left":"mg-slide-right"}`,children:[e.jsxs("div",{className:"story-card-img",children:[e.jsx("img",{src:a.image,alt:`${a.title} — ${a.venue}`}),e.jsx("span",{className:"story-year-pill",children:a.year})]}),e.jsxs("div",{className:"story-card-body",children:[e.jsxs("p",{className:"info-card-meta",children:[e.jsx(W,{size:13,style:{verticalAlign:"middle",marginRight:6}}),a.venue]}),e.jsx("h3",{style:{fontFamily:"DINBoldCondensed, sans-serif",fontSize:"1.5rem",textTransform:"uppercase",color:"#133922",margin:0,textWrap:"balance"},children:a.title}),e.jsx("p",{style:{fontFamily:"DINMediumCondensed, sans-serif",fontSize:"0.92rem",letterSpacing:"0.08em",textTransform:"uppercase",color:"#7C5F25",margin:0},children:a.carName}),e.jsx("p",{className:"info-copy info-prose",style:{margin:"6px 0 0",fontSize:"0.94rem"},children:s(a.excerpt)})]})]},a.id))})]})}),e.jsx(f,{id:"stories-inquiry"}),e.jsx(p,{})]})},ce=()=>{var d;const[n,i]=y.useState(((d=N[0])==null?void 0:d.id)??null),r=h(),l=a=>{i(t=>t===a?null:a)};return e.jsxs("main",{ref:r,className:"info-page",children:[e.jsx("style",{children:g}),e.jsx(x,{eyebrow:"TRANSPARENT RANCHI POLICIES",title:"FREQUENTLY ASKED QUESTIONS",lead:"Everything you need to know about lagan booking deposits, baraat delays, paint-safe floral rules, rescheduling, chauffeur attire, and vintage car practicalities."}),e.jsx("section",{className:"info-band sand",children:e.jsxs("div",{className:"info-container",children:[e.jsx("div",{className:"faq-accordion",role:"list",children:N.map((a,t)=>{const m=n===a.id,A=`faq-panel-${a.id}`,R=`faq-trigger-${a.id}`;return e.jsxs("div",{className:`faq-row ${t%2===0?"mg-slide-left":"mg-slide-right"}`,"data-open":m?"true":"false",role:"listitem",children:[e.jsxs("button",{id:R,type:"button",className:"faq-row-trigger","aria-expanded":m,"aria-controls":A,onClick:()=>l(a.id),children:[e.jsx("span",{className:"faq-row-num",children:String(t+1).padStart(2,"0")}),e.jsx("span",{className:"faq-row-q",children:a.question}),e.jsx($,{size:22,className:"faq-row-chevron","aria-hidden":"true"})]}),e.jsx("div",{id:A,role:"region","aria-labelledby":R,className:"faq-row-panel",children:e.jsx("div",{className:"faq-row-panel-inner",children:e.jsx("p",{className:"faq-row-answer",children:s(a.answer)})})})]},a.id)})}),e.jsxs("div",{className:"faq-concierge-banner mg-slide-left",children:[e.jsxs("div",{children:[e.jsxs("p",{className:"info-card-meta",style:{marginBottom:6},children:[e.jsx(U,{size:13,style:{verticalAlign:"middle",marginRight:6}}),"STILL HAVE A QUESTION?"]}),e.jsx("p",{className:"info-copy",style:{color:"#ffffff",margin:"0 auto"},children:s("Speak directly with our Ranchi wedding concierge for custom route quotes or peak lagan availability.")})]}),e.jsxs("a",{href:T("Royal Wedding Fleet"),target:"_blank",rel:"noopener noreferrer",className:"button stroke gold",children:[e.jsx(q,{size:16,style:{verticalAlign:"middle",marginRight:8}}),"WHATSAPP CONCIERGE",e.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]})}),e.jsx(f,{id:"faq-inquiry"}),e.jsx(p,{})]})},de=()=>{const n=h();return e.jsxs("main",{ref:n,className:"info-page",children:[e.jsx("style",{children:g}),e.jsx(x,{eyebrow:"KANKE ROAD SHOWROOM & 24/7 LAGAN DISPATCH",title:"CONTACT US",lead:"Visit our Ranchi showroom by appointment to inspect luxury interiors and vintage coachwork, or message our concierge instantly for wedding-date availability."}),e.jsx("section",{className:"info-band sand",children:e.jsx("div",{className:"info-container",children:e.jsxs("div",{className:"info-contact-cards",children:[e.jsxs("div",{className:"info-card mg-slide-left",children:[e.jsx(P,{size:26,color:"#7C5F25","aria-hidden":"true"}),e.jsx("h3",{children:"Showroom Address"}),e.jsxs("p",{className:"info-copy",style:{margin:0},children:[c.company,e.jsx("br",{}),c.address,e.jsx("br",{}),s(c.regNote)]})]}),e.jsxs("div",{className:"info-card mg-slide-right",children:[e.jsx(z,{size:26,color:"#7C5F25","aria-hidden":"true"}),e.jsx("h3",{children:"Direct Concierge"}),e.jsxs("p",{className:"info-copy",style:{margin:0},children:[e.jsx("a",{href:c.phoneHref,style:{color:"#133922",fontWeight:600},children:c.phone}),e.jsx("br",{}),e.jsx(L,{size:14,style:{verticalAlign:"middle",marginRight:6}}),e.jsx("a",{href:`mailto:${c.email}`,style:{color:"#133922"},children:c.email})]})]}),e.jsxs("div",{className:"info-card mg-slide-left",children:[e.jsx(k,{size:26,color:"#7C5F25","aria-hidden":"true"}),e.jsx("h3",{children:"Opening Hours"}),e.jsxs("p",{className:"info-copy",style:{margin:0},children:[c.hoursWeekday,e.jsx("br",{}),c.hoursPeak,e.jsx("br",{}),s(c.hoursNote)]})]})]})})}),e.jsx(f,{id:"contact-form"}),e.jsx(p,{})]})},E=[{slug:"privacy",label:"Privacy Policy"},{slug:"consent",label:"Inquiry Consent"},{slug:"terms",label:"Terms & Policies"},{slug:"sitemap",label:"Sitemap"},{slug:"hours",label:"Opening Hours"}],me=()=>{const{slug:n="terms"}=B(),i=E.some(a=>a.slug===n)?n:"terms",r=h(i),d={privacy:{eyebrow:"DATA PROTECTION & DISCRETION",title:"PRIVACY POLICY",lead:"How Wedding Car Rental Ranchi safeguards your family contact details, event venues, and wedding schedules."},consent:{eyebrow:"COMMUNICATION CONSENT",title:"INQUIRY CONSENT",lead:"Clear permissions regarding phone calls, WhatsApp quotes, and follow-up messages for your booking request."},terms:{eyebrow:"BOOKING & FLEET STANDARDS",title:"TERMS & POLICIES",lead:"Deposit terms, overtime grace periods, paint-safe floral guidelines, cancellation windows, and vintage transport rules."},sitemap:{eyebrow:"SITE DIRECTORY",title:"SITEMAP",lead:"Complete index of pages, luxury flagships, heritage vintage icons, and policy resources."},hours:{eyebrow:"SHOWROOM & DISPATCH SCHEDULE",title:"OPENING HOURS",lead:"Kanke Road viewing hours and 24/7 peak lagan chauffeur dispatch availability across Ranchi and Jharkhand."}}[i];return e.jsxs("main",{ref:r,className:"info-page",children:[e.jsx("style",{children:g}),e.jsx(x,{eyebrow:d.eyebrow,title:d.title,lead:d.lead}),e.jsx("section",{className:"info-band sand",children:e.jsxs("div",{className:"info-container",children:[e.jsx("nav",{className:"legal-tabs","aria-label":"Legal and information sections",children:E.map(a=>e.jsx(o,{to:`/legal/${a.slug}`,className:`legal-tab ${i===a.slug?"active":""}`,children:a.label},a.slug))}),i==="privacy"&&e.jsxs("div",{className:"info-card mg-slide-left",children:[e.jsx("h3",{children:"Client Privacy & Discretion"}),e.jsx("p",{className:"info-copy info-prose",children:s("We collect only the information required to confirm vehicle availability and stage your wedding arrival — typically your wedding date, pickup venue/area, preferred vehicle, and phone or WhatsApp number.")}),e.jsx("p",{className:"info-copy info-prose",children:s("Family addresses, guest itineraries, and event photography are never sold or shared with third-party marketers. Client event photos are published in our gallery solely with explicit couple or family approval.")}),e.jsxs("p",{className:"info-copy info-prose",style:{margin:"0 auto"},children:["To request deletion of your inquiry record, email"," ",e.jsx("a",{href:`mailto:${c.email}`,style:{color:"#7C5F25"},children:c.email}),"."]})]}),i==="consent"&&e.jsxs("div",{className:"info-card mg-slide-right",children:[e.jsx("h3",{children:"Inquiry & WhatsApp Consent"}),e.jsx("p",{className:"info-copy info-prose",children:s("By submitting the availability form or clicking a WhatsApp reservation link, you consent to Wedding Car Rental Ranchi contacting you regarding vehicle availability, package quotes, floral styling coordination, and dispatch timing for your stated event date.")}),e.jsx("p",{className:"info-copy info-prose",style:{margin:"0 auto"},children:s("We do not send automated promotional spam. You may withdraw consent at any time by replying STOP on WhatsApp or emailing our Kanke Road concierge desk.")})]}),i==="terms"&&e.jsx("div",{className:"info-grid-2",children:N.map((a,t)=>e.jsxs("article",{className:`info-card ${t%2===0?"mg-slide-left":"mg-slide-right"}`,children:[e.jsx("h3",{children:a.question}),e.jsx("p",{className:"info-copy info-prose",style:{margin:0,fontSize:"0.96rem"},children:s(a.answer)})]},a.id))}),i==="hours"&&e.jsxs("div",{className:"info-grid-2",children:[e.jsxs("div",{className:"info-card mg-slide-left",children:[e.jsx(k,{size:26,color:"#7C5F25","aria-hidden":"true"}),e.jsx("h3",{children:"Showroom Viewing & Bookings"}),e.jsxs("p",{className:"info-copy",style:{margin:0},children:[c.hoursWeekday,e.jsx("br",{}),s(c.hoursNote)]})]}),e.jsxs("div",{className:"info-card mg-slide-right",children:[e.jsx(Y,{size:26,color:"#7C5F25","aria-hidden":"true"}),e.jsx("h3",{children:"Chauffeur Dispatch Window"}),e.jsxs("p",{className:"info-copy",style:{margin:0},children:[c.hoursPeak,e.jsx("br",{}),s(`${C.arrivalWindow} early staging ahead of scheduled muhurat times.`)]})]})]}),i==="sitemap"&&e.jsxs("div",{className:"sitemap-grid",children:[e.jsxs("div",{className:"info-card mg-slide-left",children:[e.jsx("h3",{children:"Core Pages"}),e.jsxs("ul",{className:"sitemap-list",children:[e.jsx("li",{children:e.jsx(o,{to:"/",children:"Home"})}),e.jsx("li",{children:e.jsx(o,{to:"/fleet",children:"All Wedding Fleet (12)"})}),e.jsx("li",{children:e.jsx(o,{to:"/vintage",children:"Heritage Vintage Fleet (6)"})}),e.jsx("li",{children:e.jsx(o,{to:"/convoy",children:"Convoy & Decor"})}),e.jsx("li",{children:e.jsx(o,{to:"/events",children:"Baraat & Events"})}),e.jsx("li",{children:e.jsx(o,{to:"/venues",children:"Venues & Partners"})}),e.jsx("li",{children:e.jsx(o,{to:"/stories",children:"Wedding Stories"})}),e.jsx("li",{children:e.jsx(o,{to:"/about",children:"About Our Heritage"})}),e.jsx("li",{children:e.jsx(o,{to:"/faq",children:"FAQ & Policies"})}),e.jsx("li",{children:e.jsx(o,{to:"/contact",children:"Contact Us"})})]})]}),e.jsxs("div",{className:"info-card mg-slide-right",children:[e.jsx("h3",{children:"Royal Luxury Fleet"}),e.jsx("ul",{className:"sitemap-list",children:I.filter(a=>a.category==="luxury").map(a=>e.jsx("li",{children:e.jsx(o,{to:`/car/${a.slug}`,children:a.name})},a.slug))})]}),e.jsxs("div",{className:"info-card mg-slide-left",children:[e.jsx("h3",{children:"Heritage Vintage Fleet"}),e.jsx("ul",{className:"sitemap-list",children:I.filter(a=>a.category==="vintage").map(a=>e.jsx("li",{children:e.jsx(o,{to:`/car/${a.slug}`,children:a.name})},a.slug))})]})]})]})}),e.jsx(f,{id:"legal-inquiry"}),e.jsx(p,{})]})};export{ne as AboutPage,de as ContactPage,re as ConvoyPage,te as EventsPage,ce as FaqPage,me as LegalPage,le as StoriesPage,oe as VenuesPage};
