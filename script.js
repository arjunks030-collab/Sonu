document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-links li');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      // Toggle Nav
      navLinks.classList.toggle('nav-active');

      // Hamburger Animation
      hamburger.classList.toggle('toggle');
      if (hamburger.classList.contains('toggle')) {
        hamburger.innerHTML = '&#10005;'; // Close icon
      } else {
        hamburger.innerHTML = '&#9776;'; // Hamburger icon
      }
    });
  }

  // Close mobile menu when a link is clicked
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('nav-active')) {
        navLinks.classList.remove('nav-active');
        hamburger.classList.remove('toggle');
        hamburger.innerHTML = '&#9776;';
      }
    });
  });

  // Reveal Animations on Scroll
  const revealElements = document.querySelectorAll('.reveal');

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    revealElements.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        el.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger on load
});
