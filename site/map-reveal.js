/* Local map identity preview: only public approved records and verified local logos. */
(() => {
  'use strict';
  const main=document.querySelector('.map-main');
  if(!main)return;
  const entries=window.SITE_COLLABORATIONS.filter(r=>r.public===true&&r.scope!=='negotiation'&&!r.location_pending);
  const logos=window.SITE_MAP_INSTITUTIONS.logos;
  const cityName=name=>window.SITE_MAP_INSTITUTIONS.city_labels?.[name]?.[siteLanguage()]||name;
  const NS='http://www.w3.org/2000/svg';
  const svgNode=tag=>document.createElementNS(NS,tag);
  const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
  const overlay=el('div',null,'map-reveal-layer');
  const connector=svgNode('svg');connector.classList.add('map-reveal-connector');connector.setAttribute('aria-hidden','true');
  const line=svgNode('path');line.setAttribute('pathLength','1');connector.append(line);
  const card=el('div',null,'map-reveal-card');card.id='map-reveal-card';card.hidden=true;card.setAttribute('role','region');
  overlay.append(connector,card);main.append(overlay);
  let current=null,pinned=false,closeTimer=0;
  function close(){if(current)current.node.setAttribute('aria-expanded','false');current=null;pinned=false;card.hidden=true;overlay.classList.remove('is-open');}
  function position(){
    if(!current)return;
    const a=current.node.getBoundingClientRect(),m=main.getBoundingClientRect();
    if(!a.width||!a.height){close();return;}
    const x=a.x+a.width/2-m.x,y=a.y+a.height/2-m.y;
    const w=Math.min(300,m.width-24);card.style.width=w+'px';
    const left=Math.max(12,Math.min(m.width-w-12,x+22));
    const h=card.offsetHeight,above=y>h+75;
    const top=Math.max(12,Math.min(m.height-h-12,above?y-h-42:y+42));
    card.style.left=left+'px';card.style.top=top+'px';
    const endX=Math.max(left+12,Math.min(left+w-12,x)),endY=above?top+h:top;
    line.setAttribute('d',`M${x},${y} L${x},${endY+(above?18:-18)} L${endX},${endY}`);
  }
  function show(node,records,pin=false){
    clearTimeout(closeTimer);
    if(pinned&&!pin&&current?.node!==node)return;
    if(current&&current.node!==node)current.node.setAttribute('aria-expanded','false');
    current={node,records};overlay.dataset.kind=(node.classList.contains('brazil-state')||node.classList.contains('france-region')||node.classList.contains('europe-region'))?'state':'institution';pinned=pin||pinned;card.replaceChildren();card.hidden=false;
    const reunionArea=node.classList.contains('france-territory')&&node.dataset.territory==='REU';
    card.setAttribute('aria-label',reunionArea?siteText('mapReunion'):cityName(records[0].city)||records[0].institution);
    const closeButton=el('button','×','map-reveal-close');closeButton.type='button';closeButton.setAttribute('aria-label',siteText('mapRevealClose'));
    closeButton.addEventListener('click',()=>{const source=current.node;source.focus();close();});card.append(closeButton);
    card.append(el('p',reunionArea?siteText('mapReunion'):(node.classList.contains('brazil-state')||node.classList.contains('france-region'))?node.dataset.name:node.classList.contains('europe-region')?node.getAttribute('aria-label'):cityName(records[0].city),'map-reveal-city'));
    const unique=[...new Map(records.map(r=>[r.institution,r])).values()];
    for(const r of unique){
      const button=el('button',null,'map-reveal-institution');button.type='button';
      const logo=logos[r.id]||records.map(q=>logos[q.id]).find((url,i)=>records[i].institution===r.institution&&url);
      const associated=window.SITE_MAP_INSTITUTIONS.associated_logos?.[r.id]||[];
      if(logo||associated.length){
        const images=el('span',null,'map-institution-logos');
        for(const item of [...(logo?[{src:logo,name:''}]:[]),...associated]){
          const img=el('img');img.src=item.src;img.alt=item.name;img.width=80;img.height=38;images.append(img);
        }
        button.append(images);
      }
      button.append(el('span',r['institution_'+siteLanguage()]||r.institution));
      button.addEventListener('click',()=>{
        const country=document.getElementById('map-country');country.value=r.country;country.dispatchEvent(new Event('change',{bubbles:true}));
        const city=document.getElementById('map-city');city.value=r.city;city.dispatchEvent(new Event('change',{bubbles:true}));
        const target=[...document.querySelectorAll('#collaboration-cards details')].find(d=>d.querySelector('summary').textContent.includes(r['institution_'+siteLanguage()]||r.institution));
        if(target){target.open=true;target.querySelector('summary').focus({preventScroll:true});target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'nearest'});}
        pinned=true;
      });card.append(button);
    }
    node.setAttribute('aria-expanded','true');position();
    overlay.classList.remove('is-open');requestAnimationFrame(()=>{if(current)overlay.classList.add('is-open');});
  }
  function delayedClose(){clearTimeout(closeTimer);closeTimer=setTimeout(()=>{if(!pinned&&!card.contains(document.activeElement))close();},220);}
  function bind(node,records){
    if(!records.length)return;
    node.setAttribute('aria-controls',card.id);node.setAttribute('aria-expanded','false');
    node.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')show(node,records);});
    node.addEventListener('pointerleave',delayedClose);
    node.addEventListener('focus',()=>show(node,records));
    node.addEventListener('blur',delayedClose);
    node.addEventListener('click',()=>show(node,records,true));
  }
  card.addEventListener('pointerenter',()=>clearTimeout(closeTimer));card.addEventListener('pointerleave',delayedClose);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&current){e.preventDefault();const source=current.node;if(card.contains(document.activeElement))source.focus();close();}});
  document.addEventListener('pointerdown',e=>{if(current&&!card.contains(e.target)&&!current.node.contains(e.target))close();});
  document.addEventListener('site:language',()=>{if(current)show(current.node,current.records,pinned);});
  document.querySelectorAll('[data-map]').forEach(b=>b.addEventListener('click',close));
  document.getElementById('map-world').addEventListener('scroll',()=>{if(current)position();},{passive:true});
  window.addEventListener('resize',position);
  new ResizeObserver(position).observe(document.getElementById('world-map-stage'));
  // Cities use the same public coordinates and projection as the existing map.
  for(const node of document.querySelectorAll('#map-brazil .map-marker,#map-france .map-marker')){
    bind(node,entries.filter(r=>r.country===node.dataset.country&&r.city===node.dataset.city));
  }
  const countries=new Map();
  for(const r of entries){if(!countries.has(r.country))countries.set(r.country,[]);countries.get(r.country).push(r);}
  function selectCountry(code){
    const control=document.getElementById('map-country');control.value=code;control.dispatchEvent(new Event('change',{bubbles:true}));
  }
  function markerFor(records,host,cls){
    const r=records[0],node=svgNode('g');node.classList.add('map-marker',cls);node.dataset.country=r.country;
    node.setAttribute('transform',`translate(${20+(r.lon+180)*3.2} ${20+(83.64513-r.lat)*3.2})`);
    node.setAttribute('role','button');node.setAttribute('tabindex','0');
    const hit=svgNode('circle');hit.setAttribute('r','10');hit.classList.add('marker-hit');
    const circle=svgNode('circle');circle.setAttribute('r','3.5');circle.classList.add('outer');node.append(hit,circle);host.append(node);
    return node;
  }
  function labelCountries(){
    for(const node of document.querySelectorAll('.map-marker[data-city]'))node.setAttribute('aria-label',cityName(node.dataset.city));
    for(const node of document.querySelectorAll('.world-country-marker,.europe-country-marker')){
      const option=[...document.getElementById('map-country').options].find(o=>o.value===node.dataset.country);
      const countryPath=document.querySelector('#map-world .country[data-code='+node.dataset.country+']');
      node.setAttribute('aria-label',option?.textContent||countryPath.getAttribute('aria-label'));
    }
  }
  const hint=el('div',null,'map-country-hint');hint.id='map-country-hint';hint.setAttribute('role','tooltip');hint.hidden=true;main.append(hint);
  function hideHint(){hint.hidden=true;}
  function showHint(path,event){
    hint.textContent=siteText('mapEnterCollaborations');hint.hidden=false;
    const m=main.getBoundingClientRect(),b=path.getBoundingClientRect();
    const x=event?.clientX??(b.x+b.width/2),y=event?.clientY??(b.y+b.height/2);
    hint.style.left=Math.max(8,Math.min(m.width-hint.offsetWidth-8,x-m.x+14))+'px';
    hint.style.top=Math.max(8,Math.min(m.height-hint.offsetHeight-8,y-m.y-40))+'px';
  }
  const worldCountries=[...document.querySelectorAll('#map-world .country.has-partners')];
  function labelWorldActions(){
    for(const path of worldCountries){
      path.setAttribute('aria-description',siteText('mapEnterCollaborations'));
      path.setAttribute('aria-describedby',hint.id);
    }
    if(!hint.hidden)hint.textContent=siteText('mapEnterCollaborations');
  }
  for(const path of worldCountries){
    path.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')showHint(path,e);});
    path.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')showHint(path,e);});
    path.addEventListener('pointerleave',hideHint);
    path.addEventListener('focus',()=>showHint(path));path.addEventListener('blur',hideHint);path.addEventListener('click',hideHint);
  }
  document.querySelectorAll('[data-map]').forEach(b=>b.addEventListener('click',hideHint));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hideHint();});
  labelWorldActions();document.addEventListener('site:language',labelWorldActions);
  const europeMap=document.getElementById('map-europe'),europeHost=document.getElementById('europe-markers');
  let allEurope=false,activeEurope=null;
  const europeButton=el('button',null,'map-brazil-all');europeButton.id='map-europe-all';europeButton.type='button';
  const europeToolbar=el('div',null,'map-brazil-options');europeToolbar.hidden=true;europeToolbar.append(europeButton);document.querySelector('.map-toolbar').after(europeToolbar);
  function renderEuropeMode(){
    europeButton.textContent=siteText(allEurope?'mapExploreCountries':'mapAllCollaborations');europeButton.setAttribute('aria-pressed',String(allEurope));
    for(const node of europeHost.querySelectorAll('.map-marker'))node.style.display=allEurope||node.dataset.country===activeEurope?'inline':'none';
    for(const path of europeMap.querySelectorAll('.country.has-partners'))path.classList.toggle('region-explored',path.dataset.code===activeEurope);
  }
  const europeCities=new Map();
  for(const r of entries){
    if(!window.SITE_MAP_INSTITUTIONS.europe_countries.includes(r.country)||r.territory==='REU')continue;
    const key=r.country+'|'+r.city;if(!europeCities.has(key))europeCities.set(key,[]);europeCities.get(key).push(r);
  }
  for(const records of europeCities.values()){
    const r=records[0],layout=window.SITE_MAP_INSTITUTIONS.europe_country_layouts[r.country],node=markerFor(records,europeHost,'europe-city-marker');
    const [x,y,w,h]=layout.box,[west,south,east,north]=layout.geo;
    // PPT artwork is schematic: fit existing city coordinates within each country's drawing.
    node.setAttribute('transform',`translate(${x+(r.lon-west)/(east-west)*w} ${y+(north-r.lat)/(north-south)*h})`);
    node.dataset.city=r.city;node.setAttribute('aria-label',cityName(r.city));
    node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectCountry(r.country);show(node,records,true);}});
    node.addEventListener('click',()=>selectCountry(r.country));bind(node,records);
  }
  for(const path of europeMap.querySelectorAll('.country.has-partners')){
    const records=(countries.get(path.dataset.code)||[]).filter(r=>r.territory!=='REU');if(!records.length)continue;
    const explore=()=>{if(activeEurope!==path.dataset.code)close();activeEurope=path.dataset.code;renderEuropeMode();};
    path.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')explore();});path.addEventListener('focus',explore);path.addEventListener('click',explore);
    bind(path,records);
  }
  europeButton.addEventListener('click',()=>{close();allEurope=!allEurope;activeEurope=null;renderEuropeMode();});
  document.querySelectorAll('[data-map]').forEach(button=>button.addEventListener('click',()=>{europeToolbar.hidden=button.dataset.map!=='europe';if(europeToolbar.hidden){activeEurope=null;renderEuropeMode();}}));
  document.addEventListener('site:language',renderEuropeMode);renderEuropeMode();
  labelCountries();document.addEventListener('site:language',labelCountries);
  const brazilMap=document.getElementById('map-brazil');
  let allBrazil=false,activeState=null;
  const allButton=el('button',null,'map-brazil-all');allButton.type='button';allButton.id='map-brazil-all';allButton.setAttribute('aria-pressed','false');
  const toolbar=el('div',null,'map-brazil-options');toolbar.hidden=true;toolbar.append(allButton);
  document.querySelector('.map-toolbar').after(toolbar);
  function renderBrazilMode(){
    allButton.textContent=siteText(allBrazil?'mapExploreStates':'mapAllCollaborations');
    allButton.setAttribute('aria-pressed',String(allBrazil));
    brazilMap.classList.toggle('show-all-collaborations',allBrazil);
    for(const marker of brazilMap.querySelectorAll('.map-marker')){const exposed=allBrazil||marker.dataset.state===activeState;marker.classList.toggle('state-exposed',exposed);marker.style.display=exposed?'inline':'none';marker.style.pointerEvents=exposed?'auto':'none';}
    for(const state of document.querySelectorAll('.brazil-state'))state.classList.toggle('state-explored',state.dataset.state===activeState);
  }
  allButton.addEventListener('click',()=>{close();allBrazil=!allBrazil;activeState=null;renderBrazilMode();});
  document.addEventListener('site:language',renderBrazilMode);
  document.querySelectorAll('[data-map]').forEach(button=>button.addEventListener('click',()=>{toolbar.hidden=button.dataset.map!=='brazil';if(button.dataset.map!=='brazil'){activeState=null;renderBrazilMode();}}));
  function exploreState(state){
    if(activeState!==state.dataset.state)close();
    activeState=state.dataset.state;renderBrazilMode();
  }
  renderBrazilMode();
  const franceMap=document.getElementById('map-france');
  let allFrance=false,activeFrance=null,franceReady=false;
  const franceButton=el('button',null,'map-brazil-all');franceButton.type='button';franceButton.id='map-france-all';
  const franceToolbar=el('div',null,'map-brazil-options');franceToolbar.hidden=true;franceToolbar.append(franceButton);document.querySelector('.map-toolbar').after(franceToolbar);
  function renderFranceMode(){
    franceButton.textContent=siteText(allFrance?'mapExploreRegions':'mapAllCollaborations');franceButton.setAttribute('aria-pressed',String(allFrance));
    const territory=document.getElementById('map-territory').value;
    for(const marker of franceMap.querySelectorAll('.map-marker')){
      const eligible=!territory||marker.dataset.territory===territory;
      marker.style.display=eligible&&(allFrance||marker.dataset.region===activeFrance)?'inline':'none';
    }
    for(const region of franceMap.querySelectorAll('.france-region'))region.classList.toggle('region-explored',region.dataset.region===activeFrance);
  }
  function prepareFrance(){
    if(franceReady||franceMap.hidden)return;franceReady=true;
    const reunion=franceMap.querySelector('.france-territory[data-territory=REU]');
    const reunionRecords=entries.filter(r=>r.country==='FRA'&&r.territory==='REU');
    for(const marker of franceMap.querySelectorAll('.map-marker[data-territory=REU]'))marker.dataset.region='REU';
    const exploreReunion=()=>{const territory=document.getElementById('map-territory');if(territory.value==='MET'){territory.value='REU';territory.dispatchEvent(new Event('change',{bubbles:true}));}if(activeFrance!=='REU')close();activeFrance='REU';renderFranceMode();};
    reunion.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')exploreReunion();});
    reunion.addEventListener('focus',exploreReunion);reunion.addEventListener('click',exploreReunion);
    bind(reunion,reunionRecords);
    for(const region of franceMap.querySelectorAll('.france-region')){
      const members=[];
      for(const marker of franceMap.querySelectorAll('.map-marker[data-territory=MET]')){
        const m=marker.transform.baseVal.consolidate().matrix;
        if(!region.isPointInFill(new DOMPoint(m.e,m.f)))continue;
        marker.dataset.region=region.dataset.region;
        members.push(...entries.filter(r=>r.country==='FRA'&&r.city===marker.dataset.city));
      }
      if(!members.length)continue;
      region.classList.add('has-institutions');region.dataset.name=[...new Set(members.map(r=>cityName(r.city)))].join(' · ');
      region.setAttribute('role','button');region.setAttribute('tabindex','0');region.setAttribute('aria-label',region.dataset.name);
      const explore=()=>{const territory=document.getElementById('map-territory');if(territory.value==='REU'){territory.value='MET';territory.dispatchEvent(new Event('change',{bubbles:true}));}if(activeFrance!==region.dataset.region)close();activeFrance=region.dataset.region;renderFranceMode();};
      region.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')explore();});region.addEventListener('focus',explore);region.addEventListener('click',explore);
      region.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();explore();show(region,members,true);}});bind(region,members);
    }
    renderFranceMode();
  }
  franceButton.addEventListener('click',()=>{close();allFrance=!allFrance;activeFrance=null;renderFranceMode();});
  document.querySelectorAll('[data-map]').forEach(button=>button.addEventListener('click',()=>{franceToolbar.hidden=button.dataset.map!=='france';if(!franceToolbar.hidden)prepareFrance();else{activeFrance=null;renderFranceMode();}}));
  document.getElementById('map-territory').addEventListener('change',()=>{close();activeFrance=document.getElementById('map-territory').value==='REU'?'REU':null;renderFranceMode();});
  document.addEventListener('site:language',()=>{
    for(const region of franceMap.querySelectorAll('.france-region.has-institutions')){
      const cities=[...franceMap.querySelectorAll('.map-marker')].filter(n=>n.dataset.region===region.dataset.region).map(n=>cityName(n.dataset.city));
      region.dataset.name=cities.join(' · ');region.setAttribute('aria-label',region.dataset.name);
    }
    renderFranceMode();
    if(current)show(current.node,current.records,pinned);
  });renderFranceMode();
  const states=[...document.querySelectorAll('.brazil-state')];
  let statesReady=false;
  function prepareStates(){
  if(statesReady||document.getElementById('map-brazil').hidden)return;
  statesReady=true;toolbar.hidden=false;
  for(const state of states){
    const members=entries.filter(r=>r.country==='BRA'&&state.isPointInFill(new DOMPoint((r.lon+76)*11.2+32,(6-r.lat)*11.2+23)));
    if(!members.length)continue;
    state.style.setProperty('--state-color','#b8d0b4');state.classList.add('has-institutions');
    state.setAttribute('role','button');state.setAttribute('tabindex','0');state.setAttribute('aria-label',state.dataset.name);
    const cities=new Set(members.map(r=>r.city));
    for(const marker of brazilMap.querySelectorAll('.map-marker'))if(cities.has(marker.dataset.city))marker.dataset.state=state.dataset.state;
    state.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')exploreState(state);});
    state.addEventListener('focus',()=>exploreState(state));
    state.addEventListener('click',()=>exploreState(state));

    state.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(state,members,true);}});bind(state,members);
  }
  }
  document.querySelector('[data-map=brazil]').addEventListener('click',prepareStates);
  prepareStates();
})();
