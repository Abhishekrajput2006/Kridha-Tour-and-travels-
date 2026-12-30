// Har jagah ki photo uske naam se Wikipedia se aati hai (internet chahiye).
// Apni photo lagani ho to OWN me likhein, jaise: "Zuluk":"assets/zuluk.jpg"
const OWN={};
const DEST={'lachen':'Lachen, Sikkim','lachung':'Lachung','yumthang-valley':'Yumthang','zero-point':'Yumesamdong','gurudongmar-lake':'Gurudongmar Lake','chopta-valley':'Chopta Valley','mt-katao':'Mount Katao','dzongu':'Dzongu','tsomgo-lake':'Lake Tsomgo','baba-mandir':'Baba Harbhajan Singh','nathula':'Nathu La','zuluk':'Zuluk','pelling':'Pelling','yuksom':'Yuksom','dzongri':'Dzongri','goechala':'Goecha La','namchi':'Namchi','darjeeling':'Darjeeling','kalimpong':'Kalimpong','bhutan':'Paro Taktsang','nepal':'Boudhanath'};
const PACK={'Gangtok & Lakes':'Lake Tsomgo','North Sikkim Escape':'Yumthang','Gurudongmar Adventure':'Gurudongmar Lake','Pelling & Ravangla Heritage':'Pemayangtse Monastery','Darjeeling & Kalimpong':'Darjeeling Himalayan Railway','Silk Route Zuluk':'Zuluk','Himalayan Grand Tour':'Kangchenjunga','Sikkim Heritage Tour':'Rumtek Monastery','Darjeeling & Sikkim Explorer':'Darjeeling'};
const WORDS=[[/tsomgo|lakes? high|mountain lake/i,'Lake Tsomgo'],[/lachung/i,'Lachung'],[/rhododendron|yumthang|^spring$/i,'Yumthang'],[/kanchenjunga|golden peaks|mountain views|^evening$/i,'Kangchenjunga'],[/monaster|sacred arts/i,'Rumtek Monastery'],[/high passes/i,'Nathu La']];
const word=t=>(WORDS.find(w=>w[0].test(t.trim()))||[])[1];

document.addEventListener('DOMContentLoaded',()=>{
const jobs=[],add=(el,title)=>{if(el&&title)jobs.push([el,title])};
document.querySelectorAll('.slide').forEach(s=>add(s,word(s.querySelector('h1,h2')?.textContent||s.textContent)));
load(jobs);
});

const cache={};
async function load(jobs){
  const need=[...new Set(jobs.map(j=>j[1]))].filter(t=>!(t in cache)&&!OWN[t]);
  for(let i=0;i<need.length;i+=20){
    const part=need.slice(i,i+20);
    try{
      const q=new URLSearchParams({action:'query',format:'json',origin:'*',redirects:1,prop:'pageimages',piprop:'thumbnail|name',pithumbsize:1600,pilimit:50,titles:part.join('|')});
      const d=(await (await fetch('https://en.wikipedia.org/w/api.php?'+q)).json()).query;
      const to=(list,t)=>((list||[]).find(x=>x.from===t)||{}).to||t;
      const pages=Object.values(d.pages);
      part.forEach(t=>{const p=pages.find(x=>x.title===to(d.redirects,to(d.normalized,t)));cache[t]=p&&p.thumbnail&&/\.jpe?g$/i.test(p.pageimage)?{src:p.thumbnail.source,file:p.pageimage}:null});
    }catch(e){console.warn('Photo load nahi hui',e)}
  }
  jobs.forEach(([el,t])=>{
    const src=OWN[t]?new URL(OWN[t],document.querySelector('script[src$="photos.js"]').src).href:cache[t]?.src;
    if(!src){console.warn('Photo nahi mili, purani photo rahegi:',t);return}
    const pre=new Image();
    pre.onload=()=>{
      if(el.tagName==='IMG'){el.src=src;el.alt=el.alt||t;el.style.objectFit='cover'}
      else el.style.backgroundImage=el.style.backgroundImage.replace(/url\([^)]*\)/,`url("${src.replace(/"/g,'%22')}")`);
      if(!OWN[t])credit(t,cache[t].file);
    };
    pre.src=src;
  });
}
function credit(title,file){
  let c=document.getElementById('credits');
  if(!c){c=document.createElement('p');c.id='credits';c.style.cssText='font-size:12px;padding:12px 20px;text-align:center';c.append('Photo credits (Wikimedia): ');document.body.append(c)}
  if(c.querySelector(`[data-t="${title}"]`))return;
  const a=document.createElement('a');a.dataset.t=title;a.href='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file);a.target='_blank';a.rel='noopener';a.textContent=title;a.style.marginRight='10px';c.append(a);
}
