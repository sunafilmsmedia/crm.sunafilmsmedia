/* ============================================
   CRM SUNA FILMS MEDIA — JavaScript
   ============================================ */

/* --- Navigation : effet au scroll --- */
const nav = document.getElementById('nav');

if (nav) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }, { passive: true });
}

/* --- Formulaire de démo --- */
const demoForm = document.getElementById('demoForm');
const demoSuccess = document.getElementById('demoSuccess');

if (demoForm) {
  demoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = {
      nom: document.getElementById('f-nom').value.trim(),
      courriel: document.getElementById('f-courriel').value.trim(),
      telephone: document.getElementById('f-telephone').value.trim(),
      agence: document.getElementById('f-agence').value.trim(),
      source: 'crm.sunafilmsmedia.com',
      date: new Date().toISOString(),
    };

    if (!data.nom || !data.courriel) return;

    const webhookUrl = document.querySelector('meta[name="webhook-url"]')?.content;
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).catch(() => {});
    }

    demoForm.hidden = true;
    demoSuccess.classList.add('is-visible');
  });
}
