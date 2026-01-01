document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  let lastScrollTop = 0;

  window.addEventListener("scroll", function () {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    lastScrollTop = scrollTop;
  });

  navToggle.addEventListener("click", function () {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navToggle.classList.remove("active");
      navMenu.classList.remove("active");
    });
  });

  const typingText = document.getElementById("typingText");
  const textArray = ["Frontend Developer", "React & Vue Specialist", "Mentor"];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 100;

  function type() {
    const currentText = textArray[textIndex];

    if (isDeleting) {
      typingText.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = 50;
    } else {
      typingText.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 100;
    }

    if (!isDeleting && charIndex === currentText.length) {
      typingDelay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % textArray.length;
      typingDelay = 500;
    }

    setTimeout(type, typingDelay);
  }

  type();

  const statNumbers = document.querySelectorAll(".stat-number");
  let statsAnimated = false;

  function animateStats() {
    statNumbers.forEach((stat) => {
      const target = parseInt(stat.getAttribute("data-target"));
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          stat.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          stat.textContent = target;
        }
      };

      updateCounter();
    });
  }

  const skillProgress = document.querySelectorAll(".skill-progress");
  let skillsAnimated = false;

  function animateSkills() {
    skillProgress.forEach((skill) => {
      const progress = skill.getAttribute("data-progress");
      skill.style.width = progress + "%";
    });
  }

  const observerOptions = {
    threshold: 0.3,
    rootMargin: "0px",
  };

  const statsObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !statsAnimated) {
        animateStats();
        statsAnimated = true;
      }
    });
  }, observerOptions);

  const skillsObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !skillsAnimated) {
        animateSkills();
        skillsAnimated = true;
      }
    });
  }, observerOptions);

  const aboutSection = document.querySelector(".about-stats");
  const skillsSection = document.querySelector(".skills");

  if (aboutSection) {
    statsObserver.observe(aboutSection);
  }

  if (skillsSection) {
    skillsObserver.observe(skillsSection);
  }

  const fadeElements = document.querySelectorAll(
    ".skill-category, .project-card, .about-content, .contact-content"
  );

  const fadeObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px",
    }
  );

  fadeElements.forEach((element) => {
    element.classList.add("fade-in");
    fadeObserver.observe(element);
  });

  const contactForm = document.getElementById("contactForm");
  // contactForm.addEventListener("submit", function (e) {
  //   e.preventDefault();

  //   const name = document.getElementById("name").value;
  //   const email = document.getElementById("email").value;
  //   const subject = document.getElementById("subject").value;
  //   const message = document.getElementById("message").value;

  //   console.log("Form submitted:", { name, email, subject, message });

  //   alert("Thank you for your message! I will get back to you soon.");

  //   contactForm.reset();
  // });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        const navHeight = navbar.offsetHeight;
        const targetPosition = target.offsetTop - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });

  const parallaxElements = document.querySelectorAll(
    ".hero::before, .hero::after"
  );
  window.addEventListener("scroll", function () {
    const scrolled = window.pageYOffset;
    parallaxElements.forEach((element) => {
      const speed = 0.5;
      element.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });

  window.addEventListener("load", function () {
    document.body.style.opacity = "0";
    setTimeout(() => {
      document.body.style.transition = "opacity 0.5s ease";
      document.body.style.opacity = "1";
    }, 100);
  });

  const skillCategories = document.querySelectorAll(".skill-category");
  skillCategories.forEach((category, index) => {
    category.style.transitionDelay = `${index * 0.1}s`;
  });
});


//Email
(function() {
  // Replace with your actual EmailJS Public Key
  emailjs.init("rX8Em2Kf1j-2oRghW");
})();

document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const btn = event.target.querySelector('button');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  // These IDs come from your EmailJS dashboard
  const serviceID = 'service_cuzgyxq';
  const templateID = 'template_m61uesu';

  emailjs.sendForm(serviceID, templateID, this)
      .then(() => {
          btn.textContent = 'Send Message';
          btn.disabled = false;
          
          // Show Success Toast
          showToast("Message sent successfully! 🚀", "#4fbe87");
          
          // Reset the form
          document.getElementById('contactForm').reset();
      }, (err) => {
          btn.textContent = 'Send Message';
          btn.disabled = false;
          
          // Show Error Toast
          showToast("Failed to send message. Please try again.", "#f3616d");
          console.error(JSON.stringify(err));
      });
});

// Toast Function
function showToast(message, color) {
  Toastify({
      text: message,
      duration: 3000,
      gravity: "top", // `top` or `bottom`
      position: "right", // `left`, `center` or `right`
      style: {
          background: color,
          borderRadius: "8px",
      }
  }).showToast();
}

// Automatically update the footer year
document.getElementById('currentYear').textContent = new Date().getFullYear();