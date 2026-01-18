// Shared site script: inject header/footer, normalize header links, init AOS, and guarded mobile menu
(async function(){
  // ensure DOM is ready before manipulating placeholders
  if (document.readyState === 'loading') await new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve));

  // Determine if we are in the 'blogs' subdirectory
  const inBlogsDir = window.location.pathname.includes('/blogs/');
  const rootPath = inBlogsDir ? '../' : '';

  async function injectFragments(){
    try {
      const [hRes, fRes] = await Promise.all([fetch(rootPath + 'header.html'), fetch(rootPath + 'footer.html')]);
      const headerEl = document.getElementById('site-header');
      const footerEl = document.getElementById('site-footer');
      if (hRes.ok && headerEl) {
        headerEl.innerHTML = await hRes.text();
        // Fix relative links in header if we are in a subdirectory
        if (inBlogsDir) {
          const links = headerEl.querySelectorAll('a:not([href^="#"]):not([href^="http"]):not([href^="mailto"])');
          links.forEach(a => {
            const href = a.getAttribute('href');
            if (href && !href.startsWith('../')) a.setAttribute('href', rootPath + href);
          });
        }
        
        // Highlight active link
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        headerEl.querySelectorAll('.nav-link').forEach(link => {
          if (link.getAttribute('href') === currentPage) link.classList.add('active');
        });
      }
      if (fRes.ok && footerEl) footerEl.innerHTML = await fRes.text();
    } catch(e){ console.error('Fragment injection failed', e); }
  }

  function initMobileMenu(){
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    const mainNav = document.getElementById('mainNav');
    if (!mobileMenuButton || !mainNav) return false;

    mobileMenuButton.addEventListener('click', () => {
      mainNav.classList.toggle('active');
      mobileMenuButton.classList.toggle('active');
    });

    mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      mainNav.classList.remove('active');
      mobileMenuButton.classList.remove('active');
    }));

    return true;
  }

  function initAIDropdown() {
    const aiAssistantBtn = document.getElementById('aiAssistantBtn');
    const aiDropdown = document.getElementById('aiDropdown');
    if (!aiAssistantBtn || !aiDropdown) return false;

    aiAssistantBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      aiDropdown.classList.toggle('show');
    });

    // AI Assistant animation on hover
    aiAssistantBtn.addEventListener('mouseenter', () => {
      const pulse = aiAssistantBtn.querySelector('.ai-pulse');
      if (pulse) pulse.style.animationDuration = '0.8s';
    });
    aiAssistantBtn.addEventListener('mouseleave', () => {
      const pulse = aiAssistantBtn.querySelector('.ai-pulse');
      if (pulse) pulse.style.animationDuration = '1.5s';
    });

    document.addEventListener('click', (e) => {
      if (!aiDropdown.contains(e.target) && !aiAssistantBtn.contains(e.target)) {
        aiDropdown.classList.remove('show');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        aiDropdown.classList.remove('show');
      }
    });

    return true;
  }

  function injectWhatsApp() {
    if (document.querySelector('.whatsapp-button')) return;
    const waBtn = document.createElement('a');
    waBtn.href = 'https://wa.me/9779844400539';
    waBtn.className = 'whatsapp-button';
    waBtn.target = '_blank';
    waBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>';
    document.body.appendChild(waBtn);
  }

  await injectFragments();
  injectWhatsApp();
  if (window.AOS) AOS.init({ duration: 900, once: true });

  if (!initMobileMenu()) {
    const observer = new MutationObserver((mutations, obs) => {
      if (initMobileMenu() && initAIDropdown()) {
        obs.disconnect();
      }
    });
    observer.observe(document.getElementById('site-header') || document.body, { childList: true, subtree: true });
  }
  initAIDropdown();
})();
