/* Conceptual connections only: no inferred project or publication associations. */
(() => {
  'use strict';
  const host=document.querySelector('.research-venn');
  if(!host)return;
  const combinations={experiment:['experiment'],model:['model'],assessment:['assessment'],em:['experiment','model'],ea:['experiment','assessment'],ma:['model','assessment'],integrated:['experiment','model','assessment']};
  const prefixes={experiment:'vennExperiment',model:'vennModel',assessment:'vennAssessment',em:'vennEM',ea:'vennEA',ma:'vennMA',integrated:'vennIntegrated'};
  const labels={experiment:'vennExperiment',model:'vennModel',assessment:'vennAssessment'};
  let selected='integrated';
  function render(){
    const members=combinations[selected];
    host.dataset.selection=selected;
    host.querySelectorAll('[data-venn-select]').forEach(button=>{
      const key=button.dataset.vennSelect;
      button.setAttribute('aria-pressed',String(key===selected));
      if(['em','ea','ma'].includes(key))button.setAttribute('aria-label',combinations[key].map(id=>siteText(labels[id])).join(' + '));
    });
    host.querySelectorAll('[data-venn-circle]').forEach(circle=>circle.classList.toggle('is-selected',members.includes(circle.dataset.vennCircle)));
    for(const [id,suffix] of [['title','Title'],['description','Desc'],['tags','Tags']]){
      const element=document.getElementById('venn-panel-'+id);
      element.dataset.i18n=prefixes[selected]+suffix;
      element.textContent=siteText(prefixes[selected]+suffix);
    }
  }
  host.addEventListener('click',event=>{
    const target=event.target.closest('[data-venn-select],[data-venn-circle]');
    const key=target?.dataset.vennSelect||target?.dataset.vennCircle;
    if(!combinations[key])return;
    selected=key;render();
  });
  document.addEventListener('site:language',render);render();
})();
