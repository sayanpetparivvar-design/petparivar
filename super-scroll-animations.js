/**
 * Super Cool Scroll Animations System
 * Advanced scroll effects with 60fps performance
 */

class SuperScrollAnimations {
  constructor() {
    this.scrollY = 0;
    this.lastScrollY = 0;
    this.scrollVelocity = 0;
    this.ticking = false;
    this.particles = [];
    this.morphShapes = [];
    this.observers = [];
    
    this.init();
  }

  init() {
    this.createScrollElements();
    this.setupScrollObservers();
    this.bindScrollEvents();
    this.createParticleSystem();
    this.createMorphingShapes();
    this.setupParallaxBackground();
    this.initializeCounters();
    this.setupMagneticElements();
  }

  createScrollElements() {
    // Create scroll progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.id = 'scrollProgress';
    document.body.appendChild(progressBar);

    // Create particle container
    const particleContainer = document.createElement('div');
    particleContainer.className = 'scroll-particles';
    particleContainer.id = 'scrollParticles';
    document.body.appendChild(particleContainer);

    // Create parallax background
    const parallaxBg = document.createElement('div');
    parallaxBg.className = 'parallax-bg';
    parallaxBg.id = 'parallaxBg';
    document.body.appendChild(parallaxBg);
  }

  setupScrollObservers() {
    // Enhanced intersection observer for scroll reveals
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateElement(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe all scroll-reveal elements
    document.querySelectorAll('.scroll-reveal, .option').forEach(el => {
      revealObserver.observe(el);
    });

    // Text reveal observer
    const textObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          this.startTypewriterEffect(entry.target);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.text-reveal, .typewriter').forEach(el => {
      textObserver.observe(el);
    });

    this.observers.push(revealObserver, textObserver);
  }

  bindScrollEvents() {
    let scrollTimeout;
    
    window.addEventListener('scroll', () => {
      this.scrollY = window.pageYOffset;
      this.scrollVelocity = Math.abs(this.scrollY - this.lastScrollY);
      
      if (!this.ticking) {
        requestAnimationFrame(() => {
          this.updateScrollEffects();
          this.ticking = false;
        });
        this.ticking = true;
      }

      // Clear existing timeout
      clearTimeout(scrollTimeout);
      
      // Set timeout to detect scroll end
      scrollTimeout = setTimeout(() => {
        this.onScrollEnd();
      }, 150);

      this.lastScrollY = this.scrollY;
    }, { passive: true });

    // Mouse move for magnetic effects
    document.addEventListener('mousemove', (e) => {
      this.updateMagneticElements(e);
    });
  }

  updateScrollEffects() {
    this.updateScrollProgress();
    this.updateParallaxBackground();
    this.updateVelocityEffects();
    this.updateTiltEffects();
    this.updateGlowEffects();
    this.spawnScrollParticles();
    this.updateMorphingShapes();
  }

  updateScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');
    if (progressBar) {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (this.scrollY / scrollHeight) * 100;
      progressBar.style.width = `${Math.min(progress, 100)}%`;
    }
  }

  updateParallaxBackground() {
    const parallaxBg = document.getElementById('parallaxBg');
    if (parallaxBg) {
      const speed = this.scrollY * 0.5;
      parallaxBg.style.transform = `translateY(${speed}px)`;
    }
  }

  updateVelocityEffects() {
    const velocityElements = document.querySelectorAll('.velocity-blur');
    const isFastScroll = this.scrollVelocity > 10;
    
    velocityElements.forEach(el => {
      if (isFastScroll) {
        el.classList.add('fast-scroll');
      } else {
        el.classList.remove('fast-scroll');
      }
    });
  }

  updateTiltEffects() {
    const tiltElements = document.querySelectorAll('.tilt-on-scroll');
    const tiltAmount = Math.min(this.scrollVelocity * 0.1, 5);
    
    tiltElements.forEach(el => {
      if (this.isElementInViewport(el)) {
        el.style.transform = `perspective(1000px) rotateX(${tiltAmount}deg)`;
        el.classList.add('tilted');
      } else {
        el.classList.remove('tilted');
      }
    });
  }

  updateGlowEffects() {
    const glowElements = document.querySelectorAll('.glow-on-scroll');
    
    glowElements.forEach(el => {
      if (this.isElementInViewport(el, 0.3)) {
        el.classList.add('glowing');
      } else {
        el.classList.remove('glowing');
      }
    });
  }

  createParticleSystem() {
    const container = document.getElementById('scrollParticles');
    if (!container) return;

    // Create initial particles
    for (let i = 0; i < 20; i++) {
      this.createParticle();
    }
  }

  createParticle() {
    const container = document.getElementById('scrollParticles');
    if (!container) return;

    const particle = document.createElement('div');
    particle.className = 'scroll-particle';
    
    // Random position and properties
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 3 + 's';
    particle.style.animationDuration = (2 + Math.random() * 2) + 's';
    
    // Random size variation
    const size = 2 + Math.random() * 4;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    container.appendChild(particle);
    
    // Remove particle after animation
    setTimeout(() => {
      if (particle.parentNode) {
        particle.parentNode.removeChild(particle);
      }
    }, 3000);
  }

  spawnScrollParticles() {
    if (this.scrollVelocity > 5 && Math.random() < 0.3) {
      this.createParticle();
    }
  }

  createMorphingShapes() {
    const shapes = ['circle', 'square', 'triangle'];
    
    for (let i = 0; i < 3; i++) {
      const shape = document.createElement('div');
      shape.className = 'morph-shape';
      shape.style.top = Math.random() * 100 + '%';
      shape.style.left = Math.random() * 100 + '%';
      shape.style.animationDelay = i * 0.5 + 's';
      
      document.body.appendChild(shape);
      this.morphShapes.push(shape);
    }
  }

  updateMorphingShapes() {
    this.morphShapes.forEach((shape, index) => {
      const shouldMorph = this.scrollY > (index + 1) * 200;
      if (shouldMorph) {
        shape.classList.add('morphed');
      } else {
        shape.classList.remove('morphed');
      }
    });
  }

  animateElement(element) {
    // Add reveal class
    element.classList.add('revealed', 'in-view');
    
    // Add floating animation
    if (element.classList.contains('float-on-scroll')) {
      element.classList.add('floating');
    }
    
    // Add color shift
    if (element.classList.contains('color-shift')) {
      setTimeout(() => {
        element.classList.add('shifted');
      }, 300);
    }
    
    // Create ripple effect
    this.createRippleEffect(element);
    
    // Animate counters
    this.animateCounters(element);
  }

  createRippleEffect(element) {
    if (!element.classList.contains('ripple-container')) return;
    
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (rect.width / 2 - size / 2) + 'px';
    ripple.style.top = (rect.height / 2 - size / 2) + 'px';
    
    element.appendChild(ripple);
    
    setTimeout(() => {
      if (ripple.parentNode) {
        ripple.parentNode.removeChild(ripple);
      }
    }, 800);
  }

  startTypewriterEffect(element) {
    if (element.classList.contains('typewriter')) {
      element.classList.add('typing');
    }
  }

  initializeCounters() {
    document.querySelectorAll('.counter').forEach(counter => {
      const target = parseInt(counter.dataset.target) || 100;
      counter.dataset.target = target;
    });
  }

  animateCounters(element) {
    const counters = element.querySelectorAll('.counter');
    
    counters.forEach(counter => {
      if (counter.classList.contains('counting')) return;
      
      counter.classList.add('counting');
      const target = parseInt(counter.dataset.target) || 100;
      const duration = 2000;
      const start = performance.now();
      
      const updateCounter = (currentTime) => {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(progress * target);
        
        counter.textContent = current;
        
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };
      
      requestAnimationFrame(updateCounter);
    });
  }

  setupMagneticElements() {
    document.querySelectorAll('.magnetic-element').forEach(element => {
      element.addEventListener('mouseenter', () => {
        element.style.transition = 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      });
      
      element.addEventListener('mouseleave', () => {
        element.style.transform = '';
      });
    });
  }

  updateMagneticElements(e) {
    document.querySelectorAll('.magnetic-element').forEach(element => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      
      if (distance < 100) {
        const strength = (100 - distance) / 100;
        const moveX = deltaX * strength * 0.3;
        const moveY = deltaY * strength * 0.3;
        
        element.style.transform = `translate(${moveX}px, ${moveY}px) scale(${1 + strength * 0.1})`;
      }
    });
  }

  onScrollEnd() {
    // Reset velocity effects
    document.querySelectorAll('.velocity-blur').forEach(el => {
      el.classList.remove('fast-scroll');
    });
    
    // Reset tilt effects
    document.querySelectorAll('.tilt-on-scroll').forEach(el => {
      el.style.transform = '';
    });
  }

  isElementInViewport(element, threshold = 0.1) {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    return (
      rect.top < windowHeight * (1 - threshold) &&
      rect.bottom > windowHeight * threshold
    );
  }

  // Public methods for dynamic content
  addScrollRevealElement(element) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateElement(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    observer.observe(element);
    this.observers.push(observer);
  }

  destroy() {
    // Clean up observers
    this.observers.forEach(observer => observer.disconnect());
    
    // Remove created elements
    const elementsToRemove = [
      'scrollProgress',
      'scrollParticles',
      'parallaxBg'
    ];
    
    elementsToRemove.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        element.remove();
      }
    });
    
    // Remove morph shapes
    this.morphShapes.forEach(shape => {
      if (shape.parentNode) {
        shape.parentNode.removeChild(shape);
      }
    });
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (!prefersReducedMotion) {
    window.superScrollAnimations = new SuperScrollAnimations();
  }
});

// Handle visibility changes for performance
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause animations when page is not visible
    if (window.superScrollAnimations) {
      window.superScrollAnimations.destroy();
    }
  } else {
    // Resume animations when page becomes visible
    if (!window.superScrollAnimations) {
      window.superScrollAnimations = new SuperScrollAnimations();
    }
  }
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SuperScrollAnimations;
}