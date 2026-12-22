/* theme.css - load LAST (after buttons.css). Look and density only; no layout logic changes. */
:root{--bg:#f1f3ef;--card:#ffffff;--ink:#1b2a20;--mute:#5b6a60;--line:#dce1d9;--acc:#2e7d46;--acc2:#e8f3ea;--shadow:0 1px 2px rgba(0,0,0,.06),0 4px 14px rgba(0,0,0,.05)}
@media(prefers-color-scheme:dark){:root{--bg:#0f1511;--card:#18211b;--ink:#e8efe9;--mute:#9db0a1;--line:#2c3a31;--acc:#5fbf7c;--acc2:#1f3326;--shadow:0 1px 2px rgba(0,0,0,.4),0 6px 18px rgba(0,0,0,.25)}}
html{scroll-behavior:smooth;scroll-padding-top:12px}
body{font-size:15px;line-height:1.4;-webkit-font-smoothing:antialiased}
.wrap{max-width:1600px;padding:0 12px 24px}

/* Navigation: sidenav.js builds the left sidebar, so style it to match the theme */
h1{margin:0 !important;padding:8px 0 4px}
#sidenav{background:var(--card) !important;border-right:1px solid var(--line) !important;box-shadow:var(--shadow);gap:4px !important}
#sidenav h1{padding:0 2px 10px !important;margin:0 !important;border-bottom:1px solid var(--line)}
#sidenav h1 img{height:auto !important;max-width:100%;width:100%;display:block}
#sidenav .tab{font-size:.86rem;font-weight:600;border-radius:8px !important;transition:background .12s,color .12s}
#sidenav .tab.off{opacity:1;color:var(--mute)}
#sidenav .tab:hover{background:var(--acc2) !important;color:var(--ink)}
#sidenav .tab.on{background:var(--acc) !important;color:#fff;box-shadow:0 1px 4px rgba(0,0,0,.2)}
@media(max-width:800px){#sidenav h1{display:none}}

/* Cards and type */
.card{border-radius:12px;box-shadow:var(--shadow);padding:12px 14px}
h2{font-size:.98rem;font-weight:700;letter-spacing:.01em}
.grid>.card:first-child{top:8px !important;max-height:calc(100vh - 16px) !important;scrollbar-width:thin}
.grid>.card:first-child h2{font-size:.72rem;text-transform:uppercase;letter-spacing:.08em;color:var(--acc);margin:12px 0 2px;padding-top:10px;border-top:1px solid var(--line)}
.grid>.card:first-child h2:first-child{border-top:0;padding-top:0;margin-top:0}
label{font-size:.74rem;font-weight:600;letter-spacing:.01em}
input,select{border-radius:8px;transition:border-color .12s,box-shadow .12s}
input:focus,select:focus{outline:none;border-color:var(--acc);box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 25%,transparent)}
.note{line-height:1.35}

/* Tables */
table{font-size:.82rem}
th{font-size:.7rem;text-transform:uppercase;letter-spacing:.05em;white-space:nowrap}
tbody tr:hover td,table tr:hover>td{background:color-mix(in srgb,var(--acc) 7%,transparent)}
td:first-child,th:first-child{padding-left:6px}

/* Results row: slim summary bar on top, screen sizes full width below (no stretched empty card) */
.grid>div:nth-child(2){align-items:start !important}
#room{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:center;gap:4px 36px;padding:8px 14px !important}
#room>h2{margin:0}
#sizes{grid-column:1/-1}
#pj,#lm{overflow-x:auto}

/* Collapsible cards (collapse.js adds the chevron and the .closed class) */
.card.cc>h2:first-child{cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;user-select:none}
.card.cc>h2:first-child::after{content:"";width:8px;height:8px;border-right:2px solid var(--mute);border-bottom:2px solid var(--mute);transform:rotate(45deg);transition:transform .15s;margin-right:4px}
.card.cc.closed>h2:first-child::after{transform:rotate(-45deg)}
.card.cc.closed>*:not(h2:first-child){display:none !important}
.card.cc.closed{padding-bottom:10px}
.card.cc.closed>h2:first-child{margin-bottom:0}

/* Room view accordions: tighter and easier to scan */
#visual .vr details{border:1px solid var(--line);border-radius:10px;padding:0 10px;margin:0 0 6px;background:color-mix(in srgb,var(--card) 92%,var(--ink) 4%)}
#visual .vr details[open]{padding-bottom:8px;border-color:var(--acc)}
#visual .vr summary{padding:7px 0;font-size:.9rem;font-weight:600;list-style-position:inside}
#visual .vr summary:hover{color:var(--acc)}
#visual canvas{border-radius:10px !important}
#visual .vcv button{margin:0 2px 4px 0}

/* Phone */
@media(max-width:850px){.grid>.card:first-child{top:auto !important;max-height:none !important}}
@media(max-width:600px){
.wrap{padding:0 8px 20px}
.card{padding:10px}
}

/* Costs tab: two columns, tighter rows, folded sections still show their total */
.cgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start;max-width:none !important}
.cgrid>.card{margin:0 !important;min-width:0}
.cgrid>.cfirst{grid-column:1/-1}
#pane_costs th,#pane_costs td{padding:3px 5px}
#pane_costs td:first-child,#pane_costs th:first-child{width:1%;padding-left:2px;padding-right:2px}
#pane_costs input[type=number]{max-width:96px;padding:3px 6px}
#pane_costs input[type=checkbox]{width:auto;accent-color:var(--acc)}
#pane_costs .note{margin:2px 0}
.card.cc.closed>.sect-total.sect-total{display:block !important}
@media(max-width:1100px){.cgrid{grid-template-columns:1fr}}

/* ---- Scales: 4px spacing steps, one type ladder, tabular numbers ---- */
:root{--s1:4px;--s2:8px;--s3:12px;--s4:16px;--s5:24px}
h2{font-size:1.08rem;line-height:1.25}
.note{font-size:.82rem}
td,th,.big,#costout,#room,#sizes,#picks,.nstrip .v{font-variant-numeric:tabular-nums}
@media(min-width:601px){.card{padding:var(--s4) var(--s4)}}
.grid>.card:first-child h2{font-size:.74rem}

/* ---- Results strip (strip.js builds it above the room summary) ---- */
.nstrip{grid-column:1/-1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--s4);margin:0 0 var(--s4)}
.nstrip .nt{background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow);padding:var(--s3) var(--s4);min-width:0}
.nstrip .nt.pri{border-color:var(--acc);background:linear-gradient(180deg,var(--acc2),var(--card))}
.nstrip .k{font-size:.7rem;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:var(--mute)}
.nstrip .v{font-size:1.5rem;font-weight:700;line-height:1.15;margin:var(--s1) 0 2px;color:var(--ink);overflow-wrap:anywhere}
.nstrip .nt.pri .v{color:var(--acc)}
.nstrip .v.sm{font-size:1.15rem}
.nstrip .s{font-size:.8rem;color:var(--mute);line-height:1.3;overflow-wrap:anywhere}
@media(max-width:900px){.nstrip{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:480px){.nstrip{gap:var(--s2)}.nstrip .nt{padding:var(--s2) var(--s3)}.nstrip .v{font-size:1.2rem}.nstrip .v.sm{font-size:1rem}}

/* ---- Status pills ---- */
.pill{display:inline-block;font-size:.72rem;font-weight:700;letter-spacing:.02em;line-height:1;padding:4px 9px;border-radius:999px;border:1px solid transparent;vertical-align:middle}
.pill.ok{background:var(--acc2);color:var(--acc);border-color:color-mix(in srgb,var(--acc) 40%,transparent)}
.pill.warn{background:color-mix(in srgb,#e0a100 18%,transparent);color:#9a6b00;border-color:color-mix(in srgb,#e0a100 45%,transparent)}
.pill.bad{background:color-mix(in srgb,#d64545 14%,transparent);color:#b83232;border-color:color-mix(in srgb,#d64545 40%,transparent)}
@media(prefers-color-scheme:dark){.pill.warn{color:#f0c040}.pill.bad{color:#ff8a8a}}

/* ---- Sidebar icons (icons.js adds the .ic span to each tab) ---- */
#sidenav .tab{display:flex;align-items:center;gap:10px}
#sidenav .tab .ic{display:inline-flex;flex:0 0 auto;opacity:.85}
#sidenav .tab.on .ic{opacity:1}
#sidenav .tab .ic svg{display:block}
@media(max-width:800px){#sidenav .tab{gap:7px;white-space:nowrap}#sidenav .tab .ic svg{width:16px;height:16px}}
