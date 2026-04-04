/* ======================================
   SHARED TABLE DINNER — JavaScript
   ====================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ========== NAVBAR SCROLL EFFECT ==========
  const navbar = document.getElementById('navbar');
  const heroBgImg = document.getElementById('heroBgImg');
  let lastScroll = 0;

  const handleNavScroll = () => {
    const scrollY = window.scrollY;
    
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Parallax on hero image
    if (heroBgImg && scrollY < window.innerHeight) {
      heroBgImg.style.transform = `scale(1.05) translateY(${scrollY * 0.15}px)`;
    }

    lastScroll = scrollY;
  };

  window.addEventListener('scroll', handleNavScroll, { passive: true });

  // ========== HAMBURGER MENU ==========
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const mobileOverlay = document.getElementById('mobileOverlay');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
      mobileOverlay.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    mobileOverlay.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      mobileOverlay.classList.remove('active');
      document.body.style.overflow = '';
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ========== SCROLL REVEAL (Intersection Observer) ==========
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Don't unobserve — only trigger once
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ========== ANIMATED NUMBER COUNTERS ==========
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const duration = 2000;
        const startTime = performance.now();

        const animateCounter = (currentTime) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(eased * target);
          
          el.textContent = current + suffix;

          if (progress < 1) {
            requestAnimationFrame(animateCounter);
          } else {
            el.textContent = target + suffix;
          }
        };

        requestAnimationFrame(animateCounter);
        counterObserver.unobserve(el);
      }
    });
  }, {
    threshold: 0.5
  });

  statNumbers.forEach(el => counterObserver.observe(el));

  // ========== TESTIMONIAL CAROUSEL ==========
  const track = document.getElementById('testimonialTrack');
  const dots = document.querySelectorAll('.testimonial-dot');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  let currentSlide = 0;
  const totalSlides = dots.length;
  let autoSlideInterval;

  const goToSlide = (index) => {
    currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  };

  const nextSlide = () => goToSlide(currentSlide + 1);
  const prevSlide = () => goToSlide(currentSlide - 1);

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      resetAutoSlide();
    });

    nextBtn.addEventListener('click', () => {
      nextSlide();
      resetAutoSlide();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.index));
      resetAutoSlide();
    });
  });

  // Auto-slide
  const startAutoSlide = () => {
    autoSlideInterval = setInterval(nextSlide, 5000);
  };

  const resetAutoSlide = () => {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  };

  startAutoSlide();

  // Touch/Swipe support for testimonials
  let touchStartX = 0;
  let touchEndX = 0;

  if (track) {
    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) nextSlide();
        else prevSlide();
        resetAutoSlide();
      }
    }, { passive: true });
  }

  // ========== COUNTDOWN TIMER ==========
  const updateCountdown = () => {
    // Set next event date (April 18, 2025 at 19:00 ICT = UTC+7)
    const eventDate = new Date('2025-04-18T19:00:00+07:00');
    const now = new Date();
    const diff = eventDate - now;

    if (diff <= 0) {
      // Event has passed, show next week
      const nextFriday = new Date();
      nextFriday.setDate(nextFriday.getDate() + ((5 - nextFriday.getDay() + 7) % 7 || 7));
      nextFriday.setHours(19, 0, 0, 0);
      const newDiff = nextFriday - now;
      
      document.getElementById('countDays').textContent = String(Math.floor(newDiff / (1000 * 60 * 60 * 24))).padStart(2, '0');
      document.getElementById('countHours').textContent = String(Math.floor((newDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
      document.getElementById('countMinutes').textContent = String(Math.floor((newDiff % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
      document.getElementById('countSeconds').textContent = String(Math.floor((newDiff % (1000 * 60)) / 1000)).padStart(2, '0');
    } else {
      document.getElementById('countDays').textContent = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0');
      document.getElementById('countHours').textContent = String(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
      document.getElementById('countMinutes').textContent = String(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
      document.getElementById('countSeconds').textContent = String(Math.floor((diff % (1000 * 60)) / 1000)).padStart(2, '0');
    }
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80; // Navbar height
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ========== JOIN FORM ==========
  const joinForm = document.getElementById('joinForm');
  const joinSubmit = document.getElementById('joinSubmit');

  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('joinEmail').value;
      
      // Visual feedback
      const originalText = joinSubmit.textContent;
      joinSubmit.textContent = '✓ You\'re In!';
      joinSubmit.style.background = '#327039';
      joinSubmit.style.color = '#FAFAF5';
      joinSubmit.disabled = true;

      // Reset after 3 seconds
      setTimeout(() => {
        joinSubmit.textContent = originalText;
        joinSubmit.style.background = '';
        joinSubmit.style.color = '';
        joinSubmit.disabled = false;
        joinForm.reset();
      }, 3000);

      console.log('Email submitted:', email);
    });
  }

  // ========== IMAGE LAZY LOADING ==========
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.classList.add('loaded');
          imageObserver.unobserve(img);
        }
      });
    }, {
      rootMargin: '200px'
    });

    lazyImages.forEach(img => imageObserver.observe(img));
  }

  // ========== EXPERIENCE CARD TILT EFFECT ==========
  const cards = document.querySelectorAll('.experience-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768) return; // Skip on mobile
      
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 30;
      const rotateY = (centerX - x) / 30;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
  });

});
