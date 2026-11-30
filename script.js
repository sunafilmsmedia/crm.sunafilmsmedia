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

/* --- Formulaire de liste d'attente --- */
const waitlistForm = document.getElementById('waitlistForm');
const waitlistSuccess = document.getElementById('waitlistSuccess');

if (waitlistForm) {
  waitlistForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = {
      nom: document.getElementById('f-nom').value.trim(),
      courriel: document.getElementById('f-courriel').value.trim(),
      nbCourtiers: document.getElementById('f-nb-courtiers').value.trim(),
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

    waitlistForm.hidden = true;
    waitlistSuccess.classList.add('is-visible');
  });
}
