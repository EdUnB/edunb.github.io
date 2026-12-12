const {spawn} = require('node:child_process');
const {once} = require('node:events');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'academic-browser-'));
const baseUrl = process.argv[2] || 'http://127.0.0.1:8000/';
assert.equal(new URL(baseUrl).hostname,'127.0.0.1');
const browser = spawn(process.env.BROWSER_EXE || 'C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
  '--disable-background-networking', '--remote-debugging-port=0',
  '--user-data-dir=' + profile, 'about:blank',
], {windowsHide:true, stdio:['ignore','ignore','pipe']});
const timer = setTimeout(() => { console.error('Browser audit timed out'); browser.kill(); process.exit(1); }, 120000);
let socket;
async function main() {
  const endpoint = await new Promise((resolve,reject) => {
    let stderr = '';
    browser.stderr.on('data', data => {
      stderr += data;
      const match = stderr.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) resolve(new URL(match[1]));
    });
    browser.once('error',reject);
    browser.once('exit',code => reject(new Error('Chrome exited '+code+' '+stderr)));
  });
  const targets = await (await fetch('http://' + endpoint.host + '/json/list')).json();
  socket = new WebSocket(targets.find(target => target.type === 'page').webSocketDebuggerUrl);
  await once(socket,'open');
  let id=0;
  const pending = new Map();
  const errors = [];
  socket.addEventListener('message', ({data}) => {
    const message = JSON.parse(data);
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.exception?.description || message.params.exceptionDetails.text);
    if (!message.id) return;
    const {resolve,reject} = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
  });
  const cdp = (method,params={}) => new Promise((resolve,reject) => {
    pending.set(++id,{resolve,reject});
    socket.send(JSON.stringify({id,method,params}));
  });
  async function evaluate(expression) {
    const response = await cdp('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
    if (response.exceptionDetails) throw new Error(response.exceptionDetails.exception?.description);
    return response.result.value;
  }
  async function key(key,code,virtualKey) {
    const params={key,code,windowsVirtualKeyCode:virtualKey,nativeVirtualKeyCode:virtualKey};
    await cdp('Input.dispatchKeyEvent',{type:key === 'Enter' ? 'keyDown' : 'rawKeyDown', text:key === 'Enter' ? '\r' : '', ...params});
    await cdp('Input.dispatchKeyEvent',{type:'keyUp',...params});
  }
  async function tap(selector) {
    const point = await evaluate(`(async () => {
      const node=document.querySelector(${JSON.stringify(selector)});
      node.scrollIntoView({block:'center',behavior:'instant'});
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const rect=node.getBoundingClientRect();
      return {x:rect.x+rect.width/2,y:rect.y+rect.height/2};
    })()`);
    await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
    await new Promise(resolve=>setTimeout(resolve,60));
    await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await new Promise(resolve=>setTimeout(resolve,350));
  }



  await cdp('Runtime.enable');
  await cdp('Page.enable');
  await cdp('Emulation.setFocusEmulationEnabled',{enabled:true});
  await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await cdp('Network.enable');
  const failedAssets = [];
  socket.addEventListener('message', ({data}) => {
    const message = JSON.parse(data);
    if (message.method === 'Network.responseReceived') {
      const response = message.params.response;
      if (response.url.startsWith(baseUrl) && response.status >= 400) failedAssets.push(response.url);
    }
  });
  await cdp('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
  async function click(selector) { await evaluate('(() => {const node=document.querySelector('+JSON.stringify(selector)+');if(typeof node.click==="function")node.click();else node.dispatchEvent(new MouseEvent("click",{bubbles:true}));})()'); }
  async function select(selector,value) {
    await evaluate("(() => { const s=document.querySelector("+JSON.stringify(selector)+"); s.value="+JSON.stringify(value)+"; s.dispatchEvent(new Event('change',{bubbles:true})); })()");
  }
  async function search(value) {
    await evaluate("(() => { const s=document.querySelector('#publication-search'); s.value="+JSON.stringify(value)+"; s.dispatchEvent(new Event('input',{bubbles:true})); })()");
  }
  async function screenshot(name) {
    if (!process.env.AUDIT_SCREENSHOTS) return;
    await new Promise(resolve=>setTimeout(resolve,180));
    const {data} = await cdp('Page.captureScreenshot',{format:'png'});
    fs.writeFileSync(path.join(process.env.AUDIT_SCREENSHOTS,name+'.png'),Buffer.from(data,'base64'));
  }

  const pages=['index.html','profile.html','research.html','network.html','supervision.html','tools.html','sustainability.html'];
  async function waitFor(expression, attempts=90){for(let n=0;n<attempts;n++){try{if(await evaluate(expression))return;}catch{}await new Promise(r=>setTimeout(r,50));}throw new Error('Page state not ready: '+expression);}
  async function go(page){await cdp('Page.navigate',{url:new URL(page,baseUrl).href});await waitFor("document.readyState==='complete' && typeof siteLanguage==='function' && document.querySelector('#year')?.textContent");}
  async function language(code){await click('[data-lang='+code+']');assert.equal(await evaluate('siteLanguage()'),code);}
  async function overflow(){await evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");assert.equal(await evaluate('document.documentElement.scrollWidth'),await evaluate('document.documentElement.clientWidth'),'horizontal overflow '+JSON.stringify(await evaluate("({path:location.pathname,lang:siteLanguage(),items:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>document.documentElement.clientWidth+2}).slice(0,8).map(e=>({tag:e.tagName,cls:e.className,id:e.id,text:e.textContent.slice(0,50),parent:e.parentElement.className,width:e.getBoundingClientRect().width,right:e.getBoundingClientRect().right}))})")));}
  await go('index.html');await language('en');
  assert.equal(await evaluate("document.querySelectorAll('#primary-nav>a').length"),7);
  assert.equal(await evaluate("document.querySelectorAll('main>section').length"),2);
  assert.equal(await evaluate("document.querySelector('#publications')"),null);
  assert.equal(await evaluate("document.querySelectorAll('.home-page-card').length"),5);
  await click('[data-topic=bio]');
  assert.equal(await evaluate("document.querySelectorAll('.research-keyword').length>0"),true);
  await click('.network-reset');
  await evaluate("document.querySelector('[data-topic=thermo]').focus()");await key('Enter','Enter',13);
  assert.equal(await evaluate("document.querySelector('[data-topic=thermo]').getAttribute('aria-pressed')"),'true');
  assert(await evaluate("getComputedStyle(document.querySelector('.hero-logo-lea'),'::after').clipPath==='inset(0px 0px 0px 47%)' && document.querySelector('.hero-logo-lea img').getBoundingClientRect().width>=98 && document.querySelector('.hero-logo-pcmec img').getBoundingClientRect().width>=110"),'Home lab marks enlarged without mask on LEA symbol');
  assert(await evaluate("Promise.all([...document.querySelectorAll('.hero-institution-logos img,.hero-cnpq-logo')].map(i=>i.decode().then(()=>i.naturalWidth>0))).then(r=>r.every(Boolean))"),'Home institutional and CNPq images loaded');
  await screenshot('five-pages-home');
  assert(await evaluate("!document.querySelector('#sustainable-development') && !document.querySelector('script[src*=\"sdg-cake\"]')"),'Home excludes SDG block and script');
  await go('sustainability.html');
  assert.equal(await evaluate("document.querySelectorAll('[data-sdg-goal]').length"),17);
  assert(await evaluate("document.body.dataset.sitePage==='sustainability' && !document.querySelector('.home-directory')"),'Independent SDG page');
  assert.equal(await evaluate("document.querySelector('#sdg-replay').hidden"),true);
  assert(await evaluate("!document.querySelector('[data-sdg-filter]') && !document.querySelector('#sdg-help')"),'Layer controls and instruction removed');
  await evaluate("document.querySelector('[data-sdg-goal=\"7\"]').focus()");await key('Enter','Enter',13);
  assert.equal(await evaluate("document.querySelector('[data-sdg-goal=\"7\"]').getAttribute('aria-current')"),'true');
  assert.equal(await evaluate("document.querySelector('#sdg-official-goal').href"),'https://sdgs.un.org/goals/goal7');
  for(const code of ['en','pt','fr','zh']){
    await language(code);
    assert.equal(await evaluate("document.querySelector('#sdg-panel-title').textContent===siteText('sdgGoalLabel',{number:7,goal:SITE_SDGS.goals[6].name[siteLanguage()]})"),true);
    assert.equal(await evaluate("document.querySelector('[data-sdg-goal=\"7\"] img').getAttribute('src')==='assets/sdgs/'+siteLanguage()+'/7.png'"),true);
    assert.equal(await evaluate("Promise.all([...document.querySelectorAll('.sdg-goal img')].map(i=>{i.loading='eager';return i.decode().then(()=>i.naturalWidth>0).catch(()=>false)})).then(r=>r.every(Boolean))"),true);
  }
  for(const code of ['en','pt','fr','zh']){
    await language(code);
    for(const goal of [4,5,6,7,9,11,12,13,17]){
      await click('[data-sdg-goal="'+goal+'"]');
      assert(await evaluate("!document.getElementById('sdg-contribution').hidden && document.getElementById('sdg-contribution-text').textContent===SITE_SDGS.exploration.find(r=>r.id==="+goal+").contribution[siteLanguage()]"),'Approved goal contribution localized');
    }
    await click('[data-sdg-goal="14"]');
    assert(await evaluate("document.getElementById('sdg-contribution').hidden && document.getElementById('sdg-contribution-text').textContent==='' && document.getElementById('sdg-panel-description').textContent===SITE_SDGS.exploration[13].description[siteLanguage()]"),'Unconfirmed goals have only their general explanation');
  }
  await language('en');await click('[data-sdg-goal=\"6\"]');
  await evaluate("document.querySelector('.sdg-stage').scrollIntoView({block:'center',behavior:'instant'})");
  assert(await evaluate("document.querySelectorAll('[data-sdg-select]').length===17 && parseFloat(getComputedStyle(document.querySelector('#sdg-panel-description')).fontSize)>=17"),'SDG readable typography and full-name index');
  await evaluate("document.querySelector('.sdg-goal-index').open=true");
  await click('[data-sdg-select="13"]');
  assert(await evaluate("document.activeElement.id==='sdg-panel-title' && document.querySelector('#sdg-official-goal').href.endsWith('goal13')"),'SDG full-name index selection and focus');
  await evaluate("document.querySelector('.sdg-goal-index').open=false");
  await click('[data-sdg-goal=\"6\"]');
  await click('[data-sdg-select="13"]');
  assert(await evaluate("!document.getElementById('sdg-selected-icon').hidden && document.getElementById('sdg-selected-icon').getAttribute('src')===window.SITE_SDGS.goals[12].icons[siteLanguage()] && getComputedStyle(document.getElementById('sdg-selected-icon')).filter==='none' && getComputedStyle(document.querySelector('.sdg-goal img')).filter==='grayscale(1)'"),'SDG green tiles and selected official icon');
  await screenshot('sdg-selected-official');
  await click('[data-sdg-goal=\"6\"]');
  assert(await evaluate("!document.getElementById('sdg-selected-icon').hidden"),'SDG selected icon remains visible');
  await screenshot('sdg-open-desktop');await overflow();
  await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
  await waitFor("!document.querySelector('#sdg-replay').hidden");await click('#sdg-replay');
  assert.equal(await evaluate("document.querySelector('.sdg-stage').dataset.phase"),'grid');
  assert.deepEqual(await evaluate("[...document.querySelectorAll('.sdg-goal.is-approved')].map(n=>Number(n.dataset.sdgGoal))"),[4,5,6,7,9,11,12,13,17]);
  assert(await evaluate("[...document.querySelectorAll('.sdg-goal.is-approved img')].every(i=>getComputedStyle(i).filter==='grayscale(1)' && getComputedStyle(i).mixBlendMode==='luminosity')"),'Confirmed SDGs remain green in initial grid');
  await screenshot('sdg-grid');await click('#sdg-pause');
  assert.equal(await evaluate("document.querySelector('.sdg-stage').dataset.paused"),'true');
  const pausedPosition=await evaluate("document.querySelector('[data-sdg-goal=\"1\"]').style.left");
  await new Promise(r=>setTimeout(r,180));assert.equal(await evaluate("document.querySelector('[data-sdg-goal=\"1\"]').style.left"),pausedPosition);
  await click('#sdg-pause');await waitFor("document.querySelector('.sdg-stage').dataset.phase==='compact'",130);
  await waitFor("document.querySelector('[data-sdg-tier=biosphere]').style.opacity==='1'",130);
  assert(await evaluate("document.querySelector('.sdg-stage').dataset.colorsRevealed==='false' && [...document.querySelectorAll('.sdg-goal.is-approved img')].every(i=>getComputedStyle(i).filter==='grayscale(1)')"),'Compact structure keeps green icons');
  await screenshot('sdg-compact');
  await waitFor("document.querySelector('.sdg-stage').dataset.animating==='false'",260);
  assert.equal(await evaluate("document.querySelector('.sdg-stage').dataset.phase"),'open');
  assert(await evaluate("document.querySelector('.sdg-stage').dataset.colorsRevealed==='true' && [...document.querySelectorAll('.sdg-goal.is-approved img')].every(i=>getComputedStyle(i).filter==='none') && [...document.querySelectorAll('.sdg-goal:not(.is-approved) img')].every(i=>getComputedStyle(i).filter==='grayscale(1)')"),'Only nine approved goals reveal official colours after animation');
  await click('#sdg-replay');await evaluate("document.querySelector('[data-sdg-goal=\"17\"]').focus()");
  assert.equal(await evaluate("document.querySelector('.sdg-stage').dataset.animating"),'false');
  await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await waitFor("document.querySelector('#sdg-replay').hidden");
  console.log('PASS home and SDGs: seven entries, compact content, research graph and keyboard');

  await go('profile.html');
  assert.deepEqual(await evaluate("[...document.querySelectorAll('.career-period')].map(n=>n.textContent)"),['2007–2012','2013–2015','2015–2018','2019–present']);
  assert.equal(await evaluate("document.querySelector('#career-replay').hidden"),true);
  assert.equal(await evaluate("document.querySelector('.about-portrait').getBoundingClientRect().width<=128"),true);
  assert.equal(await evaluate("getComputedStyle(document.querySelector('.about-portrait img')).transform!=='none'"),true);
  await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
  await go('profile.html');
  await evaluate("document.querySelector('.career-timeline').scrollIntoView({block:'center',behavior:'instant'})");
  await waitFor("document.querySelector('.career-timeline').classList.contains('is-animating')");
  assert.equal(await evaluate("document.querySelector('#career-replay').hidden"),false);
  await click('#career-replay');
  assert.equal(await evaluate("getComputedStyle(document.querySelector('.career-logos')).isolation"),'isolate');
  assert.equal(await evaluate("getComputedStyle(document.querySelector('.career-logos')).backgroundColor===getComputedStyle(document.body).backgroundColor"),true);
  await waitFor("document.querySelector('.career-stage').getAnimations().some(a=>a.currentTime>=600)");
  await screenshot('feup-normal-animation');
  if(process.env.AUDIT_SCREENSHOTS){const sample=await evaluate("(() => {const r=document.querySelector('.career-logos img[src$=\"feup.jpg\"]').getBoundingClientRect();return {x:Math.floor(r.x+1),y:Math.floor(r.y+1),background:getComputedStyle(document.querySelector('.career-logos')).backgroundColor};})()");fs.writeFileSync(path.join(process.env.AUDIT_SCREENSHOTS,'feup-pixel-sample.json'),JSON.stringify(sample));}
  assert(await evaluate("!document.querySelector('.career-walker') && !document.querySelector('.career-line path').getAttribute('d').includes(' V')"),'Horizontal timeline without walker or stair risers');
  await waitFor("document.querySelector('.career-line path').getAnimations().every(a=>a.playState==='finished')");
  assert(await evaluate("(() => {const tops=[...document.querySelectorAll('.career-stage')].map(n=>n.getBoundingClientRect().top);return Math.max(...tops)-Math.min(...tops)<1;})()"),'Career milestones align horizontally on desktop');
  await screenshot('feup-animation-finished');
  assert.equal(await evaluate("(() => {const line=document.querySelector('.career-line'),p=line.querySelector('path'),stages=[...document.querySelectorAll('.career-stage')],b=line.getBoundingClientRect(),first=stages[0].getBoundingClientRect(),last=stages.at(-1).getBoundingClientRect();return p.getPointAtLength(0).x<first.x-b.x+first.width/2 && p.getPointAtLength(p.getTotalLength()).x>last.x-b.x+last.width/2;})()"),true);

  assert.equal(await evaluate("document.querySelectorAll('.career-stage').length"),4);
  await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await waitFor("document.querySelector('#career-replay').hidden");
  assert.equal(await evaluate("[...document.querySelectorAll('.career-stage')].every(n=>getComputedStyle(n).opacity==='1')"),true);
  assert.equal(await evaluate("Promise.all([...document.querySelectorAll('.career-logos img')].map(i=>{i.loading='eager';return i.decode().then(()=>i.naturalWidth>0).catch(()=>false);})).then(r=>r.every(Boolean))"),true);
  await screenshot('profile-career-timeline');
  assert.equal(await evaluate("document.querySelectorAll('.award-card').length"),8);
  assert.equal(await evaluate("document.querySelectorAll('.award-event-logo').length"),8);
  assert.equal(await evaluate("Promise.all([...document.querySelectorAll('.award-event-logo,.institution-logo')].map(i=>{i.loading='eager';return i.decode().then(()=>i.naturalWidth>0).catch(()=>false);})).then(r=>r.every(Boolean))"),true);
  assert.equal(await evaluate("document.querySelectorAll('#network .institution-logo').length"),2);
  await evaluate("document.querySelector('#network').scrollIntoView({block:'start',behavior:'instant'})");
  await screenshot('profile-institution-logos');
  await evaluate("document.querySelector('#awards').scrollIntoView({block:'start',behavior:'instant'})");
  await screenshot('profile-awards-logos');
  assert.equal(await evaluate("getComputedStyle(document.querySelector('.career-logos img[src$=\"feup.jpg\"]')).mixBlendMode"),'multiply');
  assert.equal(await evaluate("document.querySelector('.career-logos img[src*=petrobras]').getAttribute('src')"),'assets/institutions/petrobras-transparent.png');

  assert.equal(await evaluate("document.querySelector('.award-card:has(details[data-id=eubce-2026]) .award-event-logo')?.getAttribute('src')"),'assets/events/eubce.png');
  assert.equal(await evaluate("document.querySelectorAll('#editorial-reviewing .editorial-card').length"),23);
  assert.equal(await evaluate("document.querySelectorAll('#editorial-appointment .editorial-card').length"),3);
  assert.deepEqual(await evaluate("[...document.querySelectorAll('#editorial-reviewing .editorial-card:not([hidden]) h4')].map(n=>n.textContent)"),['Energy Conversion and Management','Energy','Progress in Energy and Combustion Science','Biomass & Bioenergy']);
  await evaluate("document.querySelector('#editorial-reviewing-toggle').focus()");await key('Enter','Enter',13);
  assert.equal(await evaluate("document.querySelectorAll('#editorial-reviewing .editorial-card:not([hidden])').length"),23);
  assert.deepEqual(await evaluate("[...document.querySelectorAll('#editorial-reviewing h4')].slice(4,6).map(n=>n.textContent)"),['Journal of Cleaner Production','Fuel']);
  assert.equal(await evaluate("document.querySelector('#editorial-reviewing-toggle').getAttribute('aria-expanded')"),'true');
  await click('#editorial-reviewing-toggle');
  assert.equal(await evaluate("document.querySelectorAll('#editorial-reviewing .editorial-card:not([hidden])').length"),4);

  assert.equal(await evaluate("document.querySelectorAll('.editorial-cover').length"),26);
  assert.equal(await evaluate("Promise.all([...document.querySelectorAll('.editorial-cover')].map(i=>{i.loading='eager';return i.decode().then(()=>i.naturalWidth>0).catch(()=>false)})).then(r=>r.every(Boolean))"),true);
  await evaluate("document.querySelector('#editorial').scrollIntoView({block:'start',behavior:'instant'})");
  await screenshot('editorial-journal-covers');
  for(const code of ['en','pt','fr','zh']){
    await language(code);assert.equal(await evaluate("document.querySelector('.header-cv').getAttribute('href')"),'cv/'+code+'.html');
    assert.equal(await evaluate("document.querySelector('[data-career-id=bachelor] h4').textContent===window.SITE_CAREER.items[0].title[siteLanguage()]"),true);
    assert.equal(await evaluate("document.querySelector('[data-career-id=professor] .career-period').textContent==='2019–'+siteText('careerPresent')"),true);
    assert.equal(await evaluate("document.querySelector('.section-navigation').getAttribute('aria-label')===siteText('ariaSectionNav')"),true);
    assert.equal(await evaluate("document.querySelector('.editorial-cover').alt===siteText('edPublisherIdentity',{publisher:'Frontiers'})"),true);
    assert.equal(await evaluate("document.querySelector('#editorial-reviewing-toggle').textContent===siteText('edShowAll',{count:new Intl.NumberFormat(siteLanguage()).format(23)})"),true);
    await click('#editorial-reviewing-toggle');
    assert.equal(await evaluate("document.querySelector('#editorial-reviewing-toggle').textContent===siteText('edShowLess')"),true);
    await click('#editorial-reviewing-toggle');
  }
  await evaluate("document.querySelector('.award-card summary').focus()");await key('Enter','Enter',13);
  assert.equal(await evaluate("document.querySelector('.award-card details').open"),true);
  await evaluate("document.querySelector('.award-card:has(details[data-id=eubce-2026])').scrollIntoView({block:'start',behavior:'instant'})");
  assert.equal(await evaluate("(() => {const i=document.querySelector('.award-event-logo');i.loading='eager';return i.decode().then(()=>i.naturalWidth>0);})()"),true);
  await screenshot('eubce-award-identity');
  await screenshot('five-pages-profile');
  console.log('PASS profile: affiliations, awards, editorial, contact and localized CV');

  await go('research.html');await language('en');
  assert(await evaluate("!document.querySelector('.research-venn') && !document.querySelector('script[src*=\"research-venn\"]')"),'Research no longer loads Venn interface');
  assert.equal(await evaluate("document.querySelectorAll('#research .research-card').length"),4);
  for(const code of ['en','pt','fr','zh']){
    await language(code);
    assert(await evaluate("[...document.querySelectorAll('#research .research-card')].every(n=>n.getBoundingClientRect().height>0) && document.querySelector('#research-title').textContent===siteText('researchHeadingA')"),'Four research themes immediately visible and localized');
  }
  await language('en');
  await evaluate("document.querySelector('#research').scrollIntoView({block:'start',behavior:'instant'})");
  await screenshot('research-four-themes-desktop');await overflow();

  assert.equal(await evaluate("document.querySelectorAll('.publication-item').length"),50);
  assert.equal(await evaluate("document.querySelectorAll('.publication-item:not([hidden])').length"),4);
  await click('#publication-toggle');assert.equal(await evaluate("document.querySelectorAll('.publication-item:not([hidden])').length"),50);
  assert.equal(await evaluate("document.querySelectorAll('.journal-image').length"),49);
  assert.equal(await evaluate("Promise.all([...document.querySelectorAll('.journal-image')].map(i=>{i.loading='eager';return i.decode().then(()=>i.naturalWidth>0).catch(()=>false);})).then(r=>r.every(Boolean))"),true);
  await search('10.1016/j.fuel.');await evaluate("document.querySelector('#publication-list').scrollIntoView({block:'start',behavior:'instant'})");await screenshot('publication-covers-fuel');
  await click('#publication-reset');
  await search('10.1016/j.energy.2021.122208');assert.equal(await evaluate("document.querySelectorAll('.publication-item').length"),1);
  assert.equal(await evaluate("document.querySelector('.publication-year').textContent"),'2022');
  await click('#publication-reset');await select('#publication-year','2025');assert.equal(await evaluate("[...document.querySelectorAll('.publication-year')].every(n=>n.textContent==='2025')"),true);
  await click('#publication-reset');
  assert.equal(await evaluate("document.querySelectorAll('.project-record').length"),13);
  for(const [id,url] of [['inct-inovaligno','https://inctinovaligno.org/'],['prh-57','https://prh57.unb.br/'],['brafitec-energy-transition','https://www.gov.br/capes/pt-br/acesso-a-informacao/acoes-e-programas/bolsas/bolsas-e-auxilios-internacionais/encontre-aqui/paises/franca/programa-capes-brafitec']]){
    assert.equal(await evaluate(`document.querySelector('[data-project=${id}] .project-title-link').href`),url);
    assert.equal(await evaluate(`document.querySelector('[data-project=${id}] .project-channels a').href`),url);
    assert.equal(await evaluate(`document.querySelector('[data-project=${id}] .project-channels a').target`),'_blank');
    assert.equal(await evaluate(`document.querySelector('[data-project=${id}] .project-channels a').rel`),'noopener noreferrer');
  }

  assert.equal(await evaluate("document.querySelector('[data-project=amazon-biomass] .project-meta dd').textContent===siteText('projectParticipant')"),true);
  assert.equal(await evaluate("document.querySelectorAll('.project-funder-logo').length"),6);
  assert.equal(await evaluate("document.querySelector('[data-project=inct-inovaligno] .project-logo').getAttribute('src')"),'assets/projects/inovaligno.png');
  assert.equal(await evaluate("(() => {const i=document.querySelector('[data-project=inct-inovaligno] .project-logo');i.loading='eager';return i.decode().then(()=>i.naturalWidth===200&&i.naturalHeight===38)})()"),true);

  assert.equal(await evaluate("Promise.all([...document.querySelectorAll('.project-funder-logo')].map(i=>{i.loading='eager';return i.decode().then(()=>i.naturalWidth>0).catch(()=>false)})).then(r=>r.every(Boolean))"),true);
  assert.equal(await evaluate("document.querySelector('[data-project=biohydrogen-ammonia] summary .project-funder-logo').dataset.funder"),'fapdf');
  assert.equal(await evaluate("document.querySelector('[data-project=brafitec-energy-transition] summary .project-funder-logo').dataset.funder"),'capes');
  assert.equal(await evaluate("document.querySelector('[data-project=amazon-biomass] summary .project-funder-logo').dataset.funder"),'cnpq');
  assert.equal(await evaluate("document.querySelector('[data-project=saf-prospective-lca] .project-funder-logo')"),null);

  assert.deepEqual(await evaluate("[...document.querySelectorAll('.project-record:not([hidden])')].map(n=>n.dataset.project)"),['biohydrogen-ammonia','brafitec-energy-transition','saf-prospective-lca','amazon-biomass']);
  await evaluate("document.querySelector('#project-toggle').focus()");await key('Enter','Enter',13);
  assert.equal(await evaluate("document.querySelectorAll('.project-record:not([hidden])').length"),13);
  await click('#project-toggle');
  await click('[data-project-group=applied]');await select('#project-role','coordination');
  assert.equal(await evaluate("document.querySelectorAll('.project-record:not([hidden])').length"),3);
  assert.equal(await evaluate("document.querySelector('[data-project=amazon-biomass]')"),null);
  assert.equal(await evaluate("document.querySelector('#project-toggle').hidden"),true);
  await click('[data-project-group=formation]');await select('#project-role','participation');
  assert.deepEqual(await evaluate("[...document.querySelectorAll('.project-record:not([hidden])')].map(n=>n.dataset.project)"),['prh-57','inct-inovaligno']);
  await select('#project-status','completed');
  assert.equal(await evaluate("document.querySelectorAll('.project-record').length"),0);
  assert.equal(await evaluate("document.querySelector('.project-empty').textContent===siteText('projectEmpty')"),true);
  await click('#project-reset');await click('#project-toggle');
  for(const code of ['en','pt','fr','zh']){
    await language(code);
    assert.equal(await evaluate("document.querySelectorAll('.project-record:not([hidden])').length"),13);
    assert.equal(await evaluate("document.querySelector('[data-project=brafitec-energy-transition] .project-meta dd').textContent===siteText('projectRegionalCoordinator')"),true);
    assert.equal(await evaluate("document.querySelector('[data-project=prh-57] .project-meta dd').textContent===siteText('projectCommittee')"),true);
    assert.equal(await evaluate("document.querySelector('[data-project=inct-inovaligno] .project-logo').alt===SITE_PROJECTS.find(p=>p.id==='inct-inovaligno').logo.alt[siteLanguage()]"),true);
    assert.equal(await evaluate("document.querySelector('[data-project=prh-57] .project-channels a').getAttribute('aria-label')===siteText('projectWebsiteFor',{project:document.querySelector('[data-project=prh-57] h3').textContent})"),true);
    assert.equal(await evaluate("document.querySelector('[data-project=prh-57] .project-funder-logo').alt===siteText('projectFundingScholarships',{funder:'ANP'})"),true);
    assert.equal(await evaluate("document.querySelector('[data-project=amazon-biomass] .project-meta dd').textContent===siteText('projectParticipant')"),true);
    assert.equal(await evaluate("document.querySelector('[data-project=reunion-pallets-biochar] .project-meta dd').textContent===siteText('projectBrazilianCoordinator')"),true);
  }
  await language('en');await click('#project-reset');
  await click('[data-project-group=formation]');
  await evaluate("document.querySelector('[data-project=inct-inovaligno]').scrollIntoView({block:'center',behavior:'instant'})");
  await screenshot('inovaligno-project-logo');
  await click('#project-reset');
  await evaluate("document.querySelector('#projects').scrollIntoView({block:'start',behavior:'instant'})");
  await screenshot('projects-reviewed-desktop');await overflow();
  await evaluate("document.querySelector('[data-project=biohydrogen-ammonia] .project-details').scrollIntoView({block:'center',behavior:'instant'})");
  await screenshot('project-funders-desktop');
  await click('.project-details summary');assert.equal(await evaluate("document.querySelector('.project-details').open"),true);
  for(const code of ['en','pt','fr','zh']){await language(code);assert.equal(await evaluate("document.querySelectorAll('.publication-item').length"),50);assert.equal(await evaluate("document.querySelector('.journal-image').alt===siteText('pubJournalCover',{journal:window.SITE_PUBLICATIONS.items[0].journal})"),true);}
  console.log('PASS research: publications, approved year, filters and projects without duplicated maps');
  await go('network.html');await language('en');
  assert.equal(await evaluate("document.querySelector('#publication-list')"),null);
  assert.equal(await evaluate("Number(document.querySelector('#map-world').dataset.zoom)"),1);
  assert.equal(await evaluate("document.querySelector('#map-world').clientHeight-document.querySelector('#map-world svg').getBoundingClientRect().height<=2"),true,'100% world viewport should hug its artwork');
  await evaluate("document.querySelector('#map-world .country[data-code=BRA]').focus()");
  assert.equal(await evaluate("getComputedStyle(document.querySelector('#map-world .country[data-code=BRA]')).outlineStyle"),'none');

  assert.equal(await evaluate("document.querySelector('#map-world .country[data-code=ATA]')"),null);
  assert.equal(await evaluate("document.querySelector('#map-world .country[data-code=FRA]').isPointInFill(new DOMPoint(470,120))"),true);

  assert.ok(Math.abs(await evaluate("document.querySelector('#map-world svg').viewBox.baseVal.width/document.querySelector('#map-world svg').viewBox.baseVal.height")-11836907/5528947)<.00001);
  assert.equal(await evaluate("document.querySelector('#map-world svg').getBoundingClientRect().height<=document.querySelector('#map-world').clientHeight+1"),true);
  assert.equal(await evaluate("getComputedStyle(document.querySelector('#map-world .country:not(.has-partners)')).stroke"),'none');
  await click('#world-zoom-network');
  assert.equal(await evaluate("Number(document.querySelector('#map-world').dataset.zoom)>=1"),true);
  assert.equal(await evaluate("[...document.querySelectorAll('#map-world .country.has-partners')].every(p=>p.getAttribute('role')==='button'&&p.getAttribute('tabindex')==='0')"),true);
  await screenshot('world-network-overview');
  assert.equal(await evaluate("document.querySelectorAll('#world-markers .map-marker').length"),0);
  assert.equal(await evaluate("document.querySelector('.map-details').hidden"),true);
  await evaluate("document.querySelector('#map-world .country[data-code=BRA]').focus()");
  assert.equal(await evaluate("document.querySelector('#map-country-hint').hidden"),false);
  assert.equal(await evaluate("document.querySelector('#map-country-hint').textContent"),'Click to explore collaborations');
  assert.equal(await evaluate("document.querySelector('#map-reveal-card').hidden"),true);
  await key('Enter','Enter',13);
  assert.equal(await evaluate("document.querySelector('[data-map=brazil]').getAttribute('aria-pressed')"),'true');
  await click('[data-map=world]');await click('#map-world .country[data-code=FRA]');
  assert.equal(await evaluate("document.querySelector('[data-map=france]').getAttribute('aria-pressed')"),'true');
  assert.equal(await evaluate("document.querySelectorAll('#map-france .france-region').length"),30);
  assert.deepEqual(await evaluate("Object.fromEntries([...document.querySelectorAll('#map-france .map-marker[data-territory=MET]')].map(n=>[n.dataset.city,n.dataset.region]))"),{'Nancy':'ppt-1','Épinal':'ppt-1','Montpellier':'ppt-16','Nevers':'ppt-19','Bordeaux':'ppt-13','Nogent-sur-Marne':'ppt-22'});
  assert.equal(await evaluate("[...document.querySelectorAll('#map-france .map-marker')].every(n=>getComputedStyle(n).display==='none')"),true);
  await evaluate("[...document.querySelectorAll('#map-france .france-region')].find(n=>n.dataset.region==='ppt-1').focus()");
  assert.equal(await evaluate("[...document.querySelectorAll('#map-france .map-marker')].filter(n=>getComputedStyle(n).display!=='none').every(n=>['Nancy','Épinal'].includes(n.dataset.city))"),true);

  await click('#map-france-all');
  await evaluate("document.querySelector('#map-france .map-marker[data-city=Nancy]').focus()");
  assert.equal(await evaluate("document.querySelector('#map-reveal-card img[src*=lorraine]')!==null"),true);
  await screenshot('france-ppt-preview');
  await key('Escape','Escape',27);
  await evaluate("document.querySelector('#map-france .map-marker[data-city=Nogent-sur-Marne]').focus()");
  assert.equal(await evaluate("document.querySelectorAll('#map-reveal-card .map-institution-logos img').length"),2);
  assert.equal(await evaluate("document.querySelector('#map-reveal-card img[src*=paris-saclay]')!==null"),true);
  assert.equal(await evaluate("document.querySelector('#map-reveal-card img[src*=cired]')!==null"),true);
  assert.equal(await evaluate("document.querySelector('#map-reveal-card').textContent.includes('CIRED')"),true);
  assert.equal(await evaluate("document.querySelector('#map-reveal-card .map-reveal-city').textContent"),'Paris region — Nogent-sur-Marne');
  await screenshot('cired-paris-saclay-preview');
  await key('Escape','Escape',27);

  await evaluate("document.querySelector('#map-france .map-marker[data-city=Montpellier]').focus()");
  assert.equal(await evaluate("document.querySelector('#map-reveal-card img[src*=montpellier]')!==null"),true);
  assert.equal(await evaluate("document.querySelector('#map-reveal-card img[src*=cirad]')!==null"),true);
  assert.equal(await evaluate("document.querySelector('#map-reveal-card').textContent.includes('Université de Montpellier')"),true);
  assert.deepEqual(await evaluate("[...document.querySelectorAll('#map-reveal-card .map-reveal-institution')].map(n=>({name:n.textContent,logos:[...n.querySelectorAll('img')].map(i=>i.getAttribute('src'))}))"),[
    {name:'CIRAD',logos:['assets/institutions/cirad.png']},
    {name:'Université de Montpellier — BioWooEB',logos:['assets/institutions/montpellier.png']}
  ]);
  await screenshot('montpellier-cooperation-preview');
  await key('Escape','Escape',27);
  await click('#map-france-all');
  await click('[data-map=europe]');
  assert.equal(await evaluate("document.querySelector('#map-europe').hidden"),false);
  assert.deepEqual(await evaluate("[...document.querySelectorAll('#map-country option')].map(o=>o.value).sort()"),['FIN','FRA','PRT']);
  assert.equal(await evaluate("document.querySelectorAll('#europe-markers .map-marker').length"),8);
  assert.equal(await evaluate("document.querySelector('#map-brafitec-legend').hidden"),true);
  await click('#map-europe .country[data-code=PRT]');
  assert.equal(await evaluate("document.querySelector('#map-reveal-card').textContent.includes('Instituto Superior Técnico')"),true);
  await click('#map-europe-all');
  assert.equal(await evaluate("[...document.querySelectorAll('#europe-markers .map-marker')].every(n=>{const m=n.transform.baseVal.consolidate().matrix,p=document.querySelector('#map-europe .country[data-code='+n.dataset.country+']');return p.isPointInFill(new DOMPoint(m.e,m.f));})"),true,'schematic city markers must stay within their countries');
  assert.equal(await evaluate("[...document.querySelectorAll('#europe-markers .map-marker')].every(n=>getComputedStyle(n).display!=='none')"),true);
  await click('#map-europe-all');
  await key('Escape','Escape',27);
  for(const code of ['en','pt','fr','zh']){await language(code);assert.equal(await evaluate("document.querySelector('#map-europe').hidden"),false);}
  await screenshot('europe-map-preview');
  await evaluate("document.querySelector('#map-europe .country[data-code=FRA]').focus()");await key('Enter','Enter',13);
  assert.equal(await evaluate("document.querySelector('[data-map=europe]').getAttribute('aria-pressed')"),'true');
  assert.equal(await evaluate("[...document.querySelectorAll('#europe-markers .map-marker')].filter(n=>getComputedStyle(n).display!=='none').every(n=>n.dataset.country==='FRA')"),true);

  await click('[data-map=france]');await select('#map-territory','REU');assert.equal(await evaluate("document.querySelectorAll('#collaboration-cards details').length"),3);
  assert.equal(await evaluate("[...document.querySelectorAll('#map-france .map-marker')].filter(n=>getComputedStyle(n).display!=='none').every(n=>n.dataset.territory==='REU')"),true);
  assert.equal(await evaluate("document.querySelectorAll('#map-france .map-marker[data-territory=REU]').length"),2);
  await evaluate("document.querySelector('#map-france .map-marker[data-city=Saint-Pierre]').focus()");
  assert.equal(await evaluate("document.querySelector('#map-reveal-card').textContent.includes('ARMEFLHOR')"),true);
  assert.equal(await evaluate("document.querySelector('#map-reveal-card img[src*=cirad]')!==null"),true);
  assert.equal(await evaluate("document.querySelector('#map-reveal-card img[src*=armeflhor]')!==null"),true);
  await screenshot('reunion-ecopal-preview');
  await click('[data-map=brazil]');assert.equal(await evaluate("document.querySelector('#map-brafitec-legend').hidden"),false);
  assert.equal(await evaluate("document.querySelectorAll('.brazil-state').length"),27);
  assert.equal(await evaluate("document.querySelectorAll('.brazil-state.has-institutions').length>0"),true);
  assert.equal(await evaluate("document.querySelector('#map-brazil').classList.contains('show-all-collaborations')"),false);
  assert.equal(await evaluate("[...document.querySelectorAll('#map-brazil .map-marker')].every(n=>getComputedStyle(n).display==='none')"),true);
  await evaluate("[...document.querySelectorAll('.brazil-state')].find(p=>p.dataset.state==='15').focus()");
  assert.equal(await evaluate("[...document.querySelectorAll('#map-brazil .map-marker')].filter(n=>getComputedStyle(n).display!=='none').every(n=>n.dataset.state==='15')"),true);
  assert.equal(await evaluate("document.querySelectorAll('#map-brazil .map-marker.state-exposed').length>0"),true);
  assert.equal(await evaluate("document.querySelector('.map-reveal-layer').dataset.kind"),'state');
  await click('#map-brazil-all');
  await evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
  assert.equal(await evaluate("[...document.querySelectorAll('#map-brazil .map-marker')].every(n=>getComputedStyle(n).display!=='none')"),true);
  await click('#map-brazil-all');
  await evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
  await evaluate("[...document.querySelectorAll('.brazil-state')].find(p=>p.dataset.state==='53').focus()");
  await evaluate("document.querySelector('#map-brazil .map-marker[data-city=Brasília]').focus()");
  assert.equal(await evaluate("document.querySelector('#map-reveal-card').hidden"),false);
  assert.equal(await evaluate("document.querySelector('#map-reveal-card').textContent.includes('Universidade de Brasília')"),true);
  assert.equal(await evaluate("document.querySelector('#map-reveal-card img[src*=logo-unb]')!==null"),true);
  assert.equal(await evaluate("document.querySelector('.map-reveal-layer').dataset.kind"),'institution');
  await key('Escape','Escape',27);
  assert.equal(await evaluate("document.querySelector('#map-reveal-card').hidden"),true);
  await evaluate("[...document.querySelectorAll('.brazil-state')].find(p=>p.dataset.state==='31').focus()");
  assert.equal(await evaluate("document.querySelector('#map-reveal-card').textContent.includes('Lavras')"),true);
  assert.equal(await evaluate("document.querySelector('#map-reveal-card img[src*=ufla]')!==null"),true);
  await screenshot('brazil-institution-reveal');
  await key('Escape','Escape',27);

  for(const view of ['brazil','europe']){
    await click('[data-map='+view+']');
    const toggle='#map-'+view+'-all';
    if(await evaluate("document.querySelector("+JSON.stringify(toggle)+").getAttribute('aria-pressed')!=='true'"))await click(toggle);
    const markers=await evaluate("[...document.querySelectorAll('#map-"+view+" .map-marker')].map(n=>n.dataset.city)");
    for(const city of markers){
      await key('Escape','Escape',27);
      await evaluate("[...document.querySelectorAll('#map-"+view+" .map-marker')].find(n=>n.dataset.city==="+JSON.stringify(city)+").focus()");
      assert.equal(await evaluate("[...document.querySelectorAll('#map-reveal-card .map-reveal-institution')].every(n=>n.querySelector('img'))"),true,view+' logo coverage '+city);
      assert.equal(await evaluate("Promise.all([...document.querySelectorAll('#map-reveal-card img')].map(i=>i.decode().then(()=>i.naturalWidth>0).catch(()=>false))).then(r=>r.every(Boolean))"),true,view+' loaded logos '+city);
    }
    await screenshot(view+'-logos-complete');
    await key('Escape','Escape',27);await click(toggle);
  }

  await click('[data-map=world]');assert.equal(await evaluate("document.querySelector('#map-brafitec-legend').hidden"),true);
  await click('#map-world .country[data-code=TWN]');await click('#world-zoom-in');assert.equal(await evaluate("Number(document.querySelector('#map-world').dataset.zoom)>1"),true);
  await click('#world-zoom-reset');
  assert.equal(await evaluate("Number(document.querySelector('#map-world').dataset.zoom)"),1);
  await click('[data-map=europe]');await click('[data-map=world]');
  assert.equal(await evaluate("document.querySelector('.map-details').hidden"),true);
  for(const code of ['en','pt','fr','zh']){await language(code);assert.equal(await evaluate("document.querySelector('#map-world')!==null"),true);}
  await screenshot('dedicated-network');
  console.log('PASS network: dedicated page, France/Reunion, Brazil, world zoom and four languages');

  await go('supervision.html');await language('en');
  assert.equal(await evaluate("document.querySelector('#supervision-completed-count').textContent"),'13');
  assert.equal(await evaluate("document.querySelector('#supervision-ongoing-count').textContent"),'14');
  assert.equal(await evaluate("document.querySelectorAll('#supervision-completed-list>li:not([hidden])').length"),4);
  await click('#supervision-completed-toggle');assert.equal(await evaluate("document.querySelectorAll('#supervision-completed-list>li:not([hidden])').length"),13);
  await select('#supervision-level','phd');assert.equal(await evaluate("[...document.querySelectorAll('#supervision-completed-list>li')].every(n=>n.dataset.level==='phd')"),true);
  await select('#supervision-level','');
  assert.equal(await evaluate("document.querySelectorAll('.alumni-node').length"),22);
  assert.equal(await evaluate("document.querySelector('#alumni-level').value"),'graduate');
  assert.equal(await evaluate("[...document.querySelectorAll('.alumni-node')].every(n=>['masters','phd'].includes(n.dataset.level))"),true);
  for(const code of ['pt','fr','zh','en']){await language(code);assert.equal(await evaluate("document.querySelector('#alumni-level').value"),'graduate');}
  await select('#alumni-level','undergraduate-research');assert.equal(await evaluate("document.querySelectorAll('.alumni-node').length"),12);
  await select('#alumni-level','undergraduate-thesis');assert.equal(await evaluate("document.querySelectorAll('.alumni-node').length"),18);
  await select('#alumni-level','all');assert.equal(await evaluate("document.querySelectorAll('.alumni-node').length"),52);
  const sphereSizes=await evaluate("['phd','masters','undergraduate-research'].map(level=>{const e=document.querySelector('.alumni-node[data-level=\"'+level+'\"]'),r=e.getBoundingClientRect();return {w:r.width,h:r.height,radius:getComputedStyle(e).borderRadius};})");
  assert.ok(sphereSizes[0].w>sphereSizes[1].w&&sphereSizes[1].w>sphereSizes[2].w);
  assert.ok(sphereSizes.every(s=>s.w===s.h&&s.radius==='50%'));
  assert.equal(await evaluate("document.querySelectorAll('.alumni-legend li').length"),3);
  assert.equal(await evaluate("[...document.querySelectorAll('.alumni-node')].every(n=>n.title===n.getAttribute('aria-label'))"),true);
  await select('#alumni-level','phd');assert.equal(await evaluate("document.querySelectorAll('.alumni-node').length"),10);
  await select('#alumni-status','ongoing');assert.equal(await evaluate("document.querySelectorAll('.alumni-node').length"),9);
  await click('.alumni-node[data-id=unb-ongoing-11]');assert.equal(await evaluate("document.querySelector('#alumni-detail').textContent.includes('undefined')"),false);
  assert.equal(await evaluate("document.querySelectorAll('#alumni-detail a').length"),0);
  await select('#alumni-status','all');
  await select('#alumni-level','masters');assert.equal(await evaluate("document.querySelectorAll('.alumni-node').length"),12);
  await select('#alumni-level','graduate');assert.equal(await evaluate("document.querySelectorAll('.alumni-node').length"),22);
  await select('#alumni-level','all');
  await click('.alumni-node[data-id="unb-10482-48611"]');
  assert.equal(await evaluate("document.querySelector('.alumni-work-link').href"),'https://repositorio.unb.br/handle/10482/48611');
  assert.equal(await evaluate("document.querySelectorAll('.alumni-node.is-related').length>0"),true);
  await evaluate("document.querySelector('.alumni-node[aria-pressed=true]').focus()");await key('ArrowRight','ArrowRight',39);
  assert.equal(await evaluate("document.querySelectorAll('.alumni-edges line').length"),0);
  await evaluate("document.querySelector('#alumni-topics [data-topic=torrefaction]').focus()");await key('Enter','Enter',13);
  assert.equal(await evaluate("document.querySelector('#alumni-topics [data-topic=torrefaction]').getAttribute('aria-pressed')"),'true');
  assert.deepEqual(await evaluate("[...document.querySelectorAll('.alumni-node[data-match=true]')].map(n=>n.dataset.id).sort()"),await evaluate("SITE_SUPERVISION_NETWORK.nodes.filter(n=>n.topics.includes('torrefaction')).map(n=>n.id).sort()"));
  assert.equal(await evaluate("document.querySelectorAll('.alumni-edges line').length"),0);
  await click('.alumni-node[data-id="unb-10482-48611"]');
  assert.equal(await evaluate("document.querySelectorAll('.alumni-edges line').length"),await evaluate("document.querySelectorAll('.alumni-node[data-match=true]').length-1"));
  await select('#alumni-level','masters');
  assert.equal(await evaluate("[...document.querySelectorAll('.alumni-node')].every(n=>n.dataset.level==='masters')"),true);
  assert.equal(await evaluate("document.querySelector('#alumni-topics [data-topic=torrefaction]').getAttribute('aria-pressed')"),'true');
  await select('#alumni-status','completed');
  await select('#alumni-level','phd');assert.equal(await evaluate("document.querySelectorAll('.alumni-node[data-match=true]').length"),0);
  assert.equal(await evaluate("document.querySelector('#alumni-detail').textContent.includes(SITE_TRANSLATIONS[siteLanguage()].alumniEmptyTheme)"),true);
  await select('#alumni-level','all');
  for(const code of ['en','pt','fr','zh']){
    await language(code);assert.equal(await evaluate("document.querySelector('#alumni-topics [data-topic=torrefaction]').getAttribute('aria-pressed')"),'true');
    assert.equal(await evaluate("document.querySelector('#alumni-topics [data-topic=torrefaction]').textContent.includes(SITE_SUPERVISION_NETWORK.topics.torrefaction[siteLanguage()])"),true);
  }
  await select('#alumni-status','all');
  await click('#alumni-topics [data-topic=all]');
  assert.equal(await evaluate("document.querySelectorAll('.alumni-edges line').length"),0);
  const undergraduateCounts=await evaluate("[document.querySelectorAll('#supervision-undergraduate-research-list>li').length,document.querySelectorAll('#supervision-undergraduate-thesis-list>li').length]");
  assert.deepEqual(undergraduateCounts,[12,18]);
  for(const code of ['en','pt','fr','zh']){await language(code);assert.equal(await evaluate("document.querySelectorAll('.alumni-node').length"),52);}
  await click('#alumni-topics [data-topic=aviation-fuels]');
  await click('#alumni-topics [data-topic=exergy]');
  assert.equal(await evaluate("document.querySelectorAll('.alumni-node').length"),52);
  assert.deepEqual(await evaluate("[...document.querySelectorAll('.alumni-node[data-match=true]')].map(n=>n.dataset.id)"),['unb-ongoing-11']);
  await click('#alumni-topics [data-topic=lca]');
  assert.equal(await evaluate("document.querySelectorAll('.alumni-node[data-match=true]').length"),0);
  assert.equal(await evaluate("document.querySelectorAll('.alumni-node').length"),52);
  await click('#alumni-topics [data-topic=lca]');
  await click('.alumni-node[data-id=unb-ongoing-11]');
  assert.equal(await evaluate("document.querySelector('#alumni-detail h4').textContent"),'Thiago da Silva Gonzales');
  await click('#alumni-topics [data-topic=all]');
  await screenshot('five-pages-education');
  console.log('PASS education: graduate counts, previews, degree filters, thesis destination, network and undergraduate separation');

  await go('tools.html');
  assert.equal(await evaluate("document.querySelectorAll('.tool-card').length"),4);
  assert.equal(await evaluate("document.querySelector('[data-tool=prunelca]').textContent.includes('Giulia Cruz Lamas')"),true);
  assert.equal(await evaluate("getComputedStyle(document.querySelector('[data-tool=prunelca] img')).opacity"),'0.8');
  for(const code of ['en','pt','fr','zh']){
    await language(code);
    assert.equal(await evaluate("[...document.querySelectorAll('.tool-card')].every(n=>n.querySelectorAll('h4').length===7)"),true);
    assert.equal(await evaluate("[...document.querySelectorAll('.tool-access')].every(a=>a.protocol==='https:'&&a.rel.includes('noopener'))"),true);
  }
  await evaluate("document.querySelector('.tool-details summary').focus()");await key('Enter','Enter',13);assert.equal(await evaluate("document.querySelector('.tool-details').open"),true);
  await screenshot('five-pages-tools');
  console.log('PASS tools: four apps, seven fields, confirmed credits, opacity and keyboard');

  // All sections and cross-page links remain reachable in every language.
  for(const page of pages){
    await go(page);
    assert.equal(await evaluate("document.querySelector('#primary-nav [aria-current=page]').pathname===location.pathname"),true);
    const links=await evaluate("[...document.querySelectorAll('a[href]')].filter(a=>a.origin===location.origin&&a.hash).map(a=>({path:a.pathname.split('/').pop()||'index.html',hash:a.hash.slice(1)}))");
    for(const {path:target,hash} of links){
      const html=await (await fetch(new URL(target,baseUrl))).text();
      // Tool IDs are generated from the approved catalogue.
      assert.ok(html.includes('id="'+hash+'"')||hash.startsWith('tool-'),page+' -> '+target+'#'+hash);
    }
    for(const width of [320,390,768,1100,1440,1920]){
      await cdp('Emulation.setDeviceMetricsOverride',{width,height:950,deviceScaleFactor:1,mobile:false});
      for(const code of ['en','pt','fr','zh']){await language(code);await overflow();}
    }
  }
  console.log('PASS all seven pages: EN/PT/FR/ZH, internal links and responsive widths 320–1920');
  await go('index.html#publications');await waitFor("location.pathname.endsWith('research.html')&&document.querySelector('#publication-list')");
  await go('index.html#undergraduate');await waitFor("location.pathname.endsWith('supervision.html')&&document.querySelector('#undergraduate')");
  await go('index.html#tools');await waitFor("location.pathname.endsWith('tools.html')&&document.querySelectorAll('.tool-card').length===4");
  await go('index.html#collaborations');await waitFor("location.pathname.endsWith('network.html')&&document.querySelector('#map-world')");
  console.log('PASS incoming links from the former single-page website');

  await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await cdp('Emulation.setTouchEmulationEnabled',{enabled:true});
  await go('index.html');await language('pt');
  await tap('.menu-toggle');assert.equal(await evaluate("document.querySelector('.menu-toggle').getAttribute('aria-expanded')"),'true');
  await tap('#primary-nav a[href="network.html"]');await waitFor("document.body.dataset.sitePage==='network'");
  assert.equal(await evaluate("document.querySelector('.menu-toggle').getAttribute('aria-expanded')"),'false');
  assert.equal(await evaluate("document.documentElement.lang"),'pt-BR');
  await tap('[data-map=france]');await tap('.france-territory[data-territory=REU]');assert.equal(await evaluate("document.querySelector('#map-territory').value"),'REU');
  await tap('[data-map=brazil]');await tap('#map-brazil-all');await tap('#map-brazil .map-marker[data-city=Brasília]');assert.equal(await evaluate("document.querySelector('#map-reveal-card').hidden"),false);
  await go('sustainability.html');await tap('[data-sdg-goal=\"12\"]');
  assert.deepEqual(await evaluate("[...document.querySelectorAll('.sdg-goal:not(.is-muted)')].map(n=>Number(n.dataset.sdgGoal))"),[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]);
  await tap('[data-sdg-goal=\"12\"]');
  assert.equal(await evaluate("document.querySelector('#sdg-official-goal').href"),'https://sdgs.un.org/goals/goal12');
  await evaluate("document.querySelector('.sdg-stage').scrollIntoView({block:'start',behavior:'instant'})");
  await screenshot('sdg-open-mobile');await overflow();
  await go('profile.html');
  await evaluate("document.querySelector('.career-timeline').scrollIntoView({block:'start',behavior:'instant'})");
  assert.equal(await evaluate("getComputedStyle(document.querySelector('.career-stages')).gridTemplateColumns.split(' ').length"),1);
  assert.equal(await evaluate("document.querySelector('.about-portrait').getBoundingClientRect().width<=96"),true);
  await screenshot('profile-career-mobile');await overflow();
  assert.equal(await evaluate("document.querySelectorAll('#editorial-reviewing .editorial-card:not([hidden])').length"),4);
  await tap('#editorial-reviewing-toggle');
  assert.equal(await evaluate("document.querySelectorAll('#editorial-reviewing .editorial-card:not([hidden])').length"),23);
  await tap('#editorial-reviewing-toggle');
  assert.equal(await evaluate("document.querySelectorAll('#editorial-reviewing .editorial-card:not([hidden])').length"),4);
  await evaluate("document.querySelector('#editorial-reviewing').scrollIntoView({block:'start',behavior:'instant'})");
  await screenshot('peer-review-preview-mobile');await overflow();
  await go('research.html');
  assert.equal(await evaluate("document.querySelectorAll('#research .research-card').length"),4);
  await evaluate("document.querySelector('#research').scrollIntoView({block:'start',behavior:'instant'})");
  await screenshot('research-four-themes-mobile');await overflow();
  await tap('[data-project-group=formation]');
  assert.equal(await evaluate("document.querySelectorAll('.project-record:not([hidden])').length"),3);
  await tap('#project-reset');await tap('#project-toggle');
  assert.equal(await evaluate("document.querySelectorAll('.project-record:not([hidden])').length"),13);
  await tap('#project-toggle');
  assert.equal(await evaluate("document.querySelectorAll('.project-record:not([hidden])').length"),4);
  await evaluate("document.querySelector('#projects').scrollIntoView({block:'start',behavior:'instant'})");
  await screenshot('projects-reviewed-mobile');await overflow();
  await evaluate("document.querySelector('[data-project=biohydrogen-ammonia] .project-details').scrollIntoView({block:'center',behavior:'instant'})");
  await screenshot('project-funders-mobile');await overflow();
  await search('10.1016/j.fuel.');
  await evaluate("document.querySelector('#publication-list').scrollIntoView({block:'start',behavior:'instant'})");
  await screenshot('publication-covers-mobile');await overflow();
  await go('supervision.html');await tap('#supervision-completed-toggle');assert.equal(await evaluate("document.querySelectorAll('#supervision-completed-list>li:not([hidden])').length"),13);
  await evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))");
  assert.equal(await evaluate("(() => {const nodes=[...document.querySelectorAll('.alumni-node')].map(n=>n.getBoundingClientRect());return nodes.reduce((sum,a,i)=>sum+nodes.slice(i+1).filter(b=>Math.hypot(a.x+a.width/2-b.x-b.width/2,a.y+a.height/2-b.y-b.height/2)<(a.width+b.width)/2-1).length,0);})()"),0,'mobile spheres must not overlap');
  await tap('#alumni-topics [data-topic=torrefaction]');assert.equal(await evaluate("document.querySelectorAll('.alumni-node[data-match=true]').length===SITE_SUPERVISION_NETWORK.nodes.filter(n=>n.topics.includes('torrefaction')&&SITE_SUPERVISIONS.items.some(r=>r.id===n.id&&['masters','phd'].includes(r.level))).length"),true);
  await tap('.alumni-node[data-id="unb-10482-48611"]');assert.equal(await evaluate("document.querySelectorAll('.alumni-edges line').length"),await evaluate("document.querySelectorAll('.alumni-node[data-match=true]').length-1"));
  await go('tools.html');await tap('[data-tool=exergotor] summary');assert.equal(await evaluate("document.querySelector('[data-tool=exergotor] details').open"),true);
  await overflow();await screenshot('five-pages-mobile');
  await tap('.menu-toggle');await key('Escape','Escape',27);assert.equal(await evaluate("document.querySelector('.menu-toggle').getAttribute('aria-expanded')"),'false');
  assert.deepEqual(errors,[]);assert.deepEqual(failedAssets,[]);
  console.log('PASS mobile touch, menu/escape, persistent language, maps, lists, tools and no JavaScript/asset errors');
}

main().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>{
  clearTimeout(timer); if(socket) socket.close(); browser.kill();
});
