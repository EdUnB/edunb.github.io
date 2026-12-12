/* Optional, interruptible animation of a conceptual model, never personal impact data. */
(() => {
  'use strict';
  const section=document.getElementById('sustainable-development');if(!section||!window.SITE_SDGS)return;
  const stage=section.querySelector('.sdg-stage'),svg=section.querySelector('.sdg-cake');stage.id='sdg-stage';
  const replay=document.getElementById('sdg-replay'),pause=document.getElementById('sdg-pause');
  replay.setAttribute('aria-controls','sdg-stage');pause.setAttribute('aria-controls','sdg-stage');
  const motion=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:650px)');
  const goals=window.SITE_SDGS.goals;
  const layerKeys={biosphere:'sdgBiosphere',society:'sdgSociety',economy:'sdgEconomy',partnership:'sdgPartnership'};
  const finalPoints={1:[55, 295],2:[675, 295],3:[765, 295],4:[675, 390],5:[765, 390],6:[765, 500],7:[145, 295],8:[120, 160],9:[215, 160],10:[605, 160],11:[55, 390],12:[700, 160],13:[765, 600],14:[55, 500],15:[55, 600],16:[145, 390],17:[410, 55]};
  const tierY={biosphere:530,society:340,economy:175};
  let frame=0,start=0,elapsed=0,progress=1,playing=false,paused=false,layer='all',goalId=6,observer=null,phaseKey='sdgOpenPhase';
  const duration=9000;
  const clamp=value=>Math.max(0,Math.min(1,value));
  const ease=value=>{const t=clamp(value);return t*t*(3-2*t);};
  const mix=(a,b,t)=>a+(b-a)*t;
  const label=goal=>siteText('sdgGoalLabel',{number:goal.id,goal:goal.name[siteLanguage()]});
  const elements=new Map([...stage.querySelectorAll('[data-sdg-goal]')].map(el=>[Number(el.dataset.sdgGoal),el]));
  function phase(key){
    if(key===phaseKey)return;
    phaseKey=key;const node=document.getElementById('sdg-phase');node.dataset.i18n=key;node.textContent=siteText(key);
  }
  function draw(value){
    progress=clamp(value);if(!stage.isConnected||!stage.clientWidth)return;
    stage.dataset.colorsRevealed=String(progress===1);
    const width=stage.clientWidth,height=svg.getBoundingClientRect().height;
    const fold=ease((progress-.2)/.27),open=ease((progress-.56)/.33);
    phase(progress<.2?'sdgGridPhase':progress<.56?'sdgCompactPhase':'sdgOpenPhase');
    stage.dataset.phase=progress<.2?'grid':progress<.56?'compact':'open';
    for(const [name,y] of Object.entries(tierY)){
      const group=svg.querySelector('[data-sdg-tier='+name+']');group.setAttribute('transform',`translate(410 ${mix(310,y,open)})`);group.style.opacity=fold;
      const text=group.querySelector('text');text.style.opacity=open;text.style.fontSize=(mobile.matches?15*820/width:25)+'px';text.setAttribute('y',mobile.matches&&name==='economy'?-70:6);
    }
    svg.querySelector('.sdg-axis').style.opacity=open;
    goals.forEach((goal,index)=>{
      const row=Math.floor(index/6),col=index%6,n=row===2?5:6;
      const grid=mobile.matches?[82+164*(index%5),110+Math.floor(index/5)*105]:[410+(col-(n-1)/2)*92,175+row*120];
      const angle=(-90+index*360/17)*Math.PI/180;
      const compact=[410+340*Math.cos(angle),310+215*Math.sin(angle)];
      const end=finalPoints[goal.id];
      const folded=[mix(grid[0],compact[0],fold)*width/820,mix(grid[1],compact[1],fold)*height/680];
      const destination=mobile.matches?[(index%4+.5)*width/4,height+48+Math.floor(index/4)*74]:[end[0]*width/820,end[1]*height/680];
      const el=elements.get(goal.id);
      el.style.left=mix(folded[0],destination[0],open)+'px';el.style.top=mix(folded[1],destination[1],open)+'px';
      const initialSize=mobile.matches?34:Math.min(70,width*.085);
      el.style.width=el.style.height=mix(initialSize,mobile.matches?62:Math.min(70,width*.085),open)+'px';
    });
  }
  function controls(){
    stage.dataset.animating=String(playing);stage.dataset.paused=String(paused);
    replay.hidden=motion.matches;pause.hidden=!playing||motion.matches;
    pause.setAttribute('aria-pressed',String(paused));pause.textContent=siteText(paused?'sdgResume':'sdgPause');
  }
  function finish(){cancelAnimationFrame(frame);playing=false;paused=false;elapsed=duration;observer?.disconnect();draw(1);controls();}
  function panel(){
    const selected=goalId===null?null:goals.find(g=>g.id===goalId);
    const title=document.getElementById('sdg-panel-title'),description=document.getElementById('sdg-panel-description');
    const key=layer==='all'?'sdgAll':layerKeys[layer];
    title.removeAttribute('data-i18n');description.removeAttribute('data-i18n');
    title.textContent=selected?label(selected):siteText(layer==='all'?'sdgAllTitle':key);const editorial=window.SITE_SDGS.exploration.find(row=>row.id===goalId);description.textContent=editorial.description[siteLanguage()];
    const contribution=document.getElementById('sdg-contribution');contribution.hidden=!editorial.contribution;document.getElementById('sdg-contribution-text').textContent=editorial.contribution?.[siteLanguage()]||'';
    for(const goal of goals){
      section.querySelector('[data-sdg-name=\"'+goal.id+'\"]').textContent=goal.name[siteLanguage()];
      const el=elements.get(goal.id);el.setAttribute('aria-label',label(goal));el.title=label(goal);
      el.classList.remove('is-muted');
      if(goal.id===goalId)el.setAttribute('aria-current','true');else el.removeAttribute('aria-current');
      const image=el.querySelector('img');if(image.getAttribute('src')!==goal.icons[siteLanguage()])image.src=goal.icons[siteLanguage()];
    }
    const selectedIcon=document.getElementById('sdg-selected-icon');selectedIcon.hidden=!selected;
    if(selected){selectedIcon.src=selected.icons[siteLanguage()];selectedIcon.alt=label(selected);}else{selectedIcon.removeAttribute('src');selectedIcon.alt='';}
    const link=document.getElementById('sdg-official-goal');link.hidden=!selected;
    if(selected)link.href=selected.url;else link.removeAttribute('href');
  }
  function tick(now){
    if(!playing||paused)return;elapsed=Math.max(0,Math.min(duration,now-start));draw(elapsed/duration);
    if(elapsed<duration)frame=requestAnimationFrame(tick);else finish();
  }
  function play(){
    cancelAnimationFrame(frame);observer?.disconnect();layer='all';goalId=6;panel();
    if(motion.matches){finish();return;}
    playing=true;paused=false;elapsed=0;start=performance.now();draw(0);controls();frame=requestAnimationFrame(tick);
  }
  function togglePause(){
    if(!playing)return;
    paused=!paused;
    if(paused){cancelAnimationFrame(frame);elapsed=Math.max(0,Math.min(duration,performance.now()-start));}
    else{start=performance.now()-elapsed;frame=requestAnimationFrame(tick);}
    controls();
  }
  replay.addEventListener('click',play);pause.addEventListener('click',togglePause);
  section.addEventListener('click',event=>{
    const target=event.target.closest('[data-sdg-goal],[data-sdg-select]');if(!target)return;
    event.preventDefault();finish();
    if(target.dataset.sdgGoal||target.dataset.sdgSelect){goalId=Number(target.dataset.sdgGoal||target.dataset.sdgSelect);layer=goals.find(g=>g.id===goalId).layer;}
    panel();
    if(target.dataset.sdgSelect)document.getElementById('sdg-panel-title').focus();
  });
  stage.addEventListener('focusin',event=>{if(event.target.closest('[data-sdg-goal]')&&playing)finish();});
  document.addEventListener('site:language',()=>{panel();document.getElementById('sdg-phase').textContent=siteText(phaseKey);controls();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing&&!paused)togglePause();});
  motion.addEventListener('change',()=>{if(motion.matches)finish();controls();});
  new ResizeObserver(()=>draw(progress)).observe(stage);
  panel();controls();draw(1);
  if(!motion.matches&&'IntersectionObserver' in window){observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))play();},{threshold:.2});observer.observe(stage);}
})();
