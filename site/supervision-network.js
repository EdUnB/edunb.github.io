/* Title-based thematic network; no coauthorship or personal links inferred. */
(() => {
  'use strict';
  const host = document.querySelector('.alumni-network');
  const data = window.SITE_SUPERVISION_NETWORK;
  if (!host || !data) return;
  const stage = host.querySelector('.alumni-stage');
  const nodesHost = host.querySelector('.alumni-nodes');
  const svg = host.querySelector('svg');
  const panel = document.getElementById('alumni-detail');
  const select = document.getElementById('alumni-level');
  const motion = document.getElementById('alumni-motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const records = new Map(window.SITE_SUPERVISIONS.items.filter(r => r.approved && r.status === 'completed').map(r => [r.id, r]));
  const levels = {graduate:'alumniGraduate',masters:'supMasters',phd:'supPhD','undergraduate-research':'supUndergradResearch','undergraduate-thesis':'supUndergradThesis'};
  let selected = null, points = [], lines = [], paused = reduced.matches, visible = false, frame = 0;
  const el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  const common = (a,b) => a.topics.filter(t => b.topics.includes(t));
  const label = id => data.topics[id][siteLanguage()];
  function linkFor(record) {
    if (!record.repository_verified || !record.repository_url) return null;
    try {
      const url = new URL(record.repository_url);
      return url.protocol === 'https:' ? url.href : null;
    } catch (_) { return null; }
  }
  function details() {
    panel.replaceChildren();
    const count = el('p', siteText('alumniCount',{count:points.length}), 'alumni-count');
    panel.append(count);
    if (!selected) { panel.append(el('h4',siteText('alumniChoose'))); return; }
    const p = points.find(p => p.id === selected), record = records.get(selected);
    panel.append(el('h4',record.student), el('p',siteText(levels[record.level])+' · '+record.year), el('p',record.title,'alumni-work-title'));
    const tags = el('ul',undefined,'alumni-tags');
    p.topics.forEach(t => tags.append(el('li',label(t))));
    panel.append(tags);
    if (!p.topics.length) panel.append(el('p',siteText('alumniNoTopics')));
    const url = linkFor(record);
    if (url) {
      const a = el('a',siteText(record.level==='phd'?'supViewThesis':record.level==='masters'?'supViewDissertation':'supRepository')+' ↗','alumni-work-link');
      a.href=url; a.target='_blank'; a.rel='noopener noreferrer'; panel.append(a);
    } else panel.append(el('p',siteText('alumniNoLink')));
    panel.append(el('h5',siteText('alumniRelated')));
    const related = points.filter(q => q.id !== p.id && common(p,q).length);
    const list = el('ul',undefined,'alumni-related');
    related.forEach(q => {
      const li = el('li'), button = el('button', records.get(q.id).student);
      button.type='button'; button.addEventListener('click',()=>choose(q.id));
      li.append(button,el('small',common(p,q).map(label).join(' · '))); list.append(li);
    });
    panel.append(related.length?list:el('p',siteText('alumniNoRelated')));
  }
  function choose(id) {
    selected=id;
    const p=points.find(p=>p.id===id);
    points.forEach(q=>{
      q.button.setAttribute('aria-pressed',String(q.id===id));
      q.button.classList.toggle('is-related',!!p && q.id!==id && common(p,q).length>0);
      q.button.classList.toggle('is-muted',!!p && q.id!==id && !common(p,q).length);
    });
    lines.forEach(l=>{
      const active=l.a.id===id||l.b.id===id;
      l.element.classList.toggle('is-active',active);
      l.element.classList.toggle('is-muted',!!id&&!active);
    });
    details();
  }
  function constrain(p,x,y) {
    const margin=(p.button.offsetWidth/2+8)/stage.clientWidth;
    p.x=Math.max(margin,Math.min(1-margin,x)); p.y=Math.max(.07,Math.min(.93,y));
  }
  function position(time=0) {
    const w=stage.clientWidth, h=stage.clientHeight;
    points.forEach((p,i)=>{
      const drift=paused||p.dragging?0:Math.sin(time/1800+i*1.7)*4;
      p.px=p.x*w; p.py=p.y*h+drift;
      p.button.style.left=p.px+'px'; p.button.style.top=p.py+'px';
    });
    lines.forEach(l=>{
      ['x1','y1','x2','y2'].forEach((k,i)=>l.element.setAttribute(k,[l.a.px,l.a.py,l.b.px,l.b.py][i]));
    });
  }
  function animate(time) {
    frame=0; position(time);
    if(visible&&!paused&&!document.hidden) frame=requestAnimationFrame(animate);
  }
  function resume() {
    if(frame) cancelAnimationFrame(frame);
    frame=0;
    if(visible&&!paused&&!document.hidden) frame=requestAnimationFrame(animate);
    else position();
    motion.textContent=siteText(paused?'alumniResume':'alumniPause');
    motion.setAttribute('aria-pressed',String(paused));
  }
  function render() {
    const value=select.value||'graduate';
    select.replaceChildren(...Object.entries(levels).map(([id,key])=>new Option(siteText(key),id))); select.value=value;
    nodesHost.replaceChildren(); svg.replaceChildren(); lines=[];
    points=data.nodes.filter(p=>records.has(p.id)).filter(p=>value==='graduate'?['masters','phd'].includes(records.get(p.id).level):records.get(p.id).level===value).map(p=>({...p}));
    const mobile=stage.clientWidth<550, columns=mobile?3:4, rows=Math.ceil(points.length/columns);
    stage.style.height=Math.max(mobile?440:460,rows*(mobile?95:100))+'px';
    points.forEach((p,i)=>{
      const record=records.get(p.id), names=record.student.split(' ');
      p.x=(i%columns+.5)/columns + Math.sin(i*2.4)*.025; p.y=(Math.floor(i/columns)+.5)/rows + Math.cos(i*1.8)*.025;
      const button=el('button',names[0]+' '+names[names.length-1],'alumni-node');
      button.type='button'; button.dataset.id=p.id; button.dataset.level=record.level;
      button.setAttribute('aria-label',record.student+' · '+siteText(levels[record.level])+' · '+record.year);
      button.setAttribute('aria-pressed','false');
      button.addEventListener('click',()=>{if(!p.moved)choose(p.id);p.moved=false;});
      button.addEventListener('keydown',e=>{
        if(e.key==='Escape'){choose(null);return;}
        const delta={ArrowLeft:[-.025,0],ArrowRight:[.025,0],ArrowUp:[0,-.025],ArrowDown:[0,.025]}[e.key];
        if(delta){e.preventDefault();constrain(p,p.x+delta[0],p.y+delta[1]);position();}
      });
      button.addEventListener('pointerdown',e=>{
        if(e.button!==0)return;
        p.dragging=true;p.moved=false;p.start=[e.clientX,e.clientY];
        button.setPointerCapture(e.pointerId);
      });
      button.addEventListener('touchmove',e=>{if(p.dragging)e.preventDefault();},{passive:false});
      button.addEventListener('pointermove',e=>{
        if(!p.dragging)return;
        if(Math.hypot(e.clientX-p.start[0],e.clientY-p.start[1])<5&&!p.moved)return;
        p.moved=true; const rect=stage.getBoundingClientRect();
        constrain(p,(e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height);position();
      });
      ['pointerup','pointercancel','lostpointercapture'].forEach(type=>button.addEventListener(type,e=>{p.dragging=false;if(button.hasPointerCapture(e.pointerId))button.releasePointerCapture(e.pointerId);}));
      p.button=button; nodesHost.append(button);
    });
    points.forEach((a,i)=>points.slice(i+1).forEach(b=>{
      if(!common(a,b).length)return;
      const line=document.createElementNS('http://www.w3.org/2000/svg','line');svg.append(line);lines.push({a,b,element:line});
    }));
    if(!points.some(p=>p.id===selected))selected=null;
    choose(selected); position(); resume();
  }
  select.addEventListener('change',()=>{selected=null;render();});
  motion.addEventListener('click',()=>{paused=!paused;resume();});
  document.getElementById('alumni-reset').addEventListener('click',()=>{selected=null;render();});
  document.addEventListener('site:language',render);
  reduced.addEventListener('change',()=>{paused=reduced.matches;resume();});
  document.addEventListener('visibilitychange',resume);
  let lastMobile;
  new ResizeObserver(()=>{const mobile=stage.clientWidth<550;if(lastMobile!==mobile){lastMobile=mobile;render();}else position();}).observe(stage);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;resume();}).observe(stage);
  render();
})();
