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
  const statusSelect = document.getElementById('alumni-status');
  const themes = document.getElementById('alumni-topics');
  const themeStatus = document.getElementById('alumni-theme-status');
  const motion = document.getElementById('alumni-motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const records = new Map(window.SITE_SUPERVISIONS.items.filter(r => r.approved && (r.status === 'completed' || (r.status === 'ongoing' && r.level === 'phd'))).map(r => [r.id, r]));
  const levels = {all:'alumniAll',graduate:'alumniGraduate',masters:'supMasters',phd:'supPhD','undergraduate-research':'supUndergradResearch','undergraduate-thesis':'supUndergradThesis'};
  let layoutKey='';
  const activeTopics = new Set();
  const matches = p => [...activeTopics].every(t => p.topics.includes(t));
  let selected = null, points = [], lines = [], paused = reduced.matches, visible = false, frame = 0;
  const el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  const common = (a,b) => a.topics.filter(t => b.topics.includes(t));
  const label = id => data.topics[id][siteLanguage()];
  const countLabel = count => siteText(count===1?'alumniCountOne':'alumniCount',{count});
  function linkFor(record) {
    if (!record.repository_verified || !record.repository_url) return null;
    try {
      const url = new URL(record.repository_url);
      return url.protocol === 'https:' ? url.href : null;
    } catch (_) { return null; }
  }
  function details() {
    panel.replaceChildren();
    const count = el('p', countLabel(points.filter(matches).length), 'alumni-count');
    panel.append(count);
    if (!points.some(matches)) { panel.append(el('h4',siteText('alumniEmptyTheme'))); return; }
    if (!selected) {
      panel.append(el('h4',siteText(activeTopics.size?'alumniChoose':'alumniChooseTheme')));
      if(activeTopics.size){
        const list=el('ul',undefined,'alumni-related');
        points.filter(matches).forEach(p=>{const r=records.get(p.id),li=el('li'),button=el('button',r.student);button.type='button';button.addEventListener('click',()=>choose(p.id));li.append(button,el('small',siteText(levels[r.level])+' · '+siteText(r.status==='ongoing'?'alumniOngoing':'alumniCompleted')));list.append(li);});
        panel.append(list);
      }
      return;
    }
    const p = points.find(p => p.id === selected), record = records.get(selected);
    panel.append(el('h4',record.student), el('p',siteText(levels[record.level])+' · '+siteText(record.status==='ongoing'?'alumniOngoing':'alumniCompleted')+(record.year?' · '+record.year:'')), el('p',record.status==='ongoing'?record.topic[siteLanguage()]:record.title,'alumni-work-title'));
    const tags = el('ul',undefined,'alumni-tags');
    p.topics.forEach(t => tags.append(el('li',label(t))));
    panel.append(tags);
    if (!p.topics.length) panel.append(el('p',siteText('alumniNoTopics')));
    const url = linkFor(record);
    if (url) {
      const a = el('a',siteText(record.level==='phd'?'supViewThesis':record.level==='masters'?'supViewDissertation':'supRepository')+' ↗','alumni-work-link');
      a.href=url; a.target='_blank'; a.rel='noopener noreferrer'; panel.append(a);
    } else if(record.status==='completed') panel.append(el('p',siteText('alumniNoLink')));
    panel.append(el('h5',siteText('alumniRelated')));
    const related = points.filter(q => q.id !== p.id && matches(q) && matches(p) && common(p,q).length);
    const list = el('ul',undefined,'alumni-related');
    related.forEach(q => {
      const li = el('li'), button = el('button', records.get(q.id).student);
      button.type='button'; button.addEventListener('click',()=>choose(q.id));
      li.append(button,el('small',common(p,q).map(label).join(' · '))); list.append(li);
    });
    panel.append(related.length?list:el('p',siteText('alumniNoRelated')));
  }
  const eligibleForLevel = (p,value) => records.has(p.id) && (statusSelect.value==='all'||records.get(p.id).status===statusSelect.value) && (value==='all' || (value==='graduate' ? ['masters','phd'].includes(records.get(p.id).level) : records.get(p.id).level===value));
  function renderThemes(value) {
    themes.replaceChildren();
    const eligible=data.nodes.filter(p=>eligibleForLevel(p,value));
    const reset=el('button',siteText('alumniClearFilters'),'alumni-topic');
    reset.type='button';reset.dataset.topic='all';reset.setAttribute('aria-pressed',String(!activeTopics.size));
    reset.addEventListener('click',()=>{activeTopics.clear();selected=null;render();themes.querySelector('[data-topic="all"]').focus({preventScroll:true});});
    themes.append(reset);
    for(const group of data.groups){
      const fieldset=el('fieldset',undefined,'alumni-topic-group');
      fieldset.append(el('legend',group.labels[siteLanguage()]));
      const buttons=el('div',undefined,'alumni-topic-options');
      for(const id of group.topics){
        if(!data.nodes.some(p=>p.topics.includes(id)))continue;
        const count=eligible.filter(p=>p.topics.includes(id)&&[...activeTopics].filter(t=>t!==id).every(t=>p.topics.includes(t))).length;
        const button=el('button',label(id)+' ('+count+')','alumni-topic');
        button.type='button';button.dataset.topic=id;
        button.setAttribute('aria-pressed',String(activeTopics.has(id)));
        button.setAttribute('aria-controls','alumni-nodes');
        button.setAttribute('aria-label',label(id)+' · '+countLabel(count));
        button.addEventListener('click',()=>{
          if(activeTopics.has(id))activeTopics.delete(id);else activeTopics.add(id);
          selected=null;render();themes.querySelector('[data-topic="'+id+'"]').focus({preventScroll:true});
        });
        buttons.append(button);
      }
      fieldset.append(buttons);themes.append(fieldset);
    }
  }
  function drawConnections(){
    svg.replaceChildren();lines=[];
    if(!activeTopics.size||!selected)return;
    const a=points.find(p=>p.id===selected);
    if(!a||!matches(a))return;
    for(const b of points){
      if(a.id===b.id||!matches(b)||!common(a,b).length)continue;
      const line=document.createElementNS('http://www.w3.org/2000/svg','line');
      line.classList.add('is-active');svg.append(line);lines.push({a,b,element:line});
    }
    position();
  }
  function choose(id) {
    selected=id;
    const p=points.find(p=>p.id===id);
    points.forEach(q=>{
      q.button.setAttribute('aria-pressed',String(q.id===id));
      q.button.classList.toggle('is-related',!!p && matches(p) && matches(q) && q.id!==id && common(p,q).length>0);
      q.button.classList.toggle('is-muted',!matches(q) || (!!p && matches(p) && q.id!==id && !common(p,q).length));
    });
    drawConnections();
    details();
  }
  function constrain(p,x,y) {
    const margin=(p.button.offsetWidth/2+6)/stage.clientWidth;
    const vertical=(p.button.offsetHeight/2+10)/stage.clientHeight;
    p.x=Math.max(margin,Math.min(1-margin,x)); p.y=Math.max(vertical,Math.min(1-vertical,y));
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
    const status=statusSelect.value||'all';
    statusSelect.replaceChildren(...Object.entries({all:'alumniAllStatuses',completed:'alumniCompleted',ongoing:'alumniOngoing'}).map(([id,key])=>new Option(siteText(key),id))); statusSelect.value=status;
    select.replaceChildren(...Object.entries(levels).map(([id,key])=>new Option(siteText(key),id))); select.value=value;
    nodesHost.replaceChildren(); svg.replaceChildren(); lines=[];
    renderThemes(value);
    points=data.nodes.filter(p=>eligibleForLevel(p,value)).map(p=>({...p}));
    themeStatus.textContent=(activeTopics.size?[...activeTopics].map(label).join(' + ')+' · '+countLabel(points.filter(matches).length)+'. ': '')+siteText(activeTopics.size?'alumniCombinationHint':'alumniChooseTheme');
    const mobile=stage.clientWidth<550, width=stage.clientWidth;
    layoutKey=String(Math.round(width));
    stage.dataset.compact=String(mobile);
    // Concentric ellipses retain a circular composition on narrow screens.
    // Measure every pair with a movement allowance before accepting the layout.
    const sizes=points.map(p=>records.get(p.id).level==='phd'?(mobile?64:86):records.get(p.id).level==='masters'?(mobile?52:66):(mobile?44:48));
    const gap=16, rings=Math.max(1,Math.min(Math.floor((width-30)/180),Math.ceil(Math.sqrt(points.length/7))));
    let height=Math.max(460,width), positions=[];
    for(let attempt=0;attempt<150;attempt++){
      positions=[];let offset=0;
      for(let ring=1;ring<=rings;ring++){
        const remaining=points.length-offset;
        const count=ring===rings?remaining:Math.round(points.length*ring/(rings*(rings+1)/2));
        const rx=Math.max(0,(width/2-55)*ring/rings), ry=(height/2-60)*ring/rings;
        for(let j=0;j<count;j++){
          const angle=-Math.PI/2+2*Math.PI*(j+.25*(ring%2))/count;
          positions.push({x:width/2+rx*Math.cos(angle),y:height/2+ry*Math.sin(angle)});
        }
        offset+=count;
      }
      const overlaps=positions.some((a,i)=>positions.slice(i+1).some((b,j)=>Math.hypot(a.x-b.x,a.y-b.y)<(sizes[i]+sizes[i+j+1])/2+gap));
      if(!overlaps)break;
      height+=40;
    }
    if(mobile && points.length){
      const radius=Math.max(44,width/2-44), spacing=Math.max(...sizes)+gap;
      const capacity=Math.max(2,Math.floor(Math.PI/Math.asin(Math.min(.99,spacing/(2*radius)))));
      const groups=Math.ceil(points.length/capacity), band=2*radius+spacing;
      height=Math.max(460,groups*band);positions=[];
      for(let group=0;group<groups;group++){
        const count=Math.min(capacity,points.length-group*capacity);
        for(let j=0;j<count;j++){
          const angle=-Math.PI/2+2*Math.PI*j/count;
          positions.push({x:width/2+(count===1?0:radius*Math.cos(angle)),y:(group+.5)*height/groups+(count===1?0:radius*Math.sin(angle))});
        }
      }
    }
    if(points.length===1)positions=[{x:width/2,y:height/2}];
    stage.style.height=height+'px';
    const surnames=new Map();
    points.forEach(p=>{const parts=records.get(p.id).student.trim().split(/\s+/);const surname=parts[parts.length-1];surnames.set(surname,(surnames.get(surname)||0)+1);});
    points.forEach((p,i)=>{
      const record=records.get(p.id), names=record.student.trim().split(/\s+/), surname=names[names.length-1];
      p.x=positions[i].x/width; p.y=positions[i].y/height;
      const button=el('button',undefined,'alumni-node');
      if(surnames.get(surname)>1)button.append(el('span',names[0][0]+'.','alumni-initial'));
      button.append(el('span',surname,'alumni-surname'));
      button.title=record.student+' · '+siteText(levels[record.level])+' · '+siteText(record.status==='ongoing'?'alumniOngoing':'alumniCompleted')+(record.year?' · '+record.year:'');
      button.type='button'; button.dataset.id=p.id; button.dataset.level=record.level; button.dataset.status=record.status; button.dataset.match=String(matches(p));
      button.setAttribute('aria-label',record.student+' · '+siteText(levels[record.level])+' · '+siteText(record.status==='ongoing'?'alumniOngoing':'alumniCompleted')+(record.year?' · '+record.year:''));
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
    if(!points.some(p=>p.id===selected))selected=null;
    choose(selected); position(); resume();
  }
  statusSelect.addEventListener('change',()=>{selected=null;render();});
  select.addEventListener('change',()=>{selected=null;render();});
  motion.addEventListener('click',()=>{paused=!paused;resume();});
  document.getElementById('alumni-reset').addEventListener('click',()=>{activeTopics.clear();selected=null;render();});
  document.addEventListener('site:language',render);
  reduced.addEventListener('change',()=>{paused=reduced.matches;resume();});
  document.addEventListener('visibilitychange',resume);
  new ResizeObserver(()=>{if(layoutKey!==String(Math.round(stage.clientWidth)))render();else position();}).observe(stage);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;resume();}).observe(stage);
  render();
})();
