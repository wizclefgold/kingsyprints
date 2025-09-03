// ======== Mobile Navigation Toggle =========
const toggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close menu after clicking a link (for mobile UX)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// ======== Contact Form Handling =========
const form = document.getElementById('contact-form');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  alert('Message sent! We’ll get back to you shortly.');
  form.reset();
});

// ======== Reveal on Scroll Animations =========
const animatedItems = document.querySelectorAll('.fade-in, .slide-up, .zoom-in');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // Optional: reveal only once
    }
  });
}, { threshold: 0.1 });

animatedItems.forEach(item => {
  observer.observe(item);
});
document.querySelectorAll('.accordion-toggle').forEach(button => {
  button.addEventListener('click', () => {
    const isActive = button.classList.contains('active');

    // Optional: close all others
    document.querySelectorAll('.accordion-toggle').forEach(btn => {
      btn.classList.remove('active');
      btn.nextElementSibling.style.maxHeight = null;
    });

    if (!isActive) {
      button.classList.add('active');
      button.nextElementSibling.style.maxHeight = button.nextElementSibling.scrollHeight + "px";
    }
  });
});
// ===== Scroll to Top Button =====
const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
