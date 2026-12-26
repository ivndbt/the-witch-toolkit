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
    close: 'Close',
    infoText: '<h2>The Witch Toolkit</h2><p>Made with \u2665 as a Christmas gift for my wife.<br><a href="https://ivndbt.com/" target="_blank">~ivndbt</a> · Christmas 2026</p><hr><p><a href="https://github.com/ivndbt/the-witch-toolkit/" target="_blank" rel="noopener">Source code</a></p>',
    soonText: '<h2>More to come</h2><p>More tools will appear on the homepage. If you have any suggestions, use the link at the bottom of the screen.</p>'
  },
  it: {
    tagline:'Strumenti tascabili per streghe.',
    tarots:'· Tarocchi ·',
    runes:'· ??? ·',
    madeBy:'Creato da',
    forWho:'per sua moglie',
    contactMe: 'suggerimenti',
    close: 'Chiudi',
    infoText: '<h2>The Witch Toolkit</h2><p>Fatto con \u2665 come regalo di Natale per mia moglie.<br><a href="https://ivndbt.com/" target="_blank">~ivndbt</a> · Natale 2026</p><hr><p><a href="https://github.com/ivndbt/the-witch-toolkit/" target="_blank" rel="noopener">Codice sorgente</a></p>',
    soonText: '<h2>Altro in arrivo</h2><p>Nuovi strumenti compariranno nella homepage. Se hai dei suggerimenti, usa il link in fondo allo schermo.</p>'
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

/* ---------- Dialogs: info (credits) and "coming soon" ---------- */
const dlg = document.getElementById('dlg');

function openDialog(key){
  document.getElementById('dlgText').innerHTML = I18N[lang][key];
  const box = document.getElementById('dlgBtns');
  box.textContent = '';
  const b = document.createElement('button');
  b.textContent = I18N[lang].close;
  b.onclick = () => dlg.close();
  box.appendChild(b);
  dlg.showModal();
}

document.getElementById('btnInfo').onclick = () => openDialog('infoText');

// Projects that are not built yet open the message instead of going to their page
document.querySelectorAll('a[data-soon]').forEach(a => {
  a.onclick = e => { e.preventDefault(); openDialog('soonText'); };
});

/* Feedback link: the address is assembled here so it is not in plain text in the HTML */
const mail = ['ivndbt', 'gmail.com'].join('@');
document.getElementById('mailLink').href = 'mailto:' + mail + '?subject=' + encodeURIComponent('The Witch Toolkit suggestions');