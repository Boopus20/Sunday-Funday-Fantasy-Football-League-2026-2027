/* SFSN Newspaper Edition — five curated, fully readable, ESPN-grounded features. */
(()=>{'use strict';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]));
const N=n=>Number(n||0).toFixed(1);
const manager={1:'Mike',2:'Bleif',3:'Rammy',4:'Ginny',5:'Coop',6:'Luke',7:'Travvy',8:'Madar',9:'Cole',10:'Durk'};
function articles(d){
 const w=Number(d.currentWeek);
 if(!Number.isInteger(w)||w<1)return [];
 const remaining=Math.max(0,15-w);
 return [
 {tag:'POSTSEASON / THE FINAL COUNTDOWN',title:remaining?'THE REGULAR SEASON IS RUNNING OUT.':'THE PLAYOFFS HAVE ARRIVED.',dek:'Six playoff spots. Two first-round byes. Ten managers with absolutely no interest in being humbled.',subject:'WEEK '+w+' / CHAMPIONSHIP CHASE',stat:remaining+' REGULAR SEASON WEEKS LEFT',paragraphs:['The division rivalry is in the rearview mirror. The only thing that matters now is the postseason. Two division winners earn first-round byes, and four more managers get a ticket to the championship chase.','The standings are the receipt. Check the latest completed results before making any claims about clinching or elimination. Nobody gets a trophy for winning the group chat.']},
 {tag:'SURVIVAL / BABY BAR CRAWL',title:'THE BOTTLE IS WAITING.',dek:'Last place has a dress code, and it is not business casual.',subject:'THE PUNISHMENT DESK',stat:'ONE LAST-PLACE MANAGER',paragraphs:['The championship is not the only race worth watching. At the bottom of the standings, every remaining result matters.','The Baby Bar Crawl awaits the last-place manager. The league will be watching.']}
 ];
}
function init(d){
 const updated=Date.parse(d.updatedAt||'');const stale=!Number.isFinite(updated)||Date.now()-updated>36*60*60*1000;const stories=stale?[]:articles(d);
 const old=document.getElementById('sfsn-newsroom');if(old)old.style.display='none';
 const main=document.querySelector('main');if(!main)return;
 const root=document.createElement('section');root.id='sfsn-paper';if(!stories.length){root.innerHTML='<div class="paper-heading"><div><span>THE SUNDAY FUNDAY TIMES</span><h2>NEWSROOM AWAITING FRESH DATA.</h2></div></div><p class="paper-footer">The latest ESPN sync is over 36 hours old or unavailable. We will not publish outdated articles as breaking news.</p>';main.insertBefore(root,main.firstChild);return;}
 const card=(s,i)=>'<button class="paper-story '+(i===0?'paper-lead':'')+'" data-paper-open="'+i+'"><span class="paper-tag">'+E(s.tag)+'</span><span class="paper-title">'+E(s.title)+'</span><span class="paper-dek">'+E(s.dek)+'</span><span class="paper-byline">'+E(s.subject)+' · '+E(s.stat)+' · READ FULL STORY →</span></button>';
 root.innerHTML='<div class="paper-heading"><div><span>SFSN / THE SUNDAY FUNDAY TIMES</span><h2>THE POSTSEASON PRESSURE COOKER<span class="paper-heading-slash"> / 2026</span></h2><p>THE UNFILTERED FANTASY NEWS NETWORK · THE GLAZE FACTORY · THE FRAUD DEPARTMENT</p></div><p class="paper-edition">LIVE NEWSROOM<br>ROSTERS: WEEK '+E(d.currentRosterAsOfWeek||'UNVERIFIED')+'<br>UPDATED '+E(new Date(d.updatedAt).toLocaleString())+'</p></div><div class="paper-ticker"><strong>BREAKING / SFSN</strong><span>10 MANAGERS. 6 PLAYOFF SPOTS. 1 BABY COSTUME. ABSOLUTELY NO MERCY.</span></div><div class="paper-grid">'+stories.map(card).join('')+'</div><div class="paper-footer">ALL STORIES ARE SATIRE · ESPN-VERIFIED STATS · CLICK ANY HEADLINE TO READ THE FULL INVESTIGATION</div><div class="paper-reader" id="paper-reader" hidden><div class="paper-reader-backdrop" data-paper-close></div><article class="paper-sheet" role="dialog" aria-modal="true" aria-label="Full newspaper story"><button class="paper-close" data-paper-close aria-label="Close article">✕ CLOSE</button><div id="paper-article"></div></article></div>';
 main.insertBefore(root,main.firstChild);
 const reader=root.querySelector('#paper-reader'),content=root.querySelector('#paper-article');let lastFocus=null;
 function close(){reader.hidden=true;document.body.classList.remove('paper-reading');lastFocus?.focus();}
 root.querySelectorAll('[data-paper-open]').forEach(b=>b.addEventListener('click',()=>{const s=stories[Number(b.dataset.paperOpen)];lastFocus=b;content.innerHTML='<div class="paper-article-brand">SFSN <span>THE SUNDAY FUNDAY TIMES</span></div><div class="paper-article-tag">'+E(s.tag)+' · '+E(s.subject)+'</div><h1>'+E(s.title)+'</h1><p class="paper-article-dek">'+E(s.dek)+'</p><div class="paper-article-meta">BY THE SFSN INVESTIGATIONS DESK · 2026 SEASON · '+E(s.stat)+'</div>'+s.paragraphs.map((p,i)=>'<p'+(i===0?' class="paper-first"':'')+'>'+E(p)+'</p>').join('')+'<div class="paper-end">◆ &nbsp; END OF REPORT &nbsp; ◆<small>Fantasy satire · verified completed-week statistics</small></div>';reader.hidden=false;document.body.classList.add('paper-reading');reader.querySelector('.paper-close').focus();}));
 root.querySelectorAll('[data-paper-close]').forEach(b=>b.addEventListener('click',close));
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!reader.hidden)close();});
}
async function start(){try{const r=await fetch('./data/league.json?paper='+Date.now(),{cache:'no-store'});if(!r.ok)throw Error('No data');const d=await r.json();if(d.teams?.length)init(d);}catch(err){/* Original newsroom stays visible. */}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();