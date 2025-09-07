/**
 * INSANE SUPER ANIMATIONS SYSTEM
 * Next-level visual effects and interactions
 */

class InsaneAnimations {
  constructor() {
    this.particles = [];
    this.matrixColumns = [];
    this.energyOrbs = [];
    this.isInitialized = false;
    this.animationFrameId = null;
    
    this.init();
  }

  init() {
    if (this.isInitialized) return;
    
    this.createMatrixRain();
    this.createCyberGrid();
    this.createLiquidBlobs();
    this.createFloatingIslands();
    this.createPlasmaEffects();
    this.createFractalSpirals();
    this.createEnergyOrbs();
    this.setupHolographicCards();
    this.setupParticleExplosions();
    this.setupQuantumTunnels();
    this.setupWormholeEffects();
    this.setupGlitchText();
    this.setupHologramScans();
    this.startAnimationLoop();
    
    this.isInitialized = true;
  }

  createMatrixRain() {
    const matrixContainer = document.createElement('div');
    matrixContainer.className = 'matrix-rain';
    document.body.appendChild(matrixContainer);

    const characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const columns = Math.floor(window.innerWidth / 20);

    for (let i = 0; i < columns; i++) {
      const column = document.createElement('div');
      column.className = 'matrix-column';
      column.style.left = i * 20 + 'px';
      column.style.animationDuration = (Math.random() * 3 + 2) + 's';
      column.style.animationDelay = Math.random() * 2 + 's';
      
      let text = '';
      for (let j = 0; j < 20; j++) {
        text += characters[Math.floor(Math.random() * characters.length)];
      }
      column.textContent = text;
      
      matrixContainer.appendChild(column);
      this.matrixColumns.push(column);
    }
  }

  createCyberGrid() {
    const grid = document.createElement('div');
    grid.className = 'cyber-grid';
    document.body.appendChild(grid);
  }

  createLiquidBlobs() {
    const container = document.querySelector('main') || document.body;
    
    for (let i = 0; i < 3; i++) {
      const blob = document.createElement('div');
      blob.className = 'liquid-blob';
      container.appendChild(blob);
    }
  }

  createFloatingIslands() {
    const container = document.querySelector('main') || document.body;
    
    for (let i = 0; i < 3; i++) {
      const island = document.createElement('div');
      island.className = 'floating-island';
      container.appendChild(island);
    }
  }

  createPlasmaEffects() {
    const positions = [
      { top: '10%', left: '80%' },
      { bottom: '20%', right: '10%' },
      { top: '60%', left: '5%' }
    ];

    positions.forEach((pos, index) => {
      const plasma = document.createElement('div');
      plasma.className = 'plasma-ball';
      Object.assign(plasma.style, pos);
      plasma.style.animationDelay = index * 1.5 + 's';
      document.body.appendChild(plasma);
    });
  }

  createFractalSpirals() {
    const positions = [
      { top: '20%', right: '20%' },
      { bottom: '30%', left: '10%' }
    ];

    positions.forEach((pos, index) => {
      const spiral = document.createElement('div');
      spiral.className = 'fractal-spiral';
      Object.assign(spiral.style, pos);
      
      for (let i = 0; i < 8; i++) {
        const arm = document.createElement('div');
        arm.className = 'spiral-arm';
        spiral.appendChild(arm);
      }
      
      document.body.appendChild(spiral);
    });
  }

  createEnergyOrbs() {
    for (let i = 0; i < 5; i++) {
      const orb = document.createElement('div');
      orb.className = 'energy-orb';
      orb.style.top = Math.random() * 100 + '%';
      orb.style.left = Math.random() * 100 + '%';
      orb.style.animationDelay = Math.random() * 4 + 's';
      document.body.appendChild(orb);
      this.energyOrbs.push(orb);
    }
  }

  setupHolographicCards() {
    const cards = document.querySelectorAll('.card, .service-card, .emergency-card, .community-card');
    
    cards.forEach(card => {
      card.classList.add('holographic-card');
      
      // Add holographic shimmer effect
      card.addEventListener('mouseenter', () => {
        this.createHolographicShimmer(card);
      });
      
      // Add 3D tilt effect
      card.addEventListener('mousemove', (e) => {
        this.updateCardTilt(card, e);
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  createHolographicShimmer(element) {
    const shimmer = document.createElement('div');
    shimmer.style.cssText = `
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
      animation: shimmer 0.6s ease-out;
      pointer-events: none;
      z-index: 1;
    `;
    
    element.style.position = 'relative';
    element.appendChild(shimmer);
    
    setTimeout(() => shimmer.remove(), 600);
  }

  updateCardTilt(card, event) {
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = (event.clientX - centerX) / (rect.width / 2);
    const deltaY = (event.clientY - centerY) / (rect.height / 2);
    
    const rotateX = deltaY * -10;
    const rotateY = deltaX * 10;
    
    card.style.transform = `
      perspective(1000px) 
      rotateX(${rotateX}deg) 
      rotateY(${rotateY}deg) 
      translateZ(20px)
    `;
  }

  setupParticleExplosions() {
    const interactiveElements = document.querySelectorAll('button, .btn, .card');
    
    interactiveElements.forEach(element => {
      element.classList.add('particle-explosion');
      
      element.addEventListener('click', (e) => {
        this.createParticleExplosion(e.target, e.clientX, e.clientY);
      });
    });
  }

  createParticleExplosion(element, x, y) {
    const rect = element.getBoundingClientRect();
    const centerX = x - rect.left;
    const centerY = y - rect.top;
    
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      const angle = (Math.PI * 2 * i) / 20;
      const velocity = 50 + Math.random() * 50;
      const dx = Math.cos(angle) * velocity;
      const dy = Math.sin(angle) * velocity;
      
      particle.style.cssText = `
        left: ${centerX}px;
        top: ${centerY}px;
        --dx: ${dx}px;
        --dy: ${dy}px;
      `;
      
      element.appendChild(particle);
      
      setTimeout(() => particle.remove(), 2000);
    }
  }

  setupQuantumTunnels() {
    const tunnelTriggers = document.querySelectorAll('.btn, .card');
    
    tunnelTriggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        this.createQuantumTunnel();
      });
    });
  }

  createQuantumTunnel() {
    const tunnel = document.createElement('div');
    tunnel.className = 'quantum-tunnel active';
    document.body.appendChild(tunnel);
    
    for (let i = 0; i < 5; i++) {
      const ring = document.createElement('div');
      ring.className = 'tunnel-ring';
      ring.style.animationDelay = i * 0.1 + 's';
      tunnel.appendChild(ring);
    }
    
    setTimeout(() => tunnel.remove(), 1000);
  }

  setupWormholeEffects() {
    const wormholeTriggers = document.querySelectorAll('.hero .btn');
    
    wormholeTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        this.createWormhole();
        
        setTimeout(() => {
          window.location.href = trigger.href;
        }, 2000);
      });
    });
  }

  createWormhole() {
    const wormhole = document.createElement('div');
    wormhole.className = 'wormhole active';
    document.body.appendChild(wormhole);
    
    setTimeout(() => wormhole.remove(), 2000);
  }

  setupGlitchText() {
    const headings = document.querySelectorAll('h1, h2, h3');
    
    headings.forEach(heading => {
      if (Math.random() < 0.3) { // 30% chance for glitch effect
        heading.classList.add('glitch-text');
        heading.setAttribute('data-text', heading.textContent);
      }
    });
  }

  setupHologramScans() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach((section, index) => {
      if (index % 3 === 0) { // Every 3rd section
        section.classList.add('hologram-scan');
      }
    });
  }

  startAnimationLoop() {
    const animate = () => {
      this.updateMatrixRain();
      this.updateEnergyOrbs();
      this.animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();
  }

  updateMatrixRain() {
    this.matrixColumns.forEach(column => {
      if (Math.random() < 0.01) { // 1% chance to change characters
        const characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        let newText = '';
        for (let i = 0; i < 20; i++) {
          newText += characters[Math.floor(Math.random() * characters.length)];
        }
        column.textContent = newText;
      }
    });
  }

  updateEnergyOrbs() {
    this.energyOrbs.forEach(orb => {
      if (Math.random() < 0.005) { // 0.5% chance to relocate
        orb.style.top = Math.random() * 100 + '%';
        orb.style.left = Math.random() * 100 + '%';
      }
    });
  }

  // DNA Helix Loader for loading states
  createDNALoader(container) {
    const dna = document.createElement('div');
    dna.className = 'dna-helix';
    
    // Create strands
    for (let i = 0; i < 2; i++) {
      const strand = document.createElement('div');
      strand.className = 'dna-strand';
      dna.appendChild(strand);
    }
    
    // Create bases
    for (let i = 0; i < 10; i++) {
      const base = document.createElement('div');
      base.className = 'dna-base';
      base.style.top = i * 20 + 'px';
      base.style.animationDelay = i * 0.2 + 's';
      dna.appendChild(base);
    }
    
    container.appendChild(dna);
    return dna;
  }

  // Neon pulse effect for important elements
  addNeonPulse(element) {
    element.classList.add('neon-pulse');
  }

  // Particle trail effect for mouse movement
  setupMouseTrail() {
    let mouseTrail = [];
    
    document.addEventListener('mousemove', (e) => {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        width: 4px;
        height: 4px;
        background: var(--accent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: fadeOut 1s ease-out forwards;
      `;
      
      document.body.appendChild(particle);
      mouseTrail.push(particle);
      
      if (mouseTrail.length > 10) {
        const oldParticle = mouseTrail.shift();
        if (oldParticle.parentNode) {
          oldParticle.parentNode.removeChild(oldParticle);
        }
      }
      
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 1000);
    });
  }

  // Screen shake effect
  screenShake(duration = 500, intensity = 5) {
    const originalTransform = document.body.style.transform;
    const startTime = Date.now();
    
    const shake = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;
      
      if (progress < 1) {
        const currentIntensity = intensity * (1 - progress);
        const x = (Math.random() - 0.5) * currentIntensity;
        const y = (Math.random() - 0.5) * currentIntensity;
        
        document.body.style.transform = `translate(${x}px, ${y}px)`;
        requestAnimationFrame(shake);
      } else {
        document.body.style.transform = originalTransform;
      }
    };
    
    shake();
  }

  // Cleanup method
  destroy() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
    
    // Remove created elements
    const elementsToRemove = [
      '.matrix-rain',
      '.cyber-grid',
      '.liquid-blob',
      '.floating-island',
      '.plasma-ball',
      '.fractal-spiral',
      '.energy-orb',
      '.quantum-tunnel',
      '.wormhole'
    ];
    
    elementsToRemove.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => el.remove());
    });
    
    this.isInitialized = false;
  }
}

// Advanced CSS injection for shimmer effect
const shimmerCSS = `
  @keyframes shimmer {
    0% { left: -100%; }
    100% { left: 100%; }
  }
  
  @keyframes fadeOut {
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0); }
  }
`;

const style = document.createElement('style');
style.textContent = shimmerCSS;
document.head.appendChild(style);

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  if (!prefersReducedMotion) {
    window.insaneAnimations = new InsaneAnimations();
    
    // Add mouse trail effect
    setTimeout(() => {
      window.insaneAnimations.setupMouseTrail();
    }, 1000);
    
    // Add screen shake on certain interactions
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('emergency-btn')) {
        window.insaneAnimations.screenShake(300, 3);
      }
    });
  }
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
  if (document.hidden && window.insaneAnimations) {
    window.insaneAnimations.destroy();
  } else if (!document.hidden && !window.insaneAnimations) {
    window.insaneAnimations = new InsaneAnimations();
  }
});

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = InsaneAnimations;
}