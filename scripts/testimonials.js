// testimonial slider
(function(){
  const slides = document.querySelectorAll('.testimonial-card');
  if (!slides.length) return;
  let currentSlide = 0; const dots = document.querySelectorAll('.nav-dot'); const totalSlides = slides.length;
  function showSlide(n){ currentSlide = (n + totalSlides) % totalSlides; const track = document.querySelector('.testimonial-track'); if (track) track.style.transform = `translateX(-${currentSlide * 100}%)`; dots.forEach((d,i)=>d.classList.toggle('active', i===currentSlide)); }
  dots.forEach((dot,i)=>dot.addEventListener('click', ()=>showSlide(i)));
  setInterval(()=>showSlide(currentSlide+1), 5000);
})();
