document.addEventListener('DOMContentLoaded', () => {
  // Slideshow Logic
  const slides = document.querySelectorAll('.slide');
  let currentSlide = 0;

  if (slides.length > 0) {
    // Show first slide
    slides[currentSlide].classList.add('active');

    // Interval to change slides every 5 seconds
    setInterval(() => {
      // Remove active class from current
      slides[currentSlide].classList.remove('active');
      
      // Move to next slide
      currentSlide = (currentSlide + 1) % slides.length;
      
      // Add active class to new
      slides[currentSlide].classList.add('active');
    }, 5000);
  }

  // Highlight active menu item
  const currentLocation = window.location.pathname.split('/').pop();
  const navLinks = document.querySelectorAll('.nav-menu li a');
  
  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === currentLocation || (currentLocation === '' && linkHref === 'index.html')) {
      link.classList.add('active');
    }
  });
});
