/**
 * Scroll-Reveal Animation System
 * Uses IntersectionObserver for 60fps performance
 */

class ScrollRevealAnimator {
  constructor(options = {}) {
    this.options = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
      ...options
    };
    
    this.observer = null;
    this.elements = [];
    this.init();
  }

  init() {
    this.elements = document.querySelectorAll('.option');
    
    if (this.elements.length === 0) {
      return;
    }

    this.setupIntersectionObserver();
    this.observeElements();
  }

  setupIntersectionObserver() {
    const options = {
      root: null,
      rootMargin: this.options.rootMargin,
      threshold: this.options.threshold
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateElement(entry.target);
        }
      });
    }, options);
  }

  observeElements() {
    this.elements.forEach(element => {
      this.observer.observe(element);
    });
  }

  animateElement(element) {
    // Use requestAnimationFrame for smooth 60fps animation
    requestAnimationFrame(() => {
      element.classList.add('in-view');
    });

    // Stop observing this element once it's animated
    this.observer.unobserve(element);
  }

  // Method to add new elements dynamically
  addElement(element) {
    if (element && element.classList.contains('option')) {
      this.observer.observe(element);
    }
  }

  // Method to reset animations (useful for testing)
  resetAnimations() {
    this.elements.forEach(element => {
      element.classList.remove('in-view');
      this.observer.observe(element);
    });
  }

  // Cleanup method
  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.scrollRevealAnimator = new ScrollRevealAnimator();
});

// Handle page visibility changes for performance
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause animations when page is not visible
    if (window.scrollRevealAnimator) {
      window.scrollRevealAnimator.destroy();
    }
  } else {
    // Resume animations when page becomes visible
    if (window.scrollRevealAnimator) {
      window.scrollRevealAnimator = new ScrollRevealAnimator();
    }
  }
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ScrollRevealAnimator;
}