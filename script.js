// Particles.js Configuration
particlesJS("particles-js", {
  particles: {
    number: { value: 80, density: { enable: true, value_area: 800 } },
    color: { value: "#3b82f6" },
    shape: { type: "circle" },
    opacity: { value: 0.1, random: true },
    size: { value: 3, random: true },
    line_linked: { enable: false },
    move: { enable: true, speed: 1, direction: "none", random: true },
  },
  interactivity: {
    detect_on: "canvas",
    events: { onhover: { enable: true, mode: "repulse" } },
  },
});

// Dynamic Text Effect
const dynamicText = document.querySelector(".text");
const cursor = document.querySelector(".cursor");
const texts = ["Software Developer", "AI/ML Engineer", "Full-Stack Developer"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentText = texts[textIndex];

  if (isDeleting) {
    dynamicText.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    dynamicText.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1500);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    setTimeout(typeEffect, 500);
  } else {
    setTimeout(typeEffect, isDeleting ? 50 : 100);
  }
}

// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  } else {
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
  }
});

// Back to Top Button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 500) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Project Modal
const projectButtons = document.querySelectorAll(".project-detail");
const modal = document.getElementById("projectModal");
const closeModal = document.querySelector(".close-modal");
const modalTitle = document.getElementById("modalTitle");
const modalTech = document.getElementById("modalTech");
const modalDescription = document.getElementById("modalDescription");
const modalFeatures = document.getElementById("modalFeatures");
const modalGithub = document.getElementById("modalGithub");
const modalLive = document.getElementById("modalLive");

// Project data
const projects = [
  {
    title: "Forum Website",
    description:
      "A comprehensive platform for users to post and discuss topics in various categories. This project includes user authentication, real-time updates, and moderation tools. Users can create threads, comment on posts, and receive notifications.",
    features: [
      "User authentication and profile management",
      "Real-time updates with WebSockets",
      "Rich text editor for posts and comments",
      "Moderation tools for administrators",
      "Search functionality across all content",
    ],
    tech: ["React", "Spring Boot", "MySQL", "WebSocket"],
    github: "#",
    live: "#",
  },
  {
    title: "Hotel Management System",
    description:
      "A desktop application for managing hotel operations including room booking, inventory management, billing, and customer relationship management. The system provides a comprehensive solution for hotel staff to manage daily operations efficiently.",
    features: [
      "Room booking and availability management",
      "Customer check-in/check-out system",
      "Inventory management for supplies",
      "Billing and invoice generation",
      "Reporting and analytics dashboard",
    ],
    tech: ["Java", "Swing", "MySQL", "JasperReports"],
    github: "#",
    live: "#",
  },
  {
    title: "Tic-Tac-Toe AI",
    description:
      "A web-based game with an interactive UI and AI opponent using the minimax algorithm. The game features different difficulty levels, score tracking, and responsive design that works on all devices.",
    features: [
      "AI opponent with minimax algorithm",
      "Multiple difficulty levels",
      "Score tracking and game history",
      "Responsive design for all devices",
      "Attractive UI with animations",
    ],
    tech: ["JavaScript", "HTML5", "CSS3", "Canvas"],
    github: "#",
    live: "#",
  },
  {
    title: "Online Doctor Appointment System",
    description:
      "A web portal for booking doctor consultations and managing schedules. Patients can search for doctors by specialty, view availability, book appointments, and receive reminders. Doctors can manage their schedules and view patient history.",
    features: [
      "Doctor search by specialty and location",
      "Appointment scheduling with calendar view",
      "Email and SMS reminders",
      "Patient medical history management",
      "Admin dashboard for system management",
    ],
    tech: ["PHP", "JavaScript", "MySQL", "Twilio API"],
    github: "#",
    live: "#",
  },
];

projectButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    const project = projects[index];
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    // Clear previous content
    modalTech.innerHTML = "";
    modalFeatures.innerHTML = "";

    // Add tech tags
    project.tech.forEach((tech) => {
      const tag = document.createElement("span");
      tag.textContent = tech;
      modalTech.appendChild(tag);
    });

    // Add features
    project.features.forEach((feature) => {
      const li = document.createElement("li");
      li.textContent = feature;
      modalFeatures.appendChild(li);
    });

    // Set links
    modalGithub.href = project.github;
    modalLive.href = project.live;

    // Show modal with animation
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  });
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});

// Form Submission
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get form data
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);

  // Show success message with animation
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;

  submitBtn.textContent = "✓ Message Sent!";
  submitBtn.style.backgroundColor = "#10b981";

  setTimeout(() => {
    submitBtn.textContent = originalText;
    submitBtn.style.backgroundColor = "";
  }, 3000);

  // Reset form
  contactForm.reset();

  // You can add actual form submission here (AJAX/fetch)
  console.log("Form submitted:", data);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  // Start typing effect
  setTimeout(typeEffect, 1500);

  // Add animation classes to elements
  const sections = document.querySelectorAll("section");
  const observerOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px",
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";
    section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    sectionObserver.observe(section);
  });

  // Initialize skill bars with Intersection Observer
  const skillBars = document.querySelectorAll(".bar");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const percent = bar.getAttribute("data-percent");
          const progressBar = bar.querySelector(".progress");

          // Remove any existing width style
          progressBar.style.removeProperty("width");

          // Force reflow to restart animation
          void progressBar.offsetWidth;

          // Add class to trigger animation
          progressBar.classList.add("animate");

          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.5 },
  );

  skillBars.forEach((bar) => {
    observer.observe(bar);
  });

  // Add hover effect to project cards
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-10px)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
    });
  });

  // Animate counters when about section is visible
  const statNumbers = document.querySelectorAll(".stat-info h3");
  const aboutSection = document.getElementById("about");

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          statNumbers.forEach((stat) => {
            const target = parseInt(stat.textContent);
            let current = 0;
            const increment = target / 50;

            const updateCounter = () => {
              if (current < target) {
                current += increment;
                stat.textContent = Math.ceil(current) + "+";
                requestAnimationFrame(updateCounter);
              } else {
                stat.textContent = target + "+";
              }
            };

            updateCounter();
          });

          counterObserver.unobserve(aboutSection);
        }
      });
    },
    { threshold: 0.5 },
  );

  if (aboutSection) {
    counterObserver.observe(aboutSection);
  }
});

// Handle mobile menu
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navLinks.style.display =
      navLinks.style.display === "flex" ? "none" : "flex";

    // Animate hamburger
    const lines = hamburger.querySelectorAll(".line");
    lines.forEach((line) => line.classList.toggle("active"));
  });
}

// Add scroll spy for navigation
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-links a");

  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});
// emailjs.init("g_ZgjQH4_RrdvWBDK");

// document.getElementById("contactForm").addEventListener("submit", function (e) {
//   e.preventDefault();
//   //   for (let pair of formData.entries()) {
//   //     console.log(pair[0] + ": " + pair[1]);
//   //   }
//   emailjs
//     .sendForm("service_9r130r4", "template_jz6ir83", this)
//     .then(function () {
//       alert("Message Sent Successfully!");
//     });
// });
