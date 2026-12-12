(() => {
  'use strict';
  const roles = {
    'review-editor': 'edReviewEditor', 'associate-editor': 'edAssociateEditor',
    'board-member': 'edBoardMember', 'guest-editor': 'edGuestEditor',
    'peer-reviewer': 'edPeerReviewer', contributor: 'edContributor',
  };
  const statuses = { active: 'edActive', completed: 'edCompleted' };
  function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    return element;
  }
  const normalize = value => value.normalize('NFC').toLowerCase().replace(/\s+/g,' ').trim();
  let reviewingExpanded=false;
  const toggle=document.getElementById('editorial-reviewing-toggle');
  function render() {
    const language = siteLanguage();
    for (const category of ['appointment', 'reviewing', 'contribution']) {
      const list = document.getElementById('editorial-' + category);
      list.replaceChildren();
      const items=window.SITE_EDITORIAL.items.filter(item => item.category === category);
      if(category==='reviewing')items.sort((a,b)=>(a.display_order??Infinity)-(b.display_order??Infinity));
      for (const [index,item] of items.entries()) {
        const card = node('li', undefined, 'supervision-card editorial-card');
        card.hidden=category==='reviewing'&&!reviewingExpanded&&index>=4;
        const media=Object.entries(window.SITE_PUBLICATION_MEDIA?.journals||{}).find(([journal])=>normalize(journal)===normalize(item.journal))?.[1];
        if(media?.image&&media.status==='preview'){
          const image=node('img',undefined,'editorial-cover'+(media.kind==='identity'?' editorial-identity':''));
          image.src=media.image;
          image.alt=siteText(media.identity_scope==='publisher'?'edPublisherIdentity':media.kind==='cover'?'pubJournalCover':'pubJournalIdentity',{journal:item.journal,publisher:item.publisher||item.journal});
          image.width=64;image.height=90;image.loading='lazy';image.decoding='async';
          card.append(image);
        }
        const body=node('div',undefined,'editorial-body');
        if (item.logo) {
          const logo = node('img', undefined, 'editorial-logo');
          logo.src = item.logo;
          logo.alt = '';
          logo.loading = 'lazy';
          body.append(logo);
        }
        body.append(node('p', siteText(roles[item.role]), 'supervision-badge'), node('h4', item.journal));
        if (item.publisher) body.append(node('p', item.publisher));
        const period = item.start && item.end ? (item.start === item.end ? String(item.start) : item.start + '–' + item.end)
          : item.start ? siteText('edStart', { year: item.start })
          : item.end ? siteText('edEnd', { year: item.end }) : '';
        const details = [period, statuses[item.status] && siteText(statuses[item.status])].filter(Boolean);
        if (details.length) body.append(node('p', details.join(' · ')));
        if (item.notes) body.append(node('p', item.notes[language]));
        if (item.url) {
          const link = node('a', siteText('edJournalLink'), 'editorial-link');
          link.href = item.url;
          body.append(link);
        }
        card.append(body);
        list.append(card);
      }
      if(category==='reviewing'){
        toggle.hidden=items.length<=4;
        toggle.setAttribute('aria-expanded',String(reviewingExpanded));
        toggle.textContent=siteText(reviewingExpanded?'edShowLess':'edShowAll',{count:new Intl.NumberFormat(language).format(items.length)});
      }
      if (!list.childElementCount) list.append(node('li', siteText('edEmpty')));
    }
  }
  toggle.addEventListener('click',()=>{
    reviewingExpanded=!reviewingExpanded;render();
    if(!reviewingExpanded)toggle.scrollIntoView({block:'nearest',behavior:'instant'});
  });
  document.addEventListener('site:language', render);
  render();
})();
