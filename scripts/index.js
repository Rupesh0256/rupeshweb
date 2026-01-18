// Page-specific script for index.html: intro overlay, typed, particles, filtering, testimonials, smooth scroll, contact form
// (Intro overlay removed — no-op)

// Typed.js - ensure lib loaded
if (window.Typed) {
  new Typed('#typed', { strings: ["Crafting Visual Excellence Since 2017","Graphic Design Expert","Branding Specialist","Digital Marketing Strategist","Content Creator"], typeSpeed:60, backSpeed:40, loop:true, backDelay:1500 });
}

// Particles (safe guard) — tuned for legibility
if (window.particlesJS) {
  particlesJS('particles-js', {
    particles: {
      number: { value: 100, density: { enable: true, value_area: 800 } },
      color: { value: '#ffffff' },
      shape: { type: 'circle' },
      opacity: { value: 0.6, random: false },
      size: { value: 1.6, random: true },
      line_linked: { enable: true, distance: 140, color: '#ffffff', opacity: 0.06, width: 1 },
      move: { enable: true, speed: 1.2, direction: 'none', out_mode: 'out' }
    },
    interactivity: {
      detect_on: 'canvas',
      events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' }, resize: true },
      modes: { grab: { distance: 140, line_linked: { opacity: 0.2 } }, push: { particles_nb: 4 } }
    },
    retina_detect: true
  });
}

// Portfolio filtering (if present)
document.querySelectorAll('.filter-button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter-button').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const filterValue = button.getAttribute('data-filter');
    document.querySelectorAll('.portfolio-item').forEach(item => {
      if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) item.style.display = 'block'; else item.style.display = 'none';
    });
  });
});

// Testimonial slider (if present)
(function(){
  const slides = document.querySelectorAll('.testimonial-card');
  if (!slides.length) return;
  let currentSlide = 0; const dots = document.querySelectorAll('.nav-dot'); const totalSlides = slides.length;
  function showSlide(n){ currentSlide = (n + totalSlides) % totalSlides; const track = document.querySelector('.testimonial-track'); if (track) track.style.transform = `translateX(-${currentSlide * 100}%)`; dots.forEach((d,i)=>d.classList.toggle('active', i===currentSlide)); }
  dots.forEach((dot,i)=>dot.addEventListener('click', ()=>showSlide(i)));
  setInterval(()=>showSlide(currentSlide+1), 5000);
})();

// Smooth scrolling for in-page anchors (already guarded in index earlier)
document.addEventListener('click', function(e){ try { const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return; if (a.closest && a.closest('#site-header')) return; const hash = a.getAttribute('href'); const target = document.querySelector(hash); if (!target) return; e.preventDefault(); window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' }); } catch(err){ console.warn(err); } });

// Contact form handler
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    this.reset();
  });
}

// Promo Overlay Logic
const overlay = document.getElementById('promo-overlay');
const closeBtn = document.getElementById('close-overlay');

if (overlay && closeBtn) {
  // Show overlay after 1.5 seconds
  setTimeout(() => {
    overlay.classList.add('active');
  }, 1500);

  closeBtn.addEventListener('click', () => {
    overlay.classList.remove('active');
  });

  // Close when clicking outside the image
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
    }
  });
}
