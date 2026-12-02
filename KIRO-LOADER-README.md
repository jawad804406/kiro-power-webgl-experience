# KIRO POWER Cinematic Loader

Ultra-premium, award-winning loading experience for KIROWEEN 2026.

## Features

✨ **Cinematic Design**
- Large-scale KIRO POWER typography with animated reveal
- KIROWEEN 2026 background text sweeping across viewport
- Technical line system with scanning effects
- Corner bracket UI elements
- Grain/noise texture overlay
- Sophisticated vignette and depth layers

🎬 **Premium Animations**
- GSAP-powered choreographed timeline
- Smooth counter animation (00-100)
- Multi-layer parallax effects
- Cinematic exit transition
- Hardware-accelerated transforms

⚡ **Performance**
- Application loads in background immediately
- Loader is visual layer only
- No blocking of app initialization
- Failsafe maximum duration (8s)
- Minimum visual polish duration (2.5s)

📱 **Responsive**
- Desktop-optimized large typography
- Tablet scaling
- Mobile-friendly layout
- Preserves visual identity across all sizes

♿ **Accessible**
- Respects prefers-reduced-motion
- Semantic HTML structure
- No keyboard trap
- Graceful fallbacks

## Files

```
assets/
  css/
    kiro-loader.css          # All loader styles
  js/
    kiro-loader.js           # Loader logic and animations
home.html                     # Updated with loader integration
```

## Integration

The loader is automatically initialized on page load:

```javascript
// Auto-starts when DOM ready
// Application loads in parallel

// Optional: Signal app ready
window.dispatchEvent(new Event('KiroAppReady'));

// Optional: Force complete
window.KiroLoader.complete();
```

## Customization

### Timing (kiro-loader.js)

```javascript
const CONFIG = {
  minDuration: 2500,    // Minimum visual time
  maxDuration: 8000,    // Maximum wait time
  counterSpeed: 60,     // Counter speed
  exitDuration: 1200,   // Exit animation
};
```

### Colors (kiro-loader.css)

```css
:root {
  --kiro-orange: #FF791B;
  --kiro-dark: #0a0b0d;
  --kiro-charcoal: #1B1D1F;
  --kiro-gray: #25272B;
}
```

### Typography

Adjust font sizes using CSS clamp():
```css
.kiro-loader__title {
  font-size: clamp(3rem, 12vw, 10rem);
}
```

## Technical Details

### Architecture

```
Page Load
    ↓
GSAP Loads → Loader Initializes
    ↓                ↓
App JS Loads    Loader Animates
    ↓                ↓
App Renders     Counter Updates
(behind loader)      ↓
    ↓           Min Duration Reached
    ↓                ↓
    └─────→ Exit Animation
              ↓
         Reveal App
              ↓
         Remove Loader
```

### Animation Timeline

```
0.0s   Corner brackets appear
0.2s   Horizontal line expands
0.4s   Accent line fades in
0.5s   KIRO POWER revealed
0.8s   Vertical line expands
1.0s   Subtitle appears
1.2s   Info labels fade in
1.4s   Counter starts
1.5s   Background text sweeps
2.0s   Scan line begins loop
2.5s   Ready to exit (if app ready)
```

### Exit Sequence

```
0.0s   Corner brackets fade
0.1s   Title compress + fade
0.15s  Subtitle fade
0.2s   Accent line collapse
0.25s  Counter fade
0.3s   Lines expand + fade
0.4s   Background text accelerate out
0.8s   Full fade to black
1.2s   Remove from DOM + restore scroll
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- iOS Safari 14+
- Chrome Android 90+

## Performance Targets

- 60fps animations
- <100ms first paint
- <50KB total loader size
- No layout thrashing
- GPU-accelerated transforms

## Inspiration

Design inspired by:
- Active Theory (activetheory.net)
- Kommodo.ai premium loaders
- Award-winning creative technology websites
- High-end hackathon presentations

## Credits

Created for KIROWEEN 2026
Powered by KIRO POWER AI Development System

---

**Note:** This loader enhances the user experience without blocking application functionality. If the loader fails to load or animate, the application will still function normally.
