/**
 * KIRO POWER CINEMATIC LOADER
 * Ultra-premium loading experience with GSAP choreography
 * Application loads in background while loader animates
 */

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    minDuration: 2000,        // Minimum visual duration (fast loading)
    maxDuration: 6000,        // Maximum wait time
    counterSpeed: 80,         // Counter animation speed (faster)
    exitDuration: 800,        // Exit animation duration (faster)
  };

  // State
  let loaderElement = null;
  let isComplete = false;
  let appReady = false;
  let startTime = Date.now();
  let timeline = null;

  /**
   * Create loader HTML structure
   */
  function createLoader() {
    const html = `
      <div id="kiro-loader">
        <!-- Noise/Grain Layer -->
        
        <!-- Grid -->
        <div class="kiro-loader__grid"></div>
        
        <!-- Vignette -->
        <div class="kiro-loader__vignette"></div>
        
        <!-- Hexagon Decorations -->
        <div class="kiro-loader__hexagon kiro-loader__hexagon--1" data-hex="1">
          <svg viewBox="0 0 100 100">
            <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" stroke-dasharray="300" stroke-dashoffset="300"></polygon>
          </svg>
        </div>
        <div class="kiro-loader__hexagon kiro-loader__hexagon--2" data-hex="2">
          <svg viewBox="0 0 100 100">
            <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" stroke-dasharray="300" stroke-dashoffset="300"></polygon>
          </svg>
        </div>
        
        <!-- Technical Lines -->
        <div class="kiro-loader__lines">
          <div class="kiro-line kiro-line--horizontal" data-line="h1"></div>
          <div class="kiro-line kiro-line--horizontal" data-line="h2" style="top: 48%"></div>
          <div class="kiro-line kiro-line--horizontal" data-line="h3" style="top: 52%"></div>
          <div class="kiro-line kiro-line--vertical" data-line="v1"></div>
          <div class="kiro-line kiro-line--scan" data-line="scan"></div>
          <div class="kiro-loader__accent-line" data-accent-line></div>
        </div>
        
        <!-- Corner Brackets -->
        <div class="kiro-loader__corner kiro-loader__corner--tl" data-corner="tl"></div>
        <div class="kiro-loader__corner kiro-loader__corner--tr" data-corner="tr"></div>
        <div class="kiro-loader__corner kiro-loader__corner--bl" data-corner="bl"></div>
        <div class="kiro-loader__corner kiro-loader__corner--br" data-corner="br"></div>
        
        <!-- Scan Line -->
        <div class="kiro-loader__scanline" data-scanline></div>
        
        <!-- Background Large Typography -->
        <div class="kiro-loader__bg-text kiro-loader__bg-text--top" data-bgtext="top">KIROWEEN 2026</div>
        <div class="kiro-loader__bg-text kiro-loader__bg-text--bottom" data-bgtext="bottom">KIROWEEN 2026</div>
        
        <!-- Cyber Scan Effect -->
        <div class="kiro-loader__cyber-scan"></div>
        
        <!-- Main Content -->
        <div class="kiro-loader__content">
          <!-- Primary Heading -->
          <h1 class="kiro-loader__title" data-title>
            <span data-title-word>KIRO</span>
            <span data-title-word>POWER</span>
          </h1>
          
          <!-- Subtitle -->
          <div class="kiro-loader__subtitle" data-subtitle>KIROWEEN 2026</div>
        </div>
        
        <!-- Loading Counter -->
        <div class="kiro-loader__counter" data-counter>
          <div class="kiro-loader__counter-wrapper">
            <div class="kiro-loader__counter-value" data-counter-value>00</div>
          </div>
          <div class="kiro-loader__progress-bar">
            <div class="kiro-loader__progress-fill" data-progress-fill></div>
          </div>
          <div class="kiro-loader__counter-label">LOADING EXPERIENCE</div>
        </div>
        
        <!-- Info Labels -->
        <div class="kiro-loader__info kiro-loader__info--top-left" data-info="tl">
          <div class="kiro-loader__label kiro-loader__label--accent">KIRO POWER</div>
          <div class="kiro-loader__label">AI DEVELOPMENT SYSTEM</div>
          <div class="kiro-loader__label">CREATIVE TECHNOLOGY</div>
        </div>
        
        <div class="kiro-loader__info kiro-loader__info--top-right" data-info="tr">
          <div class="kiro-loader__label">SYSTEM INITIALIZATION</div>
          <div class="kiro-loader__label">EXPERIENCE LOADING</div>
          <div class="kiro-loader__label kiro-loader__label--accent">KIROWEEN 2026</div>
        </div>
        
        <div class="kiro-loader__info kiro-loader__info--bottom-right" data-info="br">
          <div class="kiro-loader__label">RENDERING ENGINE</div>
          <div class="kiro-loader__label kiro-loader__label--accent">WEBGL READY</div>
          <div class="kiro-loader__label">EXPERIENCE READY</div>
        </div>
        
        <!-- Status Indicator -->
        <div class="kiro-loader__status" data-status>
          <div class="kiro-loader__status-dot"></div>
          <div class="kiro-loader__status-text">SYSTEM ACTIVE</div>
        </div>
      </div>
    `;
    
    const container = document.createElement('div');
    container.innerHTML = html;
    loaderElement = container.firstElementChild;
    document.body.appendChild(loaderElement);
    
    // Prevent body scroll while loader is active
    document.body.style.overflow = 'hidden';
    
    // Create floating particles
    createParticles();
  }

  /**
   * Create floating particles
   */
  function createParticles() {
    if (!loaderElement) return;
    
    const count = 20;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'kiro-loader__particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      loaderElement.appendChild(particle);
      
      if (typeof gsap !== 'undefined') {
        gsap.to(particle, {
          y: -100 - Math.random() * 200,
          x: (Math.random() - 0.5) * 100,
          opacity: Math.random() * 0.5,
          duration: 3 + Math.random() * 4,
          delay: Math.random() * 2,
          repeat: -1,
          ease: 'none'
        });
      }
    }
  }

  /**
   * Animate counter from 0 to 100
   */
  function animateCounter(duration) {
    const counterValue = loaderElement.querySelector('[data-counter-value]');
    const progressFill = loaderElement.querySelector('[data-progress-fill]');
    if (!counterValue) return;
    
    let current = 0;
    const target = 100;
    const startTime = Date.now();
    
    function update() {
      if (isComplete) return;
      
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (ease-out-cubic)
      const eased = 1 - Math.pow(1 - progress, 3);
      current = Math.floor(eased * target);
      
      counterValue.textContent = String(current).padStart(2, '0');
      
      // Update progress bar
      if (progressFill) {
        progressFill.style.transform = `translateX(${-100 + (progress * 100)}%)`;
      }
      
      // Add pulse effect on multiples of 10
      if (current % 10 === 0 && current > 0) {
        counterValue.classList.add('pulse');
        setTimeout(() => counterValue.classList.remove('pulse'), 200);
      }
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counterValue.textContent = '100';
        if (progressFill) {
          progressFill.style.transform = 'translateX(0%)';
        }
        checkComplete();
      }
    }
    
    requestAnimationFrame(update);
  }

  /**
   * Create cinematic entrance animation
   */
  function createEntranceAnimation() {
    // Check if GSAP is available, otherwise use CSS transitions
    if (typeof gsap === 'undefined') {
      return createSimpleAnimation();
    }

    const tl = gsap.timeline({ 
      defaults: { ease: 'power2.out' }
    });

    // Initial state
    tl.set('[data-title]', { opacity: 0, scale: 0.95 });
    tl.set('[data-subtitle]', { opacity: 0, y: 20 });
    tl.set('[data-counter]', { opacity: 0, y: 20 });
    tl.set('[data-info]', { opacity: 0, x: -20 });
    tl.set('[data-bgtext]', { opacity: 0, x: -100 });
    tl.set('[data-scanline]', { opacity: 0, y: -100 });
    tl.set('[data-corner]', { opacity: 0, scale: 0.5 });
    tl.set('[data-accent-line]', { opacity: 0, scaleY: 0 });

    // Hexagons
    tl.to('[data-hex="1"] polygon', {
      strokeDashoffset: 0,
      opacity: 0.6,
      duration: 1.5,
      ease: 'power2.out'
    }, 0.3);

    tl.to('[data-hex="2"] polygon', {
      strokeDashoffset: 0,
      opacity: 0.6,
      duration: 1.5,
      ease: 'power2.out'
    }, 0.5);

    // Corner brackets appear
    tl.to('[data-corner="tl"]', { 
      opacity: 0.8, 
      scale: 1, 
      duration: 0.6,
      ease: 'back.out(1.7)'
    }, 0);

    tl.to('[data-corner="tr"]', { 
      opacity: 0.8, 
      scale: 1, 
      duration: 0.6,
      ease: 'back.out(1.7)'
    }, 0.1);

    // Entrance sequence
    tl.to('[data-line="h1"]', { 
      width: '100%', 
      opacity: 0.6, 
      duration: 1,
      ease: 'power2.inOut'
    }, 0.2);

    tl.to('[data-accent-line]', { 
      opacity: 0.8, 
      scaleY: 1, 
      duration: 0.8,
      ease: 'power2.out'
    }, 0.4);

    tl.to('[data-title]', { 
      opacity: 1, 
      scale: 1,
      duration: 1.2,
      ease: 'power3.out'
    }, 0.5);

    tl.to('[data-line="v1"]', { 
      height: '100%', 
      opacity: 0.4, 
      duration: 0.8 
    }, 0.8);

    tl.to('[data-subtitle]', { 
      opacity: 1, 
      y: 0, 
      duration: 0.8 
    }, 1);

    tl.to('[data-info="tl"]', { 
      opacity: 1, 
      x: 0, 
      duration: 0.6 
    }, 1.2);

    tl.to('[data-info="tr"]', { 
      opacity: 1, 
      x: 0, 
      duration: 0.6 
    }, 1.3);

    tl.to('[data-counter]', { 
      opacity: 1, 
      y: 0, 
      duration: 0.8 
    }, 1.4);

    // Background text sweep
    tl.to('[data-bgtext="top"]', { 
      opacity: 1, 
      x: '30vw', 
      duration: 2,
      ease: 'none'
    }, 1.5);

    tl.to('[data-bgtext="bottom"]', { 
      opacity: 1, 
      x: '-30vw', 
      duration: 2.5,
      ease: 'none'
    }, 1.8);

    // Scan line
    tl.to('[data-scanline]', { 
      opacity: 0.6, 
      y: '100vh', 
      duration: 2,
      ease: 'none',
      repeat: -1
    }, 2);

    tl.to('[data-info="br"]', { 
      opacity: 1, 
      x: 0, 
      duration: 0.6 
    }, 2);

    tl.to('[data-status]', { 
      opacity: 1, 
      x: 0, 
      duration: 0.5 
    }, 2.1);

    // Secondary lines
    tl.to('[data-line="h2"]', { 
      width: '60%', 
      opacity: 0.3, 
      duration: 0.8,
      ease: 'power1.out'
    }, 2.2);

    tl.to('[data-line="h3"]', { 
      width: '40%', 
      opacity: 0.2, 
      duration: 0.8,
      ease: 'power1.out'
    }, 2.4);

    // Bottom corners appear
    tl.to('[data-corner="bl"]', { 
      opacity: 0.8, 
      scale: 1, 
      duration: 0.5,
      ease: 'back.out(1.7)'
    }, 2.5);

    tl.to('[data-corner="br"]', { 
      opacity: 0.8, 
      scale: 1, 
      duration: 0.5,
      ease: 'back.out(1.7)'
    }, 2.6);

    // Hexagons rotate
    tl.to('[data-hex]', {
      rotation: 360,
      duration: 20,
      ease: 'none',
      repeat: -1
    }, 0);

    // Subtle title pulse
    tl.to('[data-title]', { 
      scale: 1.02, 
      duration: 1.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    }, 3);

    return tl;
  }

  /**
   * Fallback animation without GSAP
   */
  function createSimpleAnimation() {
    const title = loaderElement.querySelector('[data-title]');
    const subtitle = loaderElement.querySelector('[data-subtitle]');
    const counter = loaderElement.querySelector('[data-counter]');
    const info = loaderElement.querySelectorAll('[data-info]');
    
    setTimeout(() => { title.style.opacity = '1'; title.style.transform = 'scale(1)'; }, 500);
    setTimeout(() => { subtitle.style.opacity = '1'; subtitle.style.transform = 'translateY(0)'; }, 1000);
    setTimeout(() => { counter.style.opacity = '1'; counter.style.transform = 'translateY(0)'; }, 1400);
    info.forEach((el, i) => {
      setTimeout(() => { 
        el.style.opacity = '1'; 
        el.style.transform = 'translateX(0)'; 
      }, 1200 + i * 100);
    });
    
    return { kill: () => {} };
  }

  /**
   * Create exit animation
   */
  function createExitAnimation() {
    loaderElement.classList.add('exiting');

    if (typeof gsap === 'undefined') {
      return exitSimple();
    }

    const tl = gsap.timeline({ 
      defaults: { ease: 'power2.inOut' },
      onComplete: () => {
        removeLoader();
      }
    });

    // Corner brackets fade
    tl.to('[data-corner]', { 
      opacity: 0,
      scale: 0.8,
      duration: 0.4,
      stagger: 0.05
    }, 0);

    // Hexagons fade
    tl.to('[data-hex]', {
      opacity: 0,
      scale: 0.5,
      rotation: 180,
      duration: 0.6,
      stagger: 0.1
    }, 0);

    // Title compress and fade with glitch
    tl.to('[data-title]', { 
      scale: 0.85, 
      opacity: 0, 
      y: -80,
      rotationX: 15,
      duration: 0.7,
      ease: 'power3.in'
    }, 0.1);

    // Subtitle fade
    tl.to('[data-subtitle]', { 
      opacity: 0, 
      y: -40,
      duration: 0.5 
    }, 0.15);

    // Accent line collapse
    tl.to('[data-accent-line]', { 
      scaleY: 0, 
      opacity: 0,
      duration: 0.6 
    }, 0.2);

    // Counter dramatic exit
    tl.to('[data-counter]', { 
      opacity: 0,
      y: 80,
      scale: 0.8,
      duration: 0.6,
      ease: 'power3.in'
    }, 0.15);

    // Info labels fade
    tl.to('[data-info]', { 
      opacity: 0,
      x: -50,
      duration: 0.4,
      stagger: 0.05
    }, 0.2);

    // Lines expand dramatically
    tl.to('[data-line="h1"]', { 
      scaleX: 2, 
      opacity: 0, 
      duration: 0.8,
      ease: 'power3.in'
    }, 0.3);

    tl.to('[data-line="v1"]', { 
      scaleY: 2, 
      opacity: 0, 
      duration: 0.8,
      ease: 'power3.in'
    }, 0.35);

    // Background text accelerate out
    tl.to('[data-bgtext="top"]', { 
      x: '150vw', 
      opacity: 0, 
      duration: 0.8,
      ease: 'power3.in'
    }, 0.3);

    tl.to('[data-bgtext="bottom"]', { 
      x: '-150vw', 
      opacity: 0, 
      duration: 0.8,
      ease: 'power3.in'
    }, 0.35);

    // Particles explode out
    tl.to('.kiro-loader__particle', {
      y: -300,
      x: (i) => (Math.random() - 0.5) * 400,
      opacity: 0,
      duration: 0.8,
      stagger: 0.02
    }, 0.3);

    // Grid zoom
    tl.to('.kiro-loader__grid', {
      scale: 1.5,
      opacity: 0,
      duration: 0.8
    }, 0.4);

    // Final dramatic fade with scale
    tl.to('#kiro-loader', { 
      opacity: 0,
      scale: 1.1,
      duration: 0.5,
      ease: 'power3.in'
    }, 0.7);

    return tl;
  }

  /**
   * Simple exit without GSAP
   */
  function exitSimple() {
    loaderElement.style.transition = 'opacity 0.6s ease-out';
    loaderElement.style.opacity = '0';
    setTimeout(() => {
      removeLoader();
    }, 600);
  }

  /**
   * Remove loader from DOM
   */
  function removeLoader() {
    if (loaderElement && loaderElement.parentNode) {
      loaderElement.parentNode.removeChild(loaderElement);
    }
    
    // Restore body scroll
    document.body.style.overflow = '';
    
    // CRITICAL FIX: Ensure canvas is visible and rendering
    // Make canvas visible immediately (no setTimeout)
    const canvas = document.querySelector('canvas');
    if (canvas) {
      canvas.style.opacity = '1';
      canvas.style.visibility = 'visible';
    }
    
    // Ensure World.ELEMENT is visible
    if (typeof World !== 'undefined' && World.ELEMENT && World.ELEMENT.div) {
      World.ELEMENT.div.style.opacity = '1';
      World.ELEMENT.div.style.visibility = 'visible';
    }
    
    // CRITICAL: Unpause World.NUKE IMMEDIATELY - multiple attempts
    function forceUnpause() {
      if (typeof World !== 'undefined' && World.NUKE) {
        World.NUKE.paused = false;
        console.log('[KIRO LOADER] Unpaused World.NUKE (attempt)');
      }
      
      // Force a render frame
      if (typeof RenderManager !== 'undefined' && RenderManager.render) {
        RenderManager.render();
      }
      
      // CRITICAL FIX: Trigger focus event to unpause app
      // This fixes the "tab switch" bug
      if (typeof Events !== 'undefined' && Events.emitter) {
        try {
          Events.emitter._fireEvent(Events.VISIBILITY, { type: 'focus' });
          console.log('[KIRO LOADER] Fired focus event');
        } catch (e) {
          console.warn('[KIRO LOADER] Could not fire focus event:', e);
        }
      }
    }
    
    // Unpause immediately
    forceUnpause();
    
    // Unpause again after 50ms (failsafe)
    setTimeout(forceUnpause, 50);
    
    // Unpause again after 200ms (double failsafe)
    setTimeout(forceUnpause, 200);
    
    // Unpause again after 500ms (triple failsafe)
    setTimeout(forceUnpause, 500);
    
    // Unpause again after 1000ms (final failsafe)
    setTimeout(forceUnpause, 1000);
    
    // CRITICAL: Auto-trigger click to start app
    // The app requires user interaction, so simulate it after loader
    setTimeout(() => {
      // Try multiple methods to start the app
      
      // Method 1: Trigger click on body
      document.body.click();
      console.log('[KIRO LOADER] Triggered click on body');
      
      // Method 2: Dispatch custom event
      window.dispatchEvent(new Event('click', { bubbles: true }));
      
      // Method 3: If Main exists, try to start it
      if (typeof Main !== 'undefined' && Main.start) {
        try {
          Main.start();
          console.log('[KIRO LOADER] Called Main.start()');
        } catch (e) {
          console.warn('[KIRO LOADER] Could not call Main.start():', e);
        }
      }
      
      // Method 4: Trigger pointer event
      const pointerEvent = new PointerEvent('pointerdown', {
        bubbles: true,
        cancelable: true,
        view: window
      });
      document.body.dispatchEvent(pointerEvent);
      
    }, 100);
    
    // REMOVED: Visibility listener causes reverse animation bug
    // The app's own visibility handler is sufficient after initial unpause
    
    // Dispatch event to signal loader complete
    window.dispatchEvent(new CustomEvent('KiroLoaderComplete'));
    
    console.log('[KIRO LOADER] Complete - Canvas visible, rendering active');
    
    loaderElement = null;
    
    console.log('[KIRO LOADER] Removed from DOM');
  }

  /**
   * Check if ready to exit
   */
  function checkComplete() {
    const elapsed = Date.now() - startTime;
    const minTimePassed = elapsed >= CONFIG.minDuration;
    
    if (minTimePassed && !isComplete) {
      isComplete = true;
      
      console.log('[KIRO LOADER] Ready to exit - preparing scene');
      
      // CRITICAL: Unpause World.NUKE BEFORE exit animation - multiple times
      function unpauseNuke() {
        if (typeof World !== 'undefined' && World.NUKE) {
          World.NUKE.paused = false;
          console.log('[KIRO LOADER] Force unpaused World.NUKE');
        }
      }
      
      // Unpause immediately
      unpauseNuke();
      
      // Unpause again after 100ms
      setTimeout(unpauseNuke, 100);
      
      // Unpause again after 300ms
      setTimeout(unpauseNuke, 300);
      
      // REMOVED: Particles route navigation causes errors with complex dependencies
      // Keep on landing scene for showcase deployment
      // Set router state to particles
      // if (typeof AppState !== 'undefined') {
      //   try {
      //     AppState.set('Router/state', 'particles');
      //     console.log('[KIRO LOADER] Navigated to particles route');
      //   } catch (e) {
      //     console.warn('[KIRO LOADER] Could not set Router/state:', e);
      //   }
      // }
      
      // Small delay before exit for visual polish and scene activation
      setTimeout(() => {
        createExitAnimation();
      }, 300); // Quick exit for fast experience
    }
  }

  /**
   * Force exit after maximum duration
   */
  function setupFailsafe() {
    setTimeout(() => {
      if (!isComplete) {
        console.log('[KIRO LOADER] Failsafe triggered');
        isComplete = true;
        createExitAnimation();
      }
    }, CONFIG.maxDuration);
  }

  /**
   * Check for reduced motion preference
   */
  function shouldReduceMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /**
   * Initialize loader
   */
  function init() {
    console.log('[KIRO LOADER] Initializing...');
    
    // REMOVED: Continuous monitor was interfering with app's own pause/resume
    // The 5 unpause attempts + focus event trigger are sufficient
    
    // Create loader HTML
    createLoader();
    
    // Setup failsafe
    setupFailsafe();
    
    // Adjust duration for reduced motion
    const visualDuration = shouldReduceMotion() ? 1000 : CONFIG.minDuration;
    
    // Start entrance animation
    timeline = createEntranceAnimation();
    
    // Start counter animation
    animateCounter(visualDuration - 400);
    
    // Mark app as ready when it signals
    // The actual app will load in background regardless
    window.addEventListener('KiroAppReady', () => {
      appReady = true;
      checkComplete();
    });
  }

  /**
   * Public API
   */
  window.KiroLoader = {
    init: init,
    complete: function() {
      if (!isComplete) {
        checkComplete();
      }
    }
  };

  // Auto-initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
