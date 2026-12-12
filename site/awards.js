(() => {
  'use strict';
  const list=document.getElementById('awards-list');
  if(!list||!window.SITE_AWARDS)return;
  const element=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
  const labels={'individual':'awIndividual','student-work':'awStudentWork','coauthor-phd':'awCoauthor'};
  function render(){
    const opened=new Set([...list.querySelectorAll('details[open]')].map(d=>d.dataset.id));
    list.replaceChildren();
    [...window.SITE_AWARDS.items].filter(a=>a.approved).sort((a,b)=>b.year-a.year||a.id.localeCompare(b.id)).forEach(a=>{
      const card=element('li',undefined,'award-card');card.dataset.category=a.category;
      const year=element('p',String(a.year),'award-year');
      const media=window.SITE_PUBLICATION_MEDIA?.events[a.id];
      if(media?.image&&media.status==='preview'){
        const image=element('img',undefined,'award-event-logo');image.src=media.image;
        image.alt=siteText('awEventIdentity',{event:media.name});image.width=64;image.height=64;image.loading='lazy';image.decoding='async';year.append(image);
      }
      const body=element('div',undefined,'award-body');
      body.append(element('p',siteText(labels[a.category]),'award-category'),element('h3',a.title[siteLanguage()]));
      const credit=element('p',undefined,'award-credit');
      credit.append(element('span',siteText(a.category==='individual'?'awRecipient':'awStudent')+': '),element('strong',a.student||window.SITE_PROFILE.display_name));
      body.append(credit,element('p',a.organization,'award-organization'));
      const details=element('details');details.dataset.id=a.id;details.open=opened.has(a.id);
      details.append(element('summary',siteText('awDetails')),element('p',siteText('awOriginal')+': '+a.original_title));
      body.append(details);card.append(year,body);list.append(card);
    });
  }
  document.addEventListener('site:language',render);render();
})();
