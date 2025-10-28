
// Simple language toggle (ES / EN)
document.addEventListener('DOMContentLoaded', function(){
  const btn = document.getElementById('langToggle');
  let lang = localStorage.getItem('vt_lang') || 'es';
  const switchTo = (l) => {
    document.querySelectorAll('[data-es]').forEach(el => el.style.display = (l==='es') ? '' : 'none');
    document.querySelectorAll('[data-en]').forEach(el => el.style.display = (l==='en') ? '' : 'none');
    localStorage.setItem('vt_lang', l);
    btn.textContent = (l==='es') ? 'ES / EN' : 'EN / ES';
  };
  btn.addEventListener('click', function(){
    lang = (lang === 'es') ? 'en' : 'es';
    switchTo(lang);
  });
  switchTo(lang);
});
