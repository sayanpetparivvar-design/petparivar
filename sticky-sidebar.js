/**
 * Sticky Animated Sidebar Component
 * 60fps smooth animations with performance optimizations
 */

class StickyAnimatedSidebar {
  constructor(options = {}) {
    this.options = {
      sidebarSelector: '.animated-sidebar',
      blockSelector: '.sidebar-block',
      animationDelay: 100,
      animationDuration: 800,
      enableIntersectionObserver: true,
      enablePerformanceOptimizations: true,
      ...options
    };

    this.sidebar = document.querySelector(this.options.sidebarSelector);
    this.blocks = document.querySelectorAll(this.options.blockSelector);
    this.isAnimated = false;
    this.rafId = null;
    this.resizeObserver = null;
    this.intersectionObserver = null;
    
    if (this.sidebar && this.blocks.length > 0) {
      this.init();
    }
  }

  init() {
    this.setupIntersectionObserver();
    this.setupResizeObserver();
    this.optimizeScrollPerformance();
    this.setupAccessibility();
    this.bindEvents();
    
    // Auto-animate if sidebar is visible
    if (this.isElementVisible(this.sidebar)) {
      this.animateBlocks();
    }
  }

  setupIntersectionObserver() {
    if (!this.options.enableIntersectionObserver || !window.IntersectionObserver) {
      this.animateBlocks();
      return;
    }

    const options = {
      root: null,
      rootMargin: '50px',
      threshold: 0.1
    };

    this.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.isAnimated) {
          this.animateBlocks();
        }
      });
    }, options);

    this.intersectionObserver.observe(this.sidebar);
  }

  setupResizeObserver() {
    if (!window.ResizeObserver) return;

    this.resizeObserver = new ResizeObserver((entries) => {
      this.handleResize();
    });

    this.resizeObserver.observe(this.sidebar);
  }

  animateBlocks() {
    if (this.isAnimated) return;
    
    this.blocks.forEach((block, index) => {
      const delay = parseInt(block.dataset.delay) || (index * this.options.animationDelay);
      
      setTimeout(() => {
        this.rafId = requestAnimationFrame(() => {
          block.classList.add('animate-in');
          this.triggerCustomEvent('blockAnimated', { block, index });
        });
      }, delay);
    });

    this.isAnimated = true;
    this.triggerCustomEvent('sidebarAnimated', { sidebar: this.sidebar });
  }

  optimizeScrollPerformance() {
    if (!this.options.enablePerformanceOptimizations) return;

    let ticking = false;
    let lastScrollY = window.pageYOffset;

    const updateBlocks = () => {
      const currentScrollY = window.pageYOffset;
      const scrollDirection = currentScrollY > lastScrollY ? 'down' : 'up';
      
      // Optimize hover effects during scroll
      this.blocks.forEach(block => {
        if (block.matches(':hover')) {
          block.style.willChange = 'transform, box-shadow';
        } else {
          block.style.willChange = 'auto';
        }
      });

      lastScrollY = currentScrollY;
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateBlocks);
        ticking = true;
      }
    }, { passive: true });

    // Optimize hover performance
    this.blocks.forEach(block => {
      block.addEventListener('mouseenter', () => {
        block.style.willChange = 'transform, box-shadow';
      }, { passive: true });

      block.addEventListener('mouseleave', () => {
        block.style.willChange = 'auto';
      }, { passive: true });

      // Touch device optimizations
      block.addEventListener('touchstart', () => {
        block.style.willChange = 'transform, box-shadow';
      }, { passive: true });

      block.addEventListener('touchend', () => {
        block.style.willChange = 'auto';
      }, { passive: true });
    });
  }

  setupAccessibility() {
    // Add ARIA labels and roles
    this.sidebar.setAttribute('role', 'navigation');
    this.sidebar.setAttribute('aria-label', 'Pet care navigation sidebar');

    this.blocks.forEach((block, index) => {
      block.setAttribute('tabindex', '0');
      block.setAttribute('role', 'button');
      block.setAttribute('aria-label', `Navigate to ${block.querySelector('.block-title')?.textContent || `section ${index + 1}`}`);
      
      // Keyboard navigation
      block.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const link = block.querySelector('.block-action');
          if (link) {
            link.click();
          }
        }
      });
    });
  }

  bindEvents() {
    // Handle visibility change
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.pauseAnimations();
      } else {
        this.resumeAnimations();
      }
    });

    // Handle reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    mediaQuery.addListener(this.handleReducedMotion.bind(this));
    this.handleReducedMotion(mediaQuery);
  }

  handleReducedMotion(mediaQuery) {
    if (mediaQuery.matches) {
      this.blocks.forEach(block => {
        block.style.transition = 'none';
        block.style.animation = 'none';
        if (!block.classList.contains('animate-in')) {
          block.classList.add('animate-in');
        }
      });
    }
  }

  handleResize() {
    // Debounce resize handling
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      this.updateLayout();
    }, 150);
  }

  updateLayout() {
    // Recalculate positions if needed
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
      this.sidebar.style.position = 'relative';
      this.sidebar.style.width = '100%';
    } else {
      this.sidebar.style.position = 'fixed';
      this.sidebar.style.width = 'var(--sidebar-width)';
    }

    this.triggerCustomEvent('layoutUpdated', { isMobile });
  }

  pauseAnimations() {
    this.blocks.forEach(block => {
      block.style.animationPlayState = 'paused';
    });
  }

  resumeAnimations() {
    this.blocks.forEach(block => {
      block.style.animationPlayState = 'running';
    });
  }

  // Public API methods
  addBlock(blockData) {
    const block = document.createElement('div');
    block.className = 'sidebar-block';
    block.dataset.delay = blockData.delay || (this.blocks.length * this.options.animationDelay);
    
    block.innerHTML = `
      <div class="block-icon">${blockData.icon}</div>
      <h3 class="block-title">${blockData.title}</h3>
      <p class="block-description">${blockData.description}</p>
      <a href="${blockData.link}" class="block-action">${blockData.actionText}</a>
    `;
    
    this.sidebar.appendChild(block);
    this.blocks = document.querySelectorAll(this.options.blockSelector);
    
    // Setup accessibility for new block
    block.setAttribute('tabindex', '0');
    block.setAttribute('role', 'button');
    block.setAttribute('aria-label', `Navigate to ${blockData.title}`);
    
    // Animate the new block
    requestAnimationFrame(() => {
      block.classList.add('animate-in');
    });

    this.triggerCustomEvent('blockAdded', { block, blockData });
    return block;
  }

  removeBlock(index) {
    const block = this.blocks[index];
    if (!block) return;

    block.style.animation = 'slideInFromLeft 0.3s reverse';
    
    setTimeout(() => {
      block.remove();
      this.blocks = document.querySelectorAll(this.options.blockSelector);
      this.triggerCustomEvent('blockRemoved', { index });
    }, 300);
  }

  resetAnimation() {
    this.isAnimated = false;
    this.blocks.forEach(block => {
      block.classList.remove('animate-in');
      block.style.transform = 'translateX(-100%)';
      block.style.opacity = '0';
    });
  }

  replayAnimation() {
    this.resetAnimation();
    setTimeout(() => {
      this.animateBlocks();
    }, 100);
  }

  // Utility methods
  isElementVisible(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  triggerCustomEvent(eventName, detail) {
    const event = new CustomEvent(`sidebar:${eventName}`, {
      detail,
      bubbles: true,
      cancelable: true
    });
    this.sidebar.dispatchEvent(event);
  }

  // Performance monitoring
  getPerformanceMetrics() {
    if (!window.performance) return null;

    return {
      memory: window.performance.memory ? {
        usedJSHeapSize: window.performance.memory.usedJSHeapSize,
        totalJSHeapSize: window.performance.memory.totalJSHeapSize,
        jsHeapSizeLimit: window.performance.memory.jsHeapSizeLimit
      } : null,
      timing: window.performance.timing,
      navigation: window.performance.navigation
    };
  }

  // Cleanup method
  destroy() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
    
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
    
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
    
    clearTimeout(this.resizeTimeout);
    
    // Remove event listeners
    this.blocks.forEach(block => {
      block.removeAttribute('tabindex');
      block.removeAttribute('role');
      block.removeAttribute('aria-label');
    });

    this.triggerCustomEvent('destroyed', { sidebar: this.sidebar });
  }
}

// Auto-initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Check if sidebar exists before initializing
  if (document.querySelector('.animated-sidebar')) {
    window.stickyAnimatedSidebar = new StickyAnimatedSidebar();
  }
});

// Smooth scroll utility for anchor links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Initialize smooth scroll
document.addEventListener('DOMContentLoaded', initSmoothScroll);

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = StickyAnimatedSidebar;
}

// Performance monitoring (development only)
if (process?.env?.NODE_ENV === 'development') {
  window.addEventListener('load', () => {
    if (window.performance && window.performance.mark) {
      window.performance.mark('sidebar-init-end');
      window.performance.measure('sidebar-init', 'sidebar-init-start', 'sidebar-init-end');
      
      const measures = window.performance.getEntriesByType('measure');
      console.log('Sidebar Performance:', measures);
    }
  });
}