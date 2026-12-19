import{Z as e,c as t,d as n,et as r,h as i,i as a,nt as o,r as s,u as c}from"./index-CxZei-0O.js";import{a as l,i as u,n as d,s as f}from"./Home-fBQdFmbK.js";import{r as p}from"./PageTransition-pKVnPCOq.js";import{n as m,o as h,r as g}from"./Typography-CGx0FC58.js";var _=t(`award`,[[`path`,{d:`m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526`,key:`1yiouv`}],[`circle`,{cx:`12`,cy:`8`,r:`6`,key:`1vp47v`}]]),v=t(`graduation-cap`,[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`,key:`j76jl0`}],[`path`,{d:`M22 10v6`,key:`1lu8f3`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`,key:`1r8lef`}]]),y=o(r(),1),b=e(),x=[`polygon(1% 20%, 95% 4%, 100% 73%, 4% 96%)`,`polygon(0 32%, 96% 7%, 98% 82%, 3% 91%)`,`polygon(2% 10%, 100% 19%, 97% 94%, 0 78%)`];function S(e){let t=e.match(/\(([^)]+)\)\s*(\d{4})/);return t?`${t[1]} ${t[2]}`:e}function C({className:e}){return(0,b.jsx)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 16 16`,fill:`none`,className:e,children:(0,b.jsx)(`path`,{d:`M8 1.5C8.7 5.3 10.7 7.3 14.5 8C10.7 8.7 8.7 10.7 8 14.5C7.3 10.7 5.3 8.7 1.5 8C5.3 7.3 7.3 5.3 8 1.5Z`,fill:`#D9825B`,stroke:`#8F3B20`,strokeWidth:`0.8`})})}function w(){let e=(0,y.useRef)(null),t=n(),r=c(`(max-width: 699px)`),[o,s]=(0,y.useState)(t),[l,u]=(0,y.useState)(t?a.rank:0),[d,f]=(0,y.useState)(t?a.percentile:0),[m,h]=(0,y.useState)(t),[g,_]=(0,y.useState)(0),v=`${S(a.exam)}${a.scope?` (${a.scope})`:``}`;return(0,y.useEffect)(()=>{let n=e.current;if(!n)return;if(t||typeof IntersectionObserver>`u`){s(!0);return}let r=new IntersectionObserver(([e])=>{e.isIntersecting&&(s(!0),r.disconnect())},{threshold:.15});return r.observe(n),()=>r.disconnect()},[t]),(0,y.useEffect)(()=>{if(!o)return;if(t){u(a.rank),f(a.percentile),h(!0);return}let e=0,n=performance.now(),r=t=>{let i=Math.min(1,(t-n)/1200),o=1-(1-i)**3;i===1?(u(a.rank),f(a.percentile),h(!0)):(u(Math.round(a.rank*o)),f(a.percentile*o),e=window.requestAnimationFrame(r))};return e=window.requestAnimationFrame(r),()=>window.cancelAnimationFrame(e)},[o,t]),(0,b.jsxs)(i.div,{className:`rank-ticket-stage`,initial:!t&&{opacity:0,y:-30},animate:o?{opacity:1,y:0}:{opacity:0,y:-30},transition:t?{duration:0}:{type:`spring`,stiffness:250,damping:21},whileHover:!r&&!t?{y:-4}:void 0,onMouseEnter:()=>{!r&&m&&!t&&_(e=>e+1)},children:[(0,b.jsx)(i.div,{"aria-hidden":`true`,className:`rank-ticket-tape`,initial:!t&&{opacity:0,y:-15,rotate:-7},animate:o?{opacity:1,y:0,rotate:-2}:{opacity:0,y:-15,rotate:-7},transition:t?{duration:0}:{type:`spring`,stiffness:320,damping:17,delay:.46},children:(0,b.jsx)(p,{color:`butter`,pattern:`plain-butter`,width:`lg`,rotation:0})}),(0,b.jsxs)(`article`,{ref:e,className:`rank-ticket paper-fiber`,style:{transform:`rotate(-1.5deg)`},children:[(0,b.jsx)(`span`,{"aria-hidden":`true`,className:`rank-ticket-pin`}),(0,b.jsx)(C,{className:`rank-ticket-sparkle rank-ticket-sparkle-top`}),(0,b.jsx)(C,{className:`rank-ticket-sparkle rank-ticket-sparkle-bottom`}),(0,b.jsxs)(`div`,{className:`rank-ticket-columns`,children:[(0,b.jsxs)(`div`,{className:`rank-ticket-rank-side`,children:[(0,b.jsxs)(`p`,{className:`rank-ticket-label`,children:[v,` · entrance rank`]}),(0,b.jsxs)(`div`,{className:`rank-ticket-rank-wrap`,children:[(0,b.jsx)(`span`,{className:`rank-ticket-rank-number`,children:l}),(0,b.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 180 108`,preserveAspectRatio:`none`,className:`rank-ticket-circle${m?` is-drawn`:``}`,children:[(0,b.jsx)(`path`,{pathLength:`1`,d:`M17 53C18 23 55 8 99 14C142 19 171 40 161 64C151 88 106 98 60 88C20 79 4 59 14 37C25 16 64 8 108 18`,className:`rank-ticket-circle-path`}),(0,b.jsx)(`path`,{pathLength:`1`,d:`M23 56C24 29 60 13 104 20C146 27 166 44 154 68C142 90 99 93 55 83C19 75 7 57 21 39C35 21 73 14 117 25`,className:`rank-ticket-circle-path rank-ticket-circle-path-second`})]},g)]})]}),(0,b.jsxs)(`div`,{className:`rank-ticket-percentile-side`,children:[(0,b.jsx)(`p`,{className:`rank-ticket-label`,children:`percentile`}),(0,b.jsxs)(`div`,{className:`rank-ticket-percentile-wrap`,children:[x.map((e,n)=>(0,b.jsx)(`span`,{"aria-hidden":`true`,className:`rank-ticket-highlighter${m?` is-drawn`:``}`,style:{clipPath:e,transform:`rotate(${n===1?1.1:-.7}deg) scaleX(${m&&t?1:0})`,top:`${12+n*5}%`,bottom:`${8+n%2*5}%`}},`${g}-${n}`)),(0,b.jsx)(`span`,{className:`rank-ticket-percentile-number`,children:d.toFixed(1)})]})]})]}),(0,b.jsx)(`p`,{className:`rank-ticket-footer`,children:`admitted through the entrance exam`})]})]})}function T({item:e,index:t,className:n=``}){return(0,b.jsxs)(`div`,{className:`education-polaroid-wrap relative max-w-md w-full mx-auto ${n}`,children:[(0,b.jsx)(d,{caption:e.caption,subcaption:`${e.period} · ${e.detail}`,rotation:e.rotation,tapeColor:e.tapeColor,tapePattern:t===0?`grid`:`plain-butter`,showPin:t===1,className:`education-polaroid w-full`,children:(0,b.jsxs)(`div`,{className:`p-6 bg-gradient-to-br from-cream/90 via-paper to-sage/15 min-h-[175px] flex flex-col justify-between`,children:[(0,b.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,b.jsx)(`span`,{className:`inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-paper border border-ink/12 text-moss`,children:(0,b.jsx)(v,{className:`w-5 h-5`})}),(0,b.jsx)(`span`,{className:`font-mono text-xs font-medium text-ink/75`,children:e.period})]}),(0,b.jsxs)(`div`,{className:`mt-5`,children:[(0,b.jsx)(`h3`,{className:`text-xl font-semibold text-ink`,children:e.title}),(0,b.jsx)(`p`,{className:`mt-1 text-sm text-ink/80`,children:e.institution}),(0,b.jsx)(`p`,{className:`mt-2 font-mono text-xs font-medium text-moss`,children:e.detail})]})]})}),t===0&&(0,b.jsx)(`div`,{className:`hidden sm:block absolute -top-6 -right-5 z-20`,children:(0,b.jsx)(f,{name:`sun`,size:64,rotate:10,float:!0})}),t===1&&(0,b.jsx)(`div`,{className:`hidden sm:block absolute -bottom-6 -left-5 z-20`,children:(0,b.jsx)(f,{name:`scribble-underline`,size:76,rotate:-4})})]})}function E(){let e=s.educationPolaroids[0],t=s.educationPolaroids.slice(1);return(0,b.jsxs)(`section`,{id:`education`,className:`education-section relative bg-paper py-20 sm:py-28`,children:[(0,b.jsx)(`style`,{children:`
        .education-highlight-layout {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          margin-bottom: 32px;
        }
        .rank-ticket-stage {
          position: relative;
          z-index: 2;
          width: min(100%, 620px);
          isolation: isolate;
        }
        .rank-ticket {
          position: relative;
          display: flex;
          flex-direction: column;
          isolation: isolate;
          gap: 12px;
          overflow: visible;
          padding: 25px 20px 15px;
          border: 1px solid rgba(31, 27, 22, 0.18);
          background-color: #FBF6EE;
          background-image: radial-gradient(rgba(31, 27, 22, 0.035) 0.65px, transparent 0.65px);
          background-size: 5px 5px;
          clip-path: polygon(0 0,100% 0,100% 95%,96% 96.5%,92% 95.5%,88% 97%,84% 95.5%,80% 97%,76% 95.5%,72% 97%,68% 95.5%,64% 97%,60% 95.5%,56% 97%,52% 95.5%,48% 97%,44% 95.5%,40% 97%,36% 95.5%,32% 97%,28% 95.5%,24% 97%,20% 95.5%,16% 97%,12% 95.5%,8% 97%,4% 95.5%,0 97%);
          box-shadow: inset 0 1px 0 rgba(255,253,248,.9), 0 2px 4px rgba(31,27,22,.08), 0 11px 22px -7px rgba(31,27,22,.16), 0 24px 36px -18px rgba(31,27,22,.12);
        }
        .rank-ticket-columns {
          display: grid;
          grid-template-columns: minmax(0,1.2fr) minmax(0,1fr);
          align-items: center;
        }
        .rank-ticket-rank-side {
          min-width: 0;
          padding-right: 10px;
        }
        .rank-ticket-percentile-side {
          min-width: 0;
          padding-left: 12px;
          border-left: 2px dotted rgba(31,27,22,.35);
        }
        .rank-ticket-label {
          margin: 0;
          color: #4B3D31;
          font-family: var(--font-mono);
          font-size: .65rem;
          line-height: 1.35;
        }
        .rank-ticket-rank-wrap {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 1.45em;
          min-height: 1.12em;
          margin-top: 2px;
        }
        .rank-ticket-rank-number {
          position: relative;
          z-index: 1;
          color: #8F3B20;
          font-family: var(--font-script);
          font-size: clamp(3.4rem, 18vw, 4.6rem);
          font-weight: 700;
          line-height: 1;
          font-variant-numeric: tabular-nums;
        }
        .rank-ticket-circle {
          position: absolute;
          z-index: 2;
          inset: -12% -14%;
          width: 128%;
          height: 124%;
          overflow: visible;
          pointer-events: none;
        }
        .rank-ticket-circle-path {
          fill: none;
          stroke: #8F3B20;
          stroke-width: 2.8;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
        }
        .rank-ticket-circle.is-drawn .rank-ticket-circle-path {
          animation: rank-ticket-circle-draw .75s cubic-bezier(.16,1,.3,1) forwards;
        }
        .rank-ticket-circle.is-drawn .rank-ticket-circle-path-second {
          animation-delay: .08s;
        }
        .rank-ticket-percentile-wrap {
          position: relative;
          display: inline-block;
          isolation: isolate;
          margin-top: 7px;
          white-space: nowrap;
        }
        .rank-ticket-percentile-number {
          position: relative;
          z-index: 1;
          color: #4B3D31;
          font-family: var(--font-sans, ui-sans-serif, system-ui, sans-serif);
          font-size: clamp(2.4rem, 5vw, 4rem);
          font-weight: 600;
          line-height: 1;
          font-variant-numeric: tabular-nums;
        }
        .rank-ticket-highlighter {
          position: absolute;
          z-index: 0;
          left: -3%;
          right: -3%;
          background: #78B8EA;
          transform-origin: left center;
          pointer-events: none;
        }
        .rank-ticket-highlighter.is-drawn {
          animation: rank-ticket-highlight-draw .48s cubic-bezier(.2,.75,.25,1) .3s both;
        }
        .rank-ticket-footer {
          margin: 0;
          padding-top: 8px;
          border-top: 1px dashed rgba(31,27,22,.25);
          color: #8F3B20;
          font-family: var(--font-script);
          font-size: 1.1rem;
          line-height: 1.15;
          text-align: center;
        }
        .rank-ticket-pin {
          position: absolute;
          z-index: 3;
          top: 8px;
          left: 10px;
          width: 10px;
          height: 10px;
          border: 2px solid #FBF6EE;
          border-radius: 50%;
          background: #B8432E;
          box-shadow: 0 1px 3px rgba(31,27,22,.28);
        }
        .rank-ticket-sparkle {
          position: absolute;
          z-index: 2;
          width: 11px;
          height: 11px;
        }
        .rank-ticket-sparkle-top { top: 9px; right: 10px; }
        .rank-ticket-sparkle-bottom { bottom: 10px; left: 9px; width: 8px; height: 8px; }
        .rank-ticket-tape {
          position: absolute;
          z-index: 4;
          top: -10px;
          left: calc(50% - 56px);
          height: 28px;
          pointer-events: none;
        }
        .education-mca-card {
          width: 100%;
          max-width: 448px;
        }
        .education-secondary-grid {
          display: grid;
          grid-template-columns: minmax(0,1fr);
          align-items: start;
          gap: 32px;
          margin-bottom: 64px;
        }
        @keyframes rank-ticket-circle-draw {
          to { stroke-dashoffset: 0; }
        }
        @keyframes rank-ticket-highlight-draw {
          from { transform: scaleX(0) rotate(0deg); }
          to { transform: scaleX(1) rotate(0deg); }
        }
        @media (min-width: 700px) {
          .education-secondary-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .rank-ticket-rank-number { font-size: clamp(4rem,7vw,6rem); }
        }
        @media (min-width: 1280px) {
          .education-highlight-layout {
            display: grid;
            grid-template-columns: minmax(0,3fr) minmax(0,2fr);
            align-items: start;
            gap: 0;
            margin-bottom: 40px;
          }
          .rank-ticket-stage {
            grid-column: 1;
            grid-row: 1;
            width: 100%;
            max-width: none;
          }
          .rank-ticket {
            padding: 34px 30px 20px;
          }
          .rank-ticket-columns { grid-template-columns: minmax(0,1.2fr) minmax(0,1fr); }
          .rank-ticket-rank-number { font-size: clamp(4rem, 9vw, 7.5rem); }
          .rank-ticket-label { font-size: .72rem; }
          .rank-ticket-footer { font-size: 1.3rem; }
          .education-mca-card {
            grid-column: 2;
            grid-row: 1;
            z-index: 1;
            width: calc(100% + 12px);
            max-width: none;
            margin-top: 20px;
            margin-left: -12px;
            margin-right: 0;
          }
        }
        @media (max-width: 699px) {
          .education-highlight-layout { gap: 20px; }
          .rank-ticket-stage { width: min(100%,340px); }
          .education-mca-card { margin: 0 auto; }
          .education-secondary-grid { gap: 20px; margin-bottom: 40px; }
        }
        @media (max-width: 339px) {
          .rank-ticket-columns { grid-template-columns: minmax(0,1fr); gap: 10px; }
          .rank-ticket-percentile-side { padding: 8px 0 0; border-left: 0; border-top: 2px dotted rgba(31,27,22,.35); }
        }
        @media (hover: hover) and (prefers-reduced-motion: reduce) {
          .rank-ticket-circle.is-drawn .rank-ticket-circle-path,
          .rank-ticket-highlighter.is-drawn { animation: none; transform: none; stroke-dashoffset: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .rank-ticket-circle-path { stroke-dashoffset: 0; }
          .rank-ticket-highlighter { transform: none !important; }
        }
      `}),(0,b.jsx)(l,{fill:`#FBF6EE`,className:`absolute -top-7 sm:-top-10 left-0 right-0`}),(0,b.jsxs)(`div`,{className:`mx-auto max-w-6xl px-5 sm:px-8`,children:[(0,b.jsxs)(`div`,{className:`relative mb-12`,children:[(0,b.jsx)(u,{mood:`sage`,className:`absolute -top-8 -left-10 w-64 h-36 z-0`}),(0,b.jsxs)(`div`,{className:`relative z-10`,children:[(0,b.jsx)(h,{number:`06`,label:`study & stubs`,className:`mb-3`}),(0,b.jsx)(`h2`,{className:`type-display font-semibold text-ink`,children:(0,b.jsx)(g,{inView:!0,lines:[{before:`study & `,script:`stubs`,rotate:-4.5}]})})]})]}),(0,b.jsxs)(`div`,{className:`education-highlight-layout`,children:[(0,b.jsx)(w,{}),(0,b.jsx)(T,{item:e,index:0,className:`education-mca-card`})]}),(0,b.jsx)(`div`,{className:`education-secondary-grid`,children:t.map(e=>(0,b.jsx)(T,{item:e,index:1},e.id))}),(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`p`,{className:`font-script text-2xl text-[#AD4F28] mb-4`,children:(0,b.jsx)(m,{color:`butter`,children:`ticket stubs & certifications:`})}),(0,b.jsx)(`div`,{className:`grid grid-cols-1 md:grid-cols-2 gap-6`,children:s.certificates.map(e=>(0,b.jsxs)(`div`,{className:`relative flex items-stretch rounded-[20px] border border-ink/15 bg-cream/65 overflow-hidden polaroid-shadow`,children:[(0,b.jsx)(`div`,{className:e.color===`butter`?`w-3 shrink-0 bg-butter`:`w-3 shrink-0 bg-sky`}),(0,b.jsxs)(`div`,{className:`flex-1 p-5 flex items-center justify-between gap-4`,children:[(0,b.jsxs)(`div`,{children:[(0,b.jsxs)(`div`,{className:`flex items-center gap-2 text-xs font-mono text-ink/70`,children:[(0,b.jsx)(_,{className:`w-3.5 h-3.5 text-moss`}),(0,b.jsx)(`span`,{children:e.issuer}),(0,b.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,b.jsx)(`span`,{children:e.year})]}),(0,b.jsx)(`h3`,{className:`mt-1.5 text-base sm:text-lg font-semibold text-ink`,children:e.title})]}),(0,b.jsxs)(`div`,{className:`border-l-2 border-dashed border-ink/20 pl-4 text-right shrink-0`,children:[(0,b.jsx)(`p`,{className:`font-mono text-[10px] text-ink/75`,children:`SERIAL`}),(0,b.jsx)(`p`,{className:`font-mono text-xs font-medium text-ink`,children:e.serial})]})]})]},e.id))})]})]})]})}export{E as Education};