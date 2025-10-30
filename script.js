const nav = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('.section');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-links');

// Scroll effects
window.addEventListener('scroll', () => {
  if(window.scrollY > 50) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 60;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if(window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight){
      navLinks.forEach(link => link.classList.remove('active'));
      document.querySelector(`.nav-links a[href="#${sectionId}"]`).classList.add('active');
      section.classList.add('visible');
    }
  });
});

// Hamburger toggle
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

// Close menu on link click (mobile)
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if(navMenu.classList.contains('show')) navMenu.classList.remove('show');
  });
});
