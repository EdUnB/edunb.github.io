/* Preserve incoming links from the former single-page site. */
(() => {
  const routes={about:'profile.html',network:'profile.html',awards:'profile.html',editorial:'profile.html',contact:'profile.html',
    research:'research.html',projects:'research.html',publications:'research.html',collaborations:'network.html','scopus-impact':'research.html',
    supervision:'supervision.html',undergraduate:'supervision.html','alumni-title':'supervision.html',tools:'tools.html','sustainable-development':'sustainability.html'};
  function legacy(){
    if(document.body.dataset.sitePage!=='home')return;
    const target=routes[location.hash.slice(1)];
    if(target)location.replace(target+location.search+location.hash);
  }
  window.addEventListener('hashchange',legacy);legacy();
})();
