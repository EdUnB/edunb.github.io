(() => {
  'use strict';
  const host=document.getElementById('tools-list');
  if(!host||!window.SITE_TOOLS)return;
  const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
  function external(url,label){const a=node('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
  function render(){
    const opened=new Set([...host.querySelectorAll('details[open]')].map(d=>d.dataset.id));host.replaceChildren();
    for(const tool of window.SITE_TOOLS.items.filter(t=>t.public)){
      const card=node('li',undefined,'tool-card');card.dataset.tool=tool.id;
      const identity=node('div',undefined,'tool-identity'),logo=node('img');logo.src=tool.logo;logo.alt=tool.name;logo.loading='lazy';logo.width=420;logo.height=140;identity.append(logo);
      const status=node('p',siteText(tool.status==='experimental'?'toolsExperimental':tool.status==='pilot'?'toolsPilot':'toolsReleased'),'tool-status');
      card.append(identity,status,node('h3',tool.name),node('p',tool.summary[siteLanguage()],'tool-summary'));
      const access=external(tool.access_url,siteText('toolsAccess')+' ↗');access.className='button tool-access';
      access.setAttribute('aria-label',siteText('toolsAccess')+' — '+tool.name+'. '+siteText('toolsExternal'));
      card.append(access);
      const details=node('details',undefined,'tool-details');details.dataset.id=tool.id;details.open=opened.has(tool.id);
      details.append(node('summary',siteText('toolsDetails')));
      const body=node('div',undefined,'tool-details-body');
      body.append(node('h4',siteText('toolsScope')),node('p',tool.method[siteLanguage()]),node('h4',siteText('toolsLimits')),node('p',tool.limitations[siteLanguage()]));
      if(tool.authors.length){body.append(node('h4',siteText('toolsAuthors')));const ul=node('ul');tool.authors.forEach(a=>ul.append(node('li',a.name+' · '+a.role[siteLanguage()])));body.append(ul);}
      for(const key of ['institutions','publications']){
        if(!tool[key].length)continue;
        body.append(node('h4',siteText(key==='institutions'?'toolsInstitutions':'toolsPublications')));
        const ul=node('ul');tool[key].forEach(item=>{const li=node('li');li.append(external(item.url,(item.name||item.title)+' ↗'));ul.append(li);});body.append(ul);
      }
      details.append(body);card.append(details);host.append(card);
    }
  }
  document.addEventListener('site:language',render);render();
})();
