// Globals: year, menu toggle, smooth scroll, form handling, CV download, to-top
document.addEventListener('DOMContentLoaded', function(){
    // dynamic years across pages
    ['year','year2','year3','year4'].forEach(id => {
      const el = document.getElementById(id);
      if(el) el.textContent = new Date().getFullYear();
    });
  
    // Nav toggles for mobile (supports multiple pages)
    document.querySelectorAll('.nav-toggle').forEach(btn => {
      const targetId = btn.getAttribute('aria-controls');
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        const nav = document.getElementById(targetId) || btn.nextElementSibling;
        if(nav) nav.style.display = expanded ? '' : 'block';
      });
    });
  
    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', function(e){
        const href = this.getAttribute('href');
        if(href.length > 1){
          e.preventDefault();
          const target = document.querySelector(href);
          if(target){
            target.scrollIntoView({behavior:'smooth', block:'start'});
            target.focus({preventScroll:true});
          }
        }
      });
    });
  
    // Back-to-top
    const toTop = document.getElementById('toTop');
    if(toTop){
      window.addEventListener('scroll', () => {
        if(window.scrollY > 300){ toTop.style.opacity = '1'; toTop.style.visibility = 'visible'; }
        else{ toTop.style.opacity = '0'; toTop.style.visibility = 'hidden'; }
      });
      toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
      toTop.style.transition = 'opacity .25s';
      toTop.style.opacity = '0';
    }
  
    // Form handling - contact full form
    const formFull = document.getElementById('contactFormFull') || document.getElementById('contactForm');
    if(formFull){
      formFull.addEventListener('submit', function(e){
        e.preventDefault();
        const status = document.getElementById('status') || document.getElementById('formStatus');
        const nom = formFull.querySelector('[name="nom"]')?.value.trim();
        const email = formFull.querySelector('[name="email"]')?.value.trim();
        const message = formFull.querySelector('[name="message"]')?.value.trim();
        if(!nom || !email || !message){
          if(status) status.textContent = 'Veuillez remplir les champs obligatoires.';
          return;
        }
        if(status) status.textContent = 'Envoi en cours...';
        // Here you would call your API (fetch) to send the message.
        setTimeout(() => {
          if(status) status.textContent = 'Merci — votre demande a été envoyée (simulation).';
          formFull.reset();
        }, 900);
      });
    }
  });
  
  // CV download (placeholder)
  function downloadCV(e){
    if(e) e.preventDefault();
    // replace with real URL after upload
    const url = 'https://example.com/Amath_Koume_CV.pdf';
    window.open(url, '_blank');
  }
  
  // Mailto fallback on contact page
  function mailtoFallbackContact(){
    const nom = document.getElementById('nom')?.value || '';
    const email = document.getElementById('email')?.value || '';
    const message = document.getElementById('message')?.value || '';
    const subject = encodeURIComponent('Demande de devis - Site web');
    let body = 'Bonjour,%0D%0A%0D%0AJe souhaite obtenir un devis pour mon projet.%0D%0A';
    if(nom) body += '%0D%0ANom: ' + encodeURIComponent(nom);
    if(email) body += '%0D%0AEmail: ' + encodeURIComponent(email);
    if(message) body += '%0D%0A%0D%0ADétails: ' + encodeURIComponent(message);
    body += '%0D%0A%0D%0ACordialement,';
    window.location.href = 'mailto:contact@example.com?subject=' + subject + '&body=' + body;
  }