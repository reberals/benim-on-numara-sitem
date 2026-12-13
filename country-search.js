(function(){
  'use strict';
  const INDEX = window.COUNTRY_SEARCH_INDEX || {};
  const fold = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9\s-]/g,' ').replace(/\s+/g,' ').trim();
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function snippet(text, terms){
    const raw=String(text||'').replace(/\s+/g,' ').trim();
    if(!raw)return 'Open this section to explore the topic.';
    const normalized=fold(raw); let pos=-1;
    for(const term of terms){const p=normalized.indexOf(term);if(p>=0&&(pos<0||p<pos))pos=p;}
    if(pos<0)pos=0;
    const start=Math.max(0,pos-65), end=Math.min(raw.length,start+205);
    return (start?'…':'')+raw.slice(start,end)+(end<raw.length?'…':'');
  }
  function init(panel){
    const scopes=(panel.dataset.searchScopes||'').split(',').map(x=>x.trim()).filter(Boolean);
    const input=panel.querySelector('.country-search-input');
    const button=panel.querySelector('.country-search-submit');
    const resultBox=panel.querySelector('.country-search-results');
    const chips=panel.querySelector('.country-search-suggestions');
    if(!input||!resultBox)return;
    const all=[]; const seen=new Set();
    scopes.forEach(scope=>(INDEX[scope]||[]).forEach(entry=>{
      const key=entry.u+'|'+entry.t;
      if(!seen.has(key)){seen.add(key);all.push(entry);}
    }));
    const topics=[];
    all.forEach(e=>{const label=e.t.split(' — ').slice(-1)[0];if(label&&!topics.includes(label)&&topics.length<6)topics.push(label);});
    if(chips){
      chips.innerHTML='';
      topics.slice(0,5).forEach(label=>{
        const b=document.createElement('button');b.type='button';b.className='search-topic-chip';b.textContent=label;
        b.addEventListener('click',()=>{input.value=label;run();input.focus();});chips.appendChild(b);
      });
    }
    function run(){
      const q=fold(input.value); resultBox.innerHTML='';
      if(!q){const p=document.createElement('p');p.className='search-empty-state';p.textContent='Type a topic to search the country and its destination guides.';resultBox.appendChild(p);return;}
      const terms=q.split(' ').filter(Boolean);
      const ranked=all.map(e=>{
        const title=fold(e.t), body=fold(e.x), whole=title+' '+body;
        let score=0; terms.forEach(term=>{if(title.includes(term))score+=5;if(body.includes(term))score+=2;});
        if(terms.every(term=>whole.includes(term)))score+=6;
        return {e,score};
      }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,9);
      if(!ranked.length){const p=document.createElement('p');p.className='search-empty-state';p.textContent='No exact match yet. Try a shorter topic such as “food”, “history”, “islands” or “transport”.';resultBox.appendChild(p);return;}
      const label=document.createElement('p');label.className='search-results-count';label.textContent=ranked.length+' useful section'+(ranked.length===1?'':'s')+' found';resultBox.appendChild(label);
      ranked.forEach(({e})=>{
        const a=document.createElement('a');a.className='country-search-result';a.href='./'+e.u;
        const strong=document.createElement('strong');strong.textContent=e.t;
        const p=document.createElement('span');p.textContent=snippet(e.x,terms);
        a.appendChild(strong);a.appendChild(p);resultBox.appendChild(a);
      });
    }
    if(button)button.addEventListener('click',run);
    input.addEventListener('input',()=>{if(input.value.trim().length>=2)run();else run();});
    input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();run();}});
  }
  document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('.country-search-panel').forEach(init));
})();
