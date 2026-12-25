import{c as k,A as N,j as e,S as D,X as O,C as M,F as B,a as U}from"./index-CvPcNAtT.js";import{d as V,b as d,L as G}from"./vendor-react-Ceb-Zf1M.js";/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],P=k("RotateCcw",$);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]],_=k("SlidersHorizontal",Y),S=["Open-Top Tourer","Mercedes-Benz","Audi","Honda","Toyota"];function I(l){const n=l.toLowerCase(),m=S.find(g=>n.includes(g.toLowerCase()));return m||l.replace(/^\d{4}\s+/,"").trim().split(" ")[0]||"Heritage"}const Q=(l,n)=>l==="luxury"||l==="vintage"||l==="all"?l:n,C=l=>l.trim().replace(/\s+(\S+)$/," $1");function W(l){const n=d.useRef(null);return d.useEffect(()=>{const m=n.current;if(!m)return;const o=Array.from(m.querySelectorAll(".mg-slide-left, .mg-slide-right"));if(o.length===0)return;if(typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof IntersectionObserver>"u"){o.forEach(c=>c.classList.add("is-visible"));return}const s=new IntersectionObserver(c=>{c.forEach(i=>{i.isIntersecting&&(i.target.classList.add("is-visible"),s.unobserve(i.target))})},{threshold:.12});return o.forEach(c=>{c.classList.contains("is-visible")||s.observe(c)}),()=>s.disconnect()},[l]),n}const J=({initialCategory:l="all"})=>{const[n,m]=V(),[o,g]=d.useState(()=>n.get("q")??""),[s,c]=d.useState(()=>Q(n.get("collection"),l)),[i,b]=d.useState(()=>n.get("brand")??"all"),[h,L]=d.useState("featured");d.useEffect(()=>{const t=n.get("collection");c(t==="luxury"||t==="vintage"||t==="all"?t:l)},[l,n]),d.useEffect(()=>{const t=n.get("brand");if(t!==null){const p=t.toLowerCase(),r=S.find(u=>u.toLowerCase()===p||u.toLowerCase().includes(p));b(r??t)}else b("all");const a=n.get("q");a!==null&&g(a)},[n]);const A=d.useMemo(()=>{const t=new Set;return N.forEach(a=>t.add(I(a.name))),Array.from(t).sort((a,p)=>a.localeCompare(p))},[]),y=t=>{const a=new URLSearchParams(n);t.q!==void 0&&(t.q.trim()?a.set("q",t.q.trim()):a.delete("q")),t.brand!==void 0&&(t.brand&&t.brand!=="all"?a.set("brand",t.brand):a.delete("brand")),t.collection!==void 0&&(t.collection!==l?a.set("collection",t.collection):a.delete("collection")),m(a,{replace:!0})},f=d.useMemo(()=>{const t=o.trim().toLowerCase(),p=[...N.filter(r=>{if(s!=="all"&&r.category!==s)return!1;if(i!=="all"){const x=I(r.name).toLowerCase(),R=i.toLowerCase();if(x!==R&&!x.includes(R))return!1}return t?[r.name,r.category,r.year,r.chauffeurTier,r.decorStyle,r.locationHub,r.coverage,r.badgeAccent,r.description,r.plateCode,...r.specs.map(x=>`${x.label} ${x.value}`),...r.highlights.flatMap(x=>[x.category,...x.items])].join(" ").toLowerCase().includes(t):!0})];return h==="rate-asc"?p.sort((r,u)=>r.baseRateInr-u.baseRateInr):h==="rate-desc"?p.sort((r,u)=>u.baseRateInr-r.baseRateInr):h==="year-desc"&&p.sort((r,u)=>Number(u.year)-Number(r.year)),p},[i,s,o,h]),w=d.useMemo(()=>f.filter(t=>t.category==="luxury"),[f]),j=d.useMemo(()=>f.filter(t=>t.category==="vintage"),[f]),T=o.trim().length>0||s!==l||i!=="all"||h!=="featured",z=s==="all"&&h==="featured"&&!o.trim()&&i==="all",E=()=>{g(""),c(l),b("all"),L("featured"),m({},{replace:!0})},F=l==="vintage"||s==="vintage"?"HERITAGE VINTAGE FLEET":s==="luxury"?"ROYAL LUXURY FLEET":"OUR WEDDING FLEET",H=l==="vintage"||s==="vintage"?"CENTENARY & CLASSIC COLLECTION · RANCHI":s==="luxury"?"MODERN CHAUFFEUR-DRIVEN FLAGSHIPS · RANCHI":"12 CHAUFFEUR-DRIVEN ROYAL & HERITAGE VEHICLES",q=W(`${s}-${i}-${h}-${o}-${f.length}`),v=t=>e.jsx("div",{className:"fleet-cards-grid",children:t.map(a=>e.jsx(U,{car:a},a.slug))});return e.jsxs("main",{ref:q,className:"fleet-page",children:[e.jsx("style",{children:`
        .fleet-page {
          background-color: #ebe7de;
          color: #133922;
          padding-top: 196px;
          min-height: 100vh;
          overflow-x: clip;
        }

        .fleet-inner {
          width: min(100% - 60px, 1340px);
          margin: 0 auto;
          overflow-x: clip;
        }

        .fleet-header {
          text-align: center;
          padding-bottom: 42px;
        }

        .fleet-eyebrow {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 1rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #7C5F25;
          margin: 0 auto 12px;
          text-align: center;
          text-wrap: balance;
        }

        .fleet-header h1 {
          font-family: DINCondensed, sans-serif;
          font-size: 5.3rem;
          line-height: 0.95em;
          letter-spacing: 0.3rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 auto;
          text-align: center;
          text-wrap: balance;
        }

        .fleet-lead {
          max-width: 680px;
          margin: 20px auto 0;
          font-family: DINLight, sans-serif;
          font-size: 1rem;
          line-height: 1.65;
          color: #133922;
          opacity: 0.88;
          text-align: center;
          text-wrap: pretty;
        }

        .search-filter-wrapper.fleet-filter-bar {
          border-top: 1px solid #133922;
          border-bottom: 1px solid #133922;
          background-color: transparent;
          display: flex;
          flex-flow: row wrap;
          align-items: stretch;
          margin-bottom: 24px;
        }

        .search-filter-wrapper.fleet-filter-bar .search-wrapper.fleet-search-box {
          display: flex;
          align-items: center;
          width: auto;
          flex: 1 1 320px;
          border-right: 1px solid #133922;
          padding-right: 12px;
        }

        .fleet-search-icon {
          width: 56px;
          height: 100%;
          min-height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #7C5F25;
          flex-shrink: 0;
        }

        .search-filter-wrapper.fleet-filter-bar .search-wrapper.fleet-search-box input.fleet-search-input {
          width: 100%;
          padding: 18px 8px;
          font-family: DINRegular, sans-serif;
          font-size: 1.15rem;
          text-transform: none;
          letter-spacing: 0;
          background: transparent;
          border: none;
          outline: none;
          color: #133922;
        }

        .fleet-search-input::placeholder {
          color: #7C5F25;
          opacity: 1;
          text-transform: none;
          letter-spacing: 0;
        }

        .search-filter-wrapper.fleet-filter-bar .search-wrapper.fleet-search-box button.fleet-clear-query {
          width: auto;
          background: none;
          border: none;
          color: #133922;
          cursor: pointer;
          padding: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .search-filter-wrapper.fleet-filter-bar .filter.fleet-filters-group {
          display: flex;
          flex-flow: row wrap;
          align-items: stretch;
          width: auto;
          padding: 0;
          gap: 0;
          flex: 1 1 460px;
        }

        .fleet-select-cell {
          flex: 1 1 140px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-right: 1px solid #133922;
        }

        .fleet-select-label {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.78rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #7C5F25;
          white-space: nowrap;
        }

        .fleet-select {
          width: 100%;
          background: transparent;
          border: none;
          outline: none;
          color: #133922;
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.05rem;
          letter-spacing: 0.04em;
          text-transform: none;
          cursor: pointer;
          padding: 4px 0;
        }

        .fleet-reset-btn {
          border: none;
          background: transparent;
          color: #133922;
          padding: 0 20px;
          min-height: 60px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: DINBoldCondensed, sans-serif;
          font-size: 0.9rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: color 0.25s ease, background-color 0.25s ease;
        }

        .fleet-reset-btn:hover {
          color: #ffffff;
          background-color: #133922;
        }

        .fleet-status-row {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 14px;
          margin-bottom: 42px;
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #133922;
        }

        .fleet-category-pills {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
        }

        .fleet-pill {
          background: transparent;
          border: 1.5px solid rgba(19, 57, 34, 0.3);
          color: #133922;
          padding: 8px 16px;
          font-family: DINBoldCondensed, sans-serif;
          font-size: 0.9rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .fleet-pill.active,
        .fleet-pill:hover {
          background: #133922;
          border-color: #133922;
          color: #c2a05b;
        }

        .fleet-group-section {
          margin-bottom: 64px;
        }

        .fleet-group-head {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 6px;
          border-bottom: 2px solid #c2a05b;
          padding-bottom: 14px;
          margin-bottom: 26px;
        }

        .fleet-group-head h2 {
          font-family: DINCondensed, sans-serif;
          font-size: 2.5rem;
          letter-spacing: 0.18rem;
          text-transform: uppercase;
          color: #133922;
          margin: 0 auto;
          text-wrap: balance;
        }

        .fleet-group-count {
          font-family: DINMediumCondensed, sans-serif;
          font-size: 0.95rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #7C5F25;
          white-space: nowrap;
        }

        .fleet-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .fleet-empty {
          text-align: center;
          padding: 80px 24px;
          background: #f2eee7;
          border: 1px solid rgba(194, 160, 91, 0.55);
          margin-bottom: 80px;
        }

        .fleet-empty h2 {
          font-family: DINCondensed, sans-serif;
          font-size: 2.5rem;
          letter-spacing: 0.15rem;
          margin: 0 auto 12px;
          color: #133922;
          text-wrap: balance;
        }

        .fleet-empty p {
          margin: 0 auto 28px;
          max-width: 600px;
          font-family: DINLight, sans-serif;
          color: #133922;
          text-wrap: pretty;
        }

        .fleet-note-strip {
          margin: 20px 0 88px;
          padding: 36px 32px;
          background: #dad6cc;
          border-top: 4px solid #c2a05b;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: 18px;
        }

        .fleet-note-strip h3 {
          font-family: DINBoldCondensed, sans-serif;
          font-size: 1.55rem;
          margin: 0 auto 8px;
          color: #133922;
          text-transform: uppercase;
          text-wrap: balance;
        }

        .fleet-note-strip p {
          margin: 0 auto;
          font-family: DINLight, sans-serif;
          font-size: 0.96rem;
          line-height: 1.6;
          color: #133922;
          max-width: 720px;
          text-wrap: pretty;
        }

        @media (max-width: 1100px) {
          .fleet-cards-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 900px) {
          .search-filter-wrapper.fleet-filter-bar .search-wrapper.fleet-search-box {
            border-right: none;
            border-bottom: 1px solid #133922;
            flex: 1 1 100%;
          }

          .fleet-select-cell {
            flex: 1 1 45%;
            border-bottom: 1px solid rgba(19, 57, 34, 0.25);
          }

          .fleet-reset-btn {
            flex: 1 1 100%;
            justify-content: center;
            min-height: 48px;
          }
        }

        @media (max-width: 1024px) {
          .fleet-page {
            padding-top: 144px;
          }
        }

        @media (max-width: 767px) {
          .fleet-page {
            padding-top: 144px;
          }

          .fleet-inner {
            width: min(100% - 30px, 1340px);
          }

          .fleet-header h1 {
            font-size: 3rem;
            letter-spacing: 0.18rem;
          }

          .fleet-cards-grid {
            grid-template-columns: 1fr;
          }

          .fleet-select-cell {
            flex: 1 1 100%;
            border-right: none;
          }

          .fleet-group-head {
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 4px;
          }

          .fleet-group-head h2 {
            font-size: 2rem;
          }
        }
      `}),e.jsxs("section",{className:"fleet-inner",children:[e.jsxs("header",{className:"fleet-header",children:[e.jsx("p",{className:"fleet-eyebrow",children:H}),e.jsx("h1",{children:F}),e.jsx("p",{className:"fleet-lead",children:C("Every vehicle arrives 30–45 minutes early in Ranchi with a uniformed chauffeur, fuel within city limits, and paint-safe fresh floral styling. Select any marque to view full package breakdown, convoy pairings, and real event gallery.")})]}),e.jsxs("div",{className:"search-filter-wrapper fleet-filter-bar",role:"search","aria-label":"Filter wedding fleet",children:[e.jsxs("div",{className:"search-wrapper fleet-search-box",children:[e.jsx("span",{className:"fleet-search-icon","aria-hidden":"true",children:e.jsx(D,{size:20,strokeWidth:2.2})}),e.jsx("input",{type:"text",className:"fleet-search-input",value:o,onChange:t=>{g(t.target.value),y({q:t.target.value})},placeholder:"Search model, marque, or feature...","aria-label":"Search model, marque, or feature"}),o&&e.jsx("button",{type:"button",className:"fleet-clear-query",onClick:()=>{g(""),y({q:""})},"aria-label":"Clear search query",children:e.jsx(O,{size:18})})]}),e.jsxs("div",{className:"filter fleet-filters-group",children:[e.jsxs("label",{className:"fleet-select-cell",children:[e.jsx("span",{className:"fleet-select-label",children:"Collection"}),e.jsxs("select",{className:"fleet-select",value:s,onChange:t=>{const a=t.target.value;c(a),y({collection:a})},children:[e.jsx("option",{value:"all",children:"All"}),e.jsx("option",{value:"luxury",children:"Royal Luxury"}),e.jsx("option",{value:"vintage",children:"Heritage Vintage"})]})]}),e.jsxs("label",{className:"fleet-select-cell",children:[e.jsx("span",{className:"fleet-select-label",children:"Brand"}),e.jsxs("select",{className:"fleet-select",value:i,onChange:t=>{b(t.target.value),y({brand:t.target.value})},children:[e.jsx("option",{value:"all",children:"All Marques"}),A.map(t=>e.jsx("option",{value:t,children:t},t))]})]}),e.jsxs("label",{className:"fleet-select-cell",children:[e.jsx("span",{className:"fleet-select-label",children:"Sort"}),e.jsxs("select",{className:"fleet-select",value:h,onChange:t=>L(t.target.value),children:[e.jsx("option",{value:"featured",children:"Featured"}),e.jsx("option",{value:"rate-asc",children:"Rate: Low to High"}),e.jsx("option",{value:"rate-desc",children:"Rate: High to Low"}),e.jsx("option",{value:"year-desc",children:"Year"})]})]}),e.jsxs("button",{type:"button",className:"filter-reset fleet-reset-btn",onClick:E,"aria-label":"Reset all filters",title:"Reset filters",children:[e.jsx(P,{size:16,"aria-hidden":"true"}),e.jsx("span",{children:"Reset"})]})]})]}),e.jsxs("div",{className:"fleet-status-row",children:[e.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:10},children:[e.jsx(_,{size:16,color:"#7C5F25","aria-hidden":"true"}),e.jsxs("span",{children:["Showing ",f.length," of ",N.length," vehicles",i!=="all"?` · ${i}`:""]})]}),e.jsx("div",{className:"fleet-category-pills",role:"group","aria-label":"Quick collection switcher",children:[{id:"all",label:"All (12)"},{id:"luxury",label:"Royal Luxury (6)"},{id:"vintage",label:"Heritage Vintage (6)"}].map(t=>e.jsx("button",{type:"button",className:`fleet-pill ${s===t.id?"active":""}`,onClick:()=>{c(t.id),y({collection:t.id})},children:t.label},t.id))})]}),f.length===0?e.jsxs("div",{className:"fleet-empty",children:[e.jsx("h2",{children:"NO MATCHING VEHICLES"}),e.jsx("p",{children:C("Try clearing your marque filter or searching for a broader feature like “V12”, “Patratu”, or “Open-top”.")}),e.jsxs("button",{type:"button",className:"button stroke gold w250",onClick:E,children:["RESET ALL FILTERS",e.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]}):z?e.jsxs(e.Fragment,{children:[w.length>0&&e.jsxs("section",{className:"fleet-group-section","aria-label":"Royal Luxury Collection",children:[e.jsxs("div",{className:"fleet-group-head mg-slide-left",children:[e.jsx("h2",{children:"ROYAL LUXURY COLLECTION"}),e.jsxs("span",{className:"fleet-group-count",children:[w.length," Flagships · 8 hrs / 80 km base"]})]}),v(w)]}),j.length>0&&e.jsxs("section",{className:"fleet-group-section","aria-label":"Heritage Vintage Collection",children:[e.jsxs("div",{className:"fleet-group-head mg-slide-right",children:[e.jsx("h2",{children:"HERITAGE VINTAGE COLLECTION"}),e.jsxs("span",{className:"fleet-group-count",children:[j.length," Classics · 6 hrs local base"]})]}),v(j)]})]}):e.jsxs("section",{className:"fleet-group-section","aria-label":"Filtered Fleet Results",children:[T&&e.jsxs("div",{className:"fleet-group-head mg-slide-left",children:[e.jsx("h2",{children:i!=="all"?`${i.toUpperCase()} SELECTION`:s==="vintage"?"HERITAGE VINTAGE RESULTS":s==="luxury"?"ROYAL LUXURY RESULTS":"FILTERED RESULTS"}),e.jsxs("span",{className:"fleet-group-count",children:[f.length," Matched"]})]}),v(f)]}),e.jsxs("div",{className:"fleet-note-strip mg-slide-right",children:[e.jsxs("div",{children:[e.jsx("h3",{children:"Planning a Multi-Car Baraat Convoy?"}),e.jsx("p",{children:C("Pair our Heritage Vintage Tourer, Audi A3 Cabriolet, or Mercedes-Benz E-Class with coordinated Honda Civic and Toyota Innova Crysta family escort vehicles dressed in matching paint-safe florals.")})]}),e.jsxs(G,{to:"/convoy",className:"button stroke gold w250",children:["VIEW CONVOY PACKAGES",e.jsx("span",{className:"mg-link-arrow","aria-hidden":"true",children:"→"})]})]})]}),e.jsx(M,{id:"fleet-inquiry"}),e.jsx(B,{})]})};export{J as FleetPage,J as default,I as getCarBrand};
