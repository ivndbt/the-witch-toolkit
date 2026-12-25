'use strict';

/* ---------- Translations ---------- */
/* The main title is never translated. To add a sub-project, add its key to both languages
   and use the same key in data-i on its link in index.html. */
const I18N = {
  en: {
    tagline:'Pocket tools for witches.',
    tarots:'· Tarots ·',
    runes:'· ??? ·',
    madeBy:'Made by',
    forWho:'for his wife',
    contactMe: 'feedbacks',
    sourceCode: 'source'
  },
  it: {
    tagline:'Strumenti tascabili per streghe.',
    tarots:'· Tarocchi ·',
    runes:'· ??? ·',
    madeBy:'Creato da',
    forWho:'per sua moglie',
    contactMe: 'suggerimenti',
    sourceCode: 'sorgente'
  }
};

/* Save the selected language in localStorage to preselect it on the subprojects */
const LANG_KEY = 'witchtoolkit:lang';
let lang = 'en';
try {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved && I18N[saved]) lang = saved;
} catch (e) {} // storage can be blocked (e.g. private mode)

/* ---------- Language ---------- */
const btnLang = document.getElementById('btnLang');
const langMenu = document.getElementById('langMenu');

function applyLang(){
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i]').forEach(el => el.textContent = I18N[lang][el.dataset.i]);
  langMenu.querySelectorAll('[data-lang]').forEach(b => {
    if (b.dataset.lang === lang) b.setAttribute('aria-current', 'true');
    else b.removeAttribute('aria-current');
  });
}

function toggleMenu(open){
  langMenu.hidden = !open;
  btnLang.setAttribute('aria-expanded', String(open));
}

btnLang.onclick = () => toggleMenu(langMenu.hidden);

langMenu.querySelectorAll('[data-lang]').forEach(b => {
  b.onclick = () => {
    lang = b.dataset.lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    applyLang(); toggleMenu(false); btnLang.focus();
  };
});

// Close on outside click or Escape
document.addEventListener('click', e => {
  if (!e.target.closest('.lang')) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !langMenu.hidden){ toggleMenu(false); btnLang.focus(); }
});

applyLang();

/* Feedback link: the address is assembled here so it is not in plain text in the HTML */
const mail = ['ivndbt', 'gmail.com'].join('@');
document.getElementById('mailLink').href = 'mailto:' + mail + '?subject=' + encodeURIComponent('The Witch Toolkit suggestions');