/* Site behavior (translations live in content/translations.json). */
const translations = window.SITE_TRANSLATIONS;
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');


const siteLocales = {en:'en',pt:'pt-BR',fr:'fr',zh:'zh-Hans'};
function siteLanguage() { return Object.keys(siteLocales).find(key=>siteLocales[key]===document.documentElement.lang)||'en'; }
function siteText(key, values = {}) {
  const lang = siteLanguage();
  return (translations[lang][key] || '').replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
}

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', siteText(open ? 'ariaMenuClose' : 'ariaMenuOpen'));

}

function setLanguage(lang) {
  if (!Object.hasOwn(siteLocales,lang)) lang='en';
  document.documentElement.lang = siteLocales[lang];
  const name = window.SITE_PROFILE.display_name;
  document.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = siteText(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
    element.setAttribute('aria-label', siteText(element.dataset.i18nAriaLabel, { name }));
  });
  document.querySelectorAll('[data-lang]').forEach(button => {
    const active = button.dataset.lang === lang;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('[data-short-cv]').forEach(link=>link.setAttribute('href','cv/'+lang+'.html'));
  document.title = document.body.dataset.sitePage && document.body.dataset.sitePage!=='home' ? siteText(document.body.dataset.pageTitle)+' | '+window.SITE_PROFILE.full_name : siteText('pageTitle', { name });
  document.querySelector('meta[name="description"]').content =
    siteText('pageDescription', { name: window.SITE_PROFILE.full_name });
  setMenu(nav.classList.contains('open'));
  try { localStorage.setItem('edgar-site-lang', lang); } catch (_) {}
  document.dispatchEvent(new CustomEvent('site:language', { detail: { lang } }));
}

let preferred = 'en';
try { const saved=localStorage.getItem('edgar-site-lang'); if(Object.hasOwn(siteLocales,saved)) preferred=saved; } catch (_) {}
setLanguage(preferred);
document.querySelectorAll('[data-lang]').forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', event => {
  if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  setMenu(false);
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if(!nav.contains(event.target)&&!menuButton.contains(event.target))setMenu(false);
});
nav.addEventListener('focusout', event => {
  if(event.relatedTarget&&!nav.contains(event.relatedTarget))setMenu(false);
});
function focusAnchor(){
  let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{return;}
  const target=id&&document.getElementById(id);
  if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}
}
window.addEventListener('hashchange',focusAnchor);
document.addEventListener('DOMContentLoaded',focusAnchor);
window.matchMedia('(max-width: 1100px)').addEventListener('change', () => setMenu(false));
document.querySelector('#year').textContent = new Date().getFullYear();
