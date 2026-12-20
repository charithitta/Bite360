// Intelligent Bite and Sting Emergency Assistance System for Rural India
// Picture helpers: snake illustrations, pattern swatches, animal icons.

/* ============ PICTURES ============ */
const PATH='M18,62 C46,22 78,22 100,46 S150,78 172,38';
function patternLayer(d,w,a){
 const P=a.pat,B=a.body;
 switch(a.type){
  case 'bands':return `<path d="${d}" stroke="${P}" stroke-width="${w}" stroke-dasharray="${a.dash||'2 9'}" fill="none"/>`;
  case 'tailbands':return `<path d="M18,62 C46,22 78,22 100,46" stroke="${P}" stroke-width="${w}" stroke-dasharray="3 7" fill="none"/>`;
  case 'chain':return `<path d="${d}" stroke="${P}" stroke-width="${w*.8}" stroke-linecap="round" stroke-dasharray="0.1 ${w*.95}" fill="none"/><path d="${d}" stroke="${B}" stroke-width="${w*.36}" stroke-linecap="round" stroke-dasharray="0.1 ${w*.95}" fill="none"/>`;
  case 'blotch':return `<path d="${d}" stroke="${P}" stroke-width="${w*.72}" stroke-linecap="round" stroke-dasharray="${w*.5} ${w*.95}" fill="none"/>`;
  case 'spots':return `<path d="${d}" stroke="${P}" stroke-width="${w*.4}" stroke-linecap="round" stroke-dasharray="0.1 ${w*.8}" fill="none"/>`;
  case 'checkered':return `<path d="${d}" stroke="${P}" stroke-width="${w*.42}" stroke-dasharray="3 5" fill="none" transform="translate(0,${-w*.22})"/><path d="${d}" stroke="${P}" stroke-width="${w*.42}" stroke-dasharray="3 5" stroke-dashoffset="4" fill="none" transform="translate(0,${w*.22})"/>`;
  case 'zigzag':return `<path d="${d}" stroke="${P}" stroke-width="1.7" stroke-dasharray="3 2" fill="none" transform="translate(0,${-w*.3})"/><path d="${d}" stroke="${P}" stroke-width="1.7" stroke-dasharray="3 2" stroke-dashoffset="2" fill="none" transform="translate(0,${w*.3})"/>`;
  case 'stripes':return `<path d="${d}" stroke="${P}" stroke-width="1.8" fill="none" transform="translate(0,${-w*.22})"/><path d="${d}" stroke="${P}" stroke-width="1.8" fill="none" transform="translate(0,${w*.22})"/>`;
  default:return `<path d="${d}" stroke="#fff" stroke-opacity=".2" stroke-width="${w*.22}" fill="none" transform="translate(0,${-w*.18})"/>`;
 }
}
function snakeSVG(sp){
 const a=sp.art; const w=sp.thick==='thin'?8:sp.thick==='thick'?17:12;
 const sc=a.tiny?.55:sp.size==='small'?.75:sp.size==='large'?1:.88;
 let head='';
 if(a.hood){
  head+=`<ellipse cx="172" cy="35" rx="${w*1.7}" ry="${w*1.25}" fill="${a.body}" transform="rotate(-35 172 35)"/>`+
   `<g fill="none" stroke="${a.pat}" stroke-width="2"><circle cx="167" cy="38" r="3.2"/><circle cx="177" cy="31" r="3.2"/><path d="M170 36 Q172 32 174 33"/></g>`;
  head+=`<ellipse cx="184" cy="26" rx="${w*.8}" ry="${w*.6}" fill="${a.body}" transform="rotate(-35 184 26)"/><circle cx="186" cy="24" r="1.6" fill="#111"/>`;
 }else{
  const rx=a.pointed?w*1.5:w*.85, ry=a.pointed?w*.45:w*.62;
  head+=`<ellipse cx="176" cy="34" rx="${rx}" ry="${ry}" fill="${a.body}" transform="rotate(-35 176 34)"/><circle cx="${a.pointed?179:178}" cy="${a.pointed?31:32}" r="1.6" fill="#111"/>`;
  if(a.arrow) head+=`<path d="M170 39 L176 32 L182 36" fill="none" stroke="${a.pat}" stroke-width="1.6"/>`;
 }
 return `<svg viewBox="0 0 200 90" role="img" aria-label="Illustration: ${esc(sp.name)}"><g transform="translate(100 45) scale(${sc}) translate(-100 -45)">`+
  `<path d="M7,71 L18,62" stroke="${a.body}" stroke-width="${w*.45}" stroke-linecap="round"/>`+
  `<path d="${PATH}" stroke="#000" stroke-opacity=".35" stroke-width="${w+2.5}" stroke-linecap="round" fill="none"/>`+`<path d="${PATH}" stroke="${a.body}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`+
  patternLayer(PATH,w,a)+head+`</g></svg>`;
}
function swatch(type){
 const d='M6,11 L70,11', a={body:'#8a6a44',pat:type==='bands'||type==='zigzag'||type==='stripes'?'#f3ead9':'#3b2412',type};
 return `<svg viewBox="0 0 76 22" aria-hidden="true"><path d="${d}" stroke="${a.body}" stroke-width="12" stroke-linecap="round"/>${patternLayer(d,12,a)}</svg>`;
}
function thickSwatch(v){const w=v==='thin'?4:v==='thick'?14:8;return `<svg viewBox="0 0 76 22" aria-hidden="true"><path d="M6,11 L70,11" stroke="var(--ink-2)" stroke-width="${w}" stroke-linecap="round"/></svg>`}
function sizeSwatch(v){const L=v==='small'?24:v==='large'?70:46;return `<svg viewBox="0 0 76 22" aria-hidden="true"><path d="M4,11 L${4+L},11" stroke="var(--ink-2)" stroke-width="6" stroke-linecap="round"/><path d="M4,4 L4,18" stroke="var(--line)" stroke-width="2"/></svg>`}
function groupIcon(g){
 const ic=GROUPS[g].icon;
 if(ic==='centipede') return `<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M8,28 C20,8 38,36 52,14" stroke="#8a3b1c" stroke-width="12" stroke-dasharray="1.2 3" fill="none"/><path d="M8,28 C20,8 38,36 52,14" stroke="#a5481f" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`;
 if(ic==='?') return `<span style="font-family:var(--f-display);font-weight:900;color:var(--ink-2)">?</span>`;
 return `<span aria-hidden="true">${ic}</span>`;
}
const COLORDOTS={black:'#17181b',brown:'#7a5a36',grey:'#8d8d86',yellow:'#e2b52b',green:'#3ea83a',olive:'#7d7b3a',white:'#f1efe8',red:'#c0392b',tan:'#c9ad80'};
