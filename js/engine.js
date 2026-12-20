// Intelligent Bite and Sting Emergency Assistance System for Rural India
// Describe & Match engine: parses a description into clues and scores each species.

/* ============ ENGINE: describe & match (same logic as the C++ core) ============ */
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function has(t,p){return new RegExp('(^|[^a-z])'+p.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z]|$)','i').test(t)}
function parse(text){
 const t=text.toLowerCase(); const c=blankClues(); let group=null;
 for(const g of Object.keys(GROUP_WORDS)){ if(GROUP_WORDS[g].some(w=>has(t,w))){group=g;break;} }
 for(const [k,ws] of Object.entries(LEX.colors)) if(ws.some(w=>has(t,w))) c.colors.push(k);
 for(const [k,ws] of Object.entries(LEX.pattern)) if(ws.some(w=>has(t,w))) c.pattern.push(k);
 for(const [k,ws] of Object.entries(LEX.thick)) if(ws.some(w=>has(t,w))) c.thick=k;
 for(const [k,ws] of Object.entries(LEX.size)) if(ws.some(w=>has(t,w))) c.size=k;
 if(LEX.hoodNo.some(w=>has(t,w))) c.hood=false; else if(LEX.hoodYes.some(w=>has(t,w))) c.hood=true;
 for(const [k,ws] of Object.entries(LEX.sound)) if(ws.some(w=>has(t,w))) c.sound=k;
 for(const [k,ws] of Object.entries(LEX.habitat)) if(ws.some(w=>has(t,w))) c.habitat.push(k);
 for(const [k,ws] of Object.entries(LEX.time)) if(ws.some(w=>has(t,w))) c.time=k;
 c.painless=LEX.painless.some(w=>has(t,w));
 for(const [k,ws] of Object.entries(LEX.symptoms)) if(ws.some(w=>has(t,w))) c.symptoms.push(k);
 const snakeish=c.pattern.length||c.hood!==null||c.sound||c.thick;
 if(!group && snakeish) group='snake';
 return {group,clues:c};
}
function score(sp,c){
 let s=0,max=0;
 if(c.colors.length){max+=2; const hit=c.colors.filter(x=>sp.colors.includes(x)).length; s+= hit? Math.min(2,hit*1.2): -1;}
 if(c.pattern.length){max+=3; s+= c.pattern.some(p=>sp.pattern.includes(p))?3:-1.5;}
 if(c.thick){max+=2; s+= c.thick===sp.thick?2:(c.thick==='medium'||sp.thick==='medium'?-0.5:-1.5);}
 if(c.size){max+=1.5; s+= c.size===sp.size?1.5:(c.size==='medium'||sp.size==='medium'?-0.3:-1);}
 if(c.hood!==null){max+=5; s+= c.hood===sp.hood?(c.hood?5:1):-5;}
 if(c.sound){max+=3; s+= c.sound===sp.sound?3:(c.sound==='none'?0:-1);}
 if(c.habitat.length){max+=1; s+= c.habitat.some(h=>sp.habitat.includes(h))?1:0;}
 if(c.time){max+=1; s+= sp.time==='both'?0.5:(c.time===sp.time?1:-0.5);}
 if(c.painless){max+=3; s+= sp.painless?3:0;}
 return max? Math.max(0,Math.min(1,s/max)) : null;
}
function rank(c){
 return SPECIES.map(sp=>({sp,p:score(sp,c)}))
  .sort((a,b)=>(b.p??0)-(a.p??0) || dangerRank(b.sp.venom)-dangerRank(a.sp.venom));
}
function dangerRank(v){return {neuro:3,hemo:2,mild:1,none:0}[v]??0}
function clueChips(c){
 const out=[];
 c.colors.forEach(x=>out.push(['colors',x,x]));
 c.pattern.forEach(x=>out.push(['pattern',x,x==='chain'?'chain patches':x]));
 if(c.thick) out.push(['thick',c.thick,c.thick]);
 if(c.size) out.push(['size',c.size,c.size==='large'?'long':c.size]);
 if(c.hood!==null) out.push(['hood',c.hood,c.hood?'hood':'no hood']);
 if(c.sound) out.push(['sound',c.sound,c.sound==='rasp'?'sizzling sound':c.sound==='none'?'no sound':'hiss']);
 c.habitat.forEach(x=>out.push(['habitat',x,x==='house'?'indoors':x]));
 if(c.time) out.push(['time',c.time,c.time]);
 if(c.painless) out.push(['painless',true,'painless bite']);
 return out;
}


function blankClues(){return {colors:[],pattern:[],thick:null,size:null,hood:null,sound:null,habitat:[],time:null,painless:false,symptoms:[]}}
