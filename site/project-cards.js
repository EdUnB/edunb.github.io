/* Reviewed project records; no inferred partnerships, channels or research links. */
(() => {
  'use strict';
  const host=document.getElementById('project-list');if(!host)return;
  const projects=(window.SITE_PROJECTS||[]).filter(p=>p.public&&p.kind==='project').sort((a,b)=>a.display_order-b.display_order);
  const toggle=document.getElementById('project-toggle'),role=document.getElementById('project-role'),status=document.getElementById('project-status'),count=document.getElementById('project-count');
  const groups={scientific:'projectScientific',applied:'projectApplied',formation:'projectFormation'};
  const roles={'coordinator':'projectCoordinator','regional-coordinator':'projectRegionalCoordinator','brazilian-coordinator':'projectBrazilianCoordinator','committee-member':'projectCommittee','participant':'projectParticipant'};
  const coordination=p=>['coordinator','regional-coordinator','brazilian-coordinator'].includes(p.role);
  let group='all',expanded=false;
  const text=value=>typeof value==='string'?value:value?.[siteLanguage()]||value?.en||'';
  function node(tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n;}
  function link(url,label){const a=node('a','project-anchor',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
  function render(){
    const open=new Set([...host.querySelectorAll('details[open]')].map(n=>n.id));host.replaceChildren();
    const matches=projects.filter(p=>(group==='all'||p.group===group)&&(status.value==='all'||status.value===p.status)&&(role.value==='all'||(role.value==='coordination'?coordination(p):!coordination(p))));
    matches.forEach((p,index)=>{
      const card=node('article','project-card project-record'+(p.featured?' featured':''));card.dataset.project=p.id;card.hidden=!expanded&&index>=4;
      const top=node('div','project-top');top.append(node('span','project-type',siteText(groups[p.group])));if(p.featured)top.append(node('span','project-highlight',siteText('projectFeatured')));card.append(top);
      if(p.logo){const image=node('img','project-logo');image.src=p.logo.src;image.alt=text(p.logo.alt);image.width=200;image.height=40;image.loading='lazy';image.decoding='async';card.append(image);}
      if(p.photo){const image=node('img','project-photo');image.src=p.photo.src;image.alt=text(p.photo.alt);image.loading='lazy';image.decoding='async';card.append(image);}
      const website=p.links.find(channel=>channel.kind==='website');
      const heading=node('h3');
      if(website){const titleLink=node('a','project-title-link',text(p.title));titleLink.href=website.url;titleLink.target='_blank';titleLink.rel='noopener noreferrer';heading.append(titleLink);}else heading.textContent=text(p.title);
      card.append(heading,node('p','project-summary',text(p.description)));
      const meta=node('dl','project-meta');
      for(const [label,value] of [['projectRole',siteText(roles[p.role])],['projectPeriod',p.start+'–'+(p.end??siteText('careerPresent'))],['projectStatus',siteText(p.status==='ongoing'?'projectOngoing':'projectCompleted')]]){const pair=node('div');pair.append(node('dt','',siteText(label)),node('dd','',value));meta.append(pair);}
      card.append(meta);
      const details=node('details','project-details');details.id='project-details-'+p.id;details.open=open.has(details.id);const summary=node('summary');summary.append(node('span','project-summary-label',siteText('projectView')));
      if(p.funding?.length){
        const funders=node('span','project-funders');funders.setAttribute('role','group');funders.setAttribute('aria-label',siteText('projectFunders'));
        for(const support of p.funding){
          const funder=window.SITE_PROJECT_FUNDERS?.items[support.id];if(!funder)continue;
          const image=node('img','project-funder-logo');image.dataset.funder=support.id;
          image.src=p.featured&&funder.dark_logo?funder.dark_logo:funder.logo;
          image.alt=siteText(support.nature==='scholarships'?'projectFundingScholarships':support.nature==='programme-support'?'projectFundingProgramme':'projectFundingGrant',{funder:funder.name});image.title=image.alt;
          image.width=92;image.height=36;image.loading='lazy';image.decoding='async';funders.append(image);
        }
        summary.append(funders);
      }
      details.append(summary);
      const body=node('div','project-detail-body');body.append(node('h4','',siteText('projectOriginalTitle')),node('p','project-original-title',p.original_title));
      if(p.institutions.length){body.append(node('h4','',siteText('projectInstitution')));const institutions=node('ul','project-institutions');p.institutions.forEach(name=>institutions.append(node('li','',name)));body.append(institutions);}
      if(p.source_natures.length>1)body.append(node('p','project-natures',p.source_natures.map(n=>siteText('projectNature_'+n)).join(' · ')));
      if(p.outcomes.length){body.append(node('h4','',siteText('projectOutcomes')));const list=node('ul');p.outcomes.forEach(value=>list.append(node('li','',text(value))));body.append(list);}
      for(const channel of p.links.filter(channel=>channel.kind!=='website'))body.append(link(channel.url,siteText(channel.kind==='instagram'?'projectInstagram':'projectPublication')));
      details.append(body);card.append(details);
      if(website){const channels=node('div','project-channels');const external=link(website.url,siteText('projectWebsite'));external.setAttribute('aria-label',siteText('projectWebsiteFor',{project:text(p.title)}));channels.append(external);card.append(channels);}
      host.append(card);
    });
    const total=new Intl.NumberFormat(siteLanguage()).format(matches.length);
    count.textContent=siteText(matches.length===1?'projectResultOne':'projectResultMany',{count:total});
    if(!matches.length)host.append(node('p','project-empty',siteText('projectEmpty')));
    toggle.hidden=matches.length<=4;toggle.setAttribute('aria-expanded',String(expanded));toggle.textContent=siteText(expanded?'projectShowLess':'projectShowAll',{count:total});
    document.querySelectorAll('[data-project-group]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.projectGroup===group)));
  }
  function resetPreview(){expanded=false;render();}
  document.querySelectorAll('[data-project-group]').forEach(button=>button.addEventListener('click',()=>{group=button.dataset.projectGroup;resetPreview();}));
  role.addEventListener('change',resetPreview);status.addEventListener('change',resetPreview);
  toggle.addEventListener('click',()=>{expanded=!expanded;render();if(!expanded)toggle.scrollIntoView({block:'nearest',behavior:'instant'});});
  document.getElementById('project-reset').addEventListener('click',()=>{group='all';role.value='all';status.value='all';resetPreview();});
  document.addEventListener('site:language',render);render();
})();
