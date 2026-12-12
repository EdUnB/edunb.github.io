(() => {
  'use strict';
  const host=document.getElementById('tools-list');
  if(!host||!window.SITE_TOOLS)return;
  const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
  function external(url,label){const a=node('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
  function render(){
    const opened=new Set([...host.querySelectorAll('details[open]')].map(d=>d.dataset.id));host.replaceChildren();
    for(const tool of window.SITE_TOOLS.items.filter(t=>t.public)){
      const card=node('li',undefined,'tool-card');card.dataset.tool=tool.id;card.id='tool-'+tool.id;
      const identity=node('div',undefined,'tool-identity'),logo=node('img');logo.src=tool.logo;logo.alt=tool.name;logo.loading='lazy';logo.width=420;logo.height=140;identity.append(logo);
      const status=node('p',siteText(tool.status==='experimental'?'toolsExperimental':tool.status==='pilot'?'toolsPilot':'toolsReleased'),'tool-status');
      card.append(identity,status,node('h3',tool.name),node('p',tool.summary[siteLanguage()],'tool-summary'));
      const access=external(tool.access_url,siteText('toolsAccess')+' ↗');access.className='button tool-access';
      access.setAttribute('aria-label',siteText('toolsAccess')+' — '+tool.name+'. '+siteText('toolsExternal'));
      card.append(access);
      const details=node('details',undefined,'tool-details');details.dataset.id=tool.id;details.open=opened.has(tool.id);
      details.append(node('summary',siteText('toolsDetails')));
      const body=node('div',undefined,'tool-details-body');
      const section=(key,content)=>{body.append(node('h4',siteText(key)),content);};
      section('toolsIdentity',node('p',tool.name+' · '+status.textContent));
      section('toolsScope',node('p',tool.method[siteLanguage()]));
      const accessInfo=node('p');accessInfo.append(external(tool.access_url,siteText('toolsAccess')+' — '+tool.name+' ↗'));section('toolsAccessHeading',accessInfo);
      for(const [key,label] of [['publications','toolsPublications'],['authors','toolsAuthors'],['institutions','toolsInstitutions']]){
        if(!tool[key].length){section(label,node('p',siteText('toolsPending'),'tool-pending'));continue;}
        const ul=node('ul');
        tool[key].forEach(item=>{const li=node('li');if(key==='authors')li.textContent=item.name+' · '+item.role[siteLanguage()];else li.append(external(item.url,(item.name||item.title)+' ↗'));ul.append(li);});
        section(label,ul);
      }
      section('toolsLimits',node('p',tool.limitations[siteLanguage()]));
      details.append(body);card.append(details);host.append(card);
    }
  }
  document.addEventListener('site:language',render);render();
})();
