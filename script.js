// Smooth scrolling for navigation links
document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu toggle (if needed in future)
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll(".nav-menu a");
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe elements for scroll animations
  const animatedElements = document.querySelectorAll(
    ".achievement-card, .timeline-item, .gallery-item, .bio-content"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

  // Counter animation for hero stats
  function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    function updateCounter() {
      start += increment;
      if (start < target) {
        element.textContent = Math.ceil(start);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    }

    updateCounter();
  }

  // Parallax effect for hero section
  window.addEventListener("scroll", function () {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector(".hero-section");

    if (heroSection) {
      heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
  });

  // Gallery hover effects
  const galleryItems = document.querySelectorAll(".gallery-item");
  galleryItems.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.05) rotate(2deg)";
    });

    item.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1) rotate(0deg)";
    });
  });

  // Achievement cards staggered animation
  const achievementCards = document.querySelectorAll(".achievement-card");
  achievementCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });

  // Timeline items alternate animation
  const timelineItems = document.querySelectorAll(".timeline-item");
  timelineItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.2}s`;
  });

  // Typing effect for hero title
  function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = "";

    function type() {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }

    type();
  }

  // Initialize typing effect for hero title
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    const originalText = heroTitle.textContent;
    setTimeout(() => {
      typeWriter(heroTitle, originalText, 150);
    }, 1000);
  }

  // Color theme toggle (optional enhancement)
  let currentTheme = "default";

  function toggleTheme() {
    const body = document.body;
    if (currentTheme === "default") {
      body.classList.add("dark-theme");
      currentTheme = "dark";
    } else {
      body.classList.remove("dark-theme");
      currentTheme = "default";
    }
  }

  // Add theme toggle button (if needed)
  const themeToggle = document.createElement("button");
  themeToggle.innerHTML = "🌙";
  themeToggle.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        border: none;
        background: rgba(255, 255, 255, 0.2);
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        z-index: 1000;
        backdrop-filter: blur(10px);
        transition: all 0.3s ease;
    `;

  themeToggle.addEventListener("click", toggleTheme);
  document.body.appendChild(themeToggle);

  // Scroll progress indicator
  const scrollProgress = document.createElement("div");
  scrollProgress.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(45deg, #ff6b6b, #ffd93d);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
  document.body.appendChild(scrollProgress);

  window.addEventListener("scroll", function () {
    const scrollPercent =
      (window.scrollY /
        (document.documentElement.scrollHeight - window.innerHeight)) *
      100;
    scrollProgress.style.width = scrollPercent + "%";
  });

  // Image placeholder loading effect
  const imagePlaceholders = document.querySelectorAll(".image-placeholder");
  imagePlaceholders.forEach((placeholder) => {
    placeholder.addEventListener("mouseenter", function () {
      this.style.background = "linear-gradient(135deg, #606060, #808080)";
    });

    placeholder.addEventListener("mouseleave", function () {
      this.style.background = "linear-gradient(135deg, #505050, #707070)";
    });
  });

  // Social links hover effects
  const socialLinks = document.querySelectorAll(".social-link");
  socialLinks.forEach((link) => {
    link.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px) scale(1.1)";
    });

    link.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });

  // Easter egg: Konami code for special effect
  let konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
  let konamiIndex = 0;

  document.addEventListener("keydown", function (e) {
    if (e.keyCode === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        // Special effect when Konami code is entered
        document.body.style.animation = "rainbow 2s infinite";
        setTimeout(() => {
          document.body.style.animation = "";
          konamiIndex = 0;
        }, 5000);
      }
    } else {
      konamiIndex = 0;
    }
  });

  // Add rainbow animation CSS
  const style = document.createElement("style");
  style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            25% { filter: hue-rotate(90deg); }
            50% { filter: hue-rotate(180deg); }
            75% { filter: hue-rotate(270deg); }
            100% { filter: hue-rotate(360deg); }
        }
        
        .dark-theme {
            filter: invert(1) hue-rotate(180deg);
        }
        
        .dark-theme img,
        .dark-theme video,
        .dark-theme .image-placeholder {
            filter: invert(1) hue-rotate(180deg);
        }
    `;
  document.head.appendChild(style);

  // Performance optimization: Lazy loading simulation
  const lazyElements = document.querySelectorAll(
    ".achievement-card, .gallery-item"
  );

  const lazyObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("loaded");
        lazyObserver.unobserve(entry.target);
      }
    });
  });

  lazyElements.forEach((el) => {
    lazyObserver.observe(el);
  });

  console.log("🎵 Tyla tribute page loaded successfully! 🎵");
  console.log("Tip: Try the arrow keys sequence ↑↑↓↓←→←→BA for a surprise! 🌈");
});
