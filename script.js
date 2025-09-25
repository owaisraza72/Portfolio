// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contact-form');
const yearSpan = document.getElementById('year');
const projectCards = document.querySelectorAll('.project-card');

// Theme Toggle
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  
  if (document.body.classList.contains('light')) {
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', 'light');
  } else {
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem('theme', 'dark');
  }
});

// Check for saved theme preference
if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light');
  themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
  navbar.querySelector('ul').classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navbar.querySelector('ul').classList.remove('active');
  });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    
    const targetId = link.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Set current year in footer
yearSpan.textContent = new Date().getFullYear();

// Contact Form Submission
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  
  // Simple validation
  if (!name || !email || !message) {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Please fill in all fields',
      confirmButtonColor: '#6e48aa'
    });
    return;
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Please enter a valid email address',
      confirmButtonColor: '#6e48aa'
    });
    return;
  }
  
  // Show success message
  Swal.fire({
    icon: 'success',
    title: 'Thank You!',
    text: 'Your message has been sent successfully',
    confirmButtonColor: '#6e48aa'
  });
  
  // Reset form
  contactForm.reset();
});

// Animate project cards on scroll
const animateOnScroll = () => {
  projectCards.forEach(card => {
    const cardPosition = card.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;
    
    if (cardPosition < screenPosition) {
      card.classList.add('visible');
    }
  });
};

// Check if element is in viewport
const isInViewport = (element) => {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.bottom >= 0
  );
};

// Initialize animations when page loads
window.addEventListener('load', () => {
  // Animate project cards that are already in view
  projectCards.forEach(card => {
    if (isInViewport(card)) {
      card.classList.add('visible');
    }
  });
  
  // Typewriter effect for hero title
  const heroTitle = document.querySelector('.hero-title');
  const text = "Hi, I'm Owais Raza";
  let i = 0;
  
  const typeWriter = () => {
    if (i < text.length) {
      document.querySelector('.typewriter-text').textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  };
  
  typeWriter();
});

// Add scroll event listener for animations
window.addEventListener('scroll', animateOnScroll);








// Newsletter Form Submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('input[type="email"]');
    
    if (emailInput.value) {
      Swal.fire({
        icon: 'success',
        title: 'Subscribed!',
        text: 'Thank you for subscribing to our newsletter',
        confirmButtonColor: '#6e48aa'
      });
      emailInput.value = '';
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Please enter your email address',
        confirmButtonColor: '#6e48aa'
      });
    }
  });
}

// Animate social icons on hover
const socialIcons = document.querySelectorAll('.social-icon');
socialIcons.forEach(icon => {
  icon.addEventListener('mouseenter', () => {
    icon.style.transform = 'translateY(-5px)';
  });
  
  icon.addEventListener('mouseleave', () => {
    icon.style.transform = 'translateY(0)';
  });
});





