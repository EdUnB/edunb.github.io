/* The complete timeline remains readable without JavaScript. */
(() => {
  'use strict';
  const host=document.querySelector('.career-timeline');
  if(!host||!window.SITE_CAREER)return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const replay=document.getElementById('career-replay');
  function labels(){
    for(const item of window.SITE_CAREER.items){
      const row=host.querySelector('[data-career-id='+item.id+']');
      row.querySelector('.career-period').textContent=item.start+'–'+(item.end??siteText('careerPresent'));
      row.querySelectorAll('[data-career-field]').forEach(n=>n.textContent=item[n.dataset.careerField][siteLanguage()]);
    }
  }
  function play(){
    host.classList.remove('is-animating');
    if(motion.matches)return;
    void host.offsetWidth;host.classList.add('is-animating');
  }
  replay.hidden=motion.matches;
  replay.addEventListener('click',play);
  motion.addEventListener('change',()=>{replay.hidden=motion.matches;if(motion.matches)host.classList.remove('is-animating');});
  document.addEventListener('site:language',labels);labels();
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting)){play();observer.disconnect();}
    },{threshold:.15});observer.observe(host);
  }else play();
})();
