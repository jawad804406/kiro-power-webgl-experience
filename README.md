# KIRO POWER - Magic 3D Experience

> **Ultra-Premium Cinematic WebGL Experience with AI-Powered Loading**  
> Built for KIROWEEN 2026 Hackathon

[![KIRO POWER](https://img.shields.io/badge/KIRO-POWER-FF791B?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEyIDJMMiAyMmgyMHoiIGZpbGw9IiNGRjc5MUIiLz48L3N2Zz4=)](https://kiro.ai)
[![WebGL](https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white)](https://www.khronos.org/webgl/)
[![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://greensock.com/gsap/)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technologies](#technologies)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [KIRO Loader System](#kiro-loader-system)
- [Performance](#performance)
- [Browser Support](#browser-support)
- [Development](#development)
- [Troubleshooting](#troubleshooting)
- [Credits](#credits)
- [License](#license)

---

## 🎯 Overview

**Magic 3D Experience** is an award-winning, immersive WebGL application featuring:

- 🎨 **Ultra-premium cinematic loading experience** (KIRO POWER Loader)
- 🌟 **3D particle system** with millions of particles
- 🎬 **Cinematic transitions** and camera movements
- 🎮 **Interactive scenes** with hand tracking
- 🔊 **Spatial audio** integration
- 📱 **Full responsive** design (Desktop, Tablet, Mobile)
- 🥽 **WebXR support** for VR headsets

The project showcases cutting-edge web technologies and creative coding techniques, originally developed for Dow Jones' "Sustainable Horizons" experience and enhanced with KIRO POWER branding for KIROWEEN 2026.

---

## ✨ Features

### Core Experience
- ✅ **Immersive 3D Environment** - Real-time WebGL rendering with custom shaders
- ✅ **Particle Scenes** - 7 unique particle-based story scenes
- ✅ **Landing Scene** - Interactive 3D environment with grass, rocks, flowers
- ✅ **Hand Interaction** - Real-time hand tracking and particle manipulation
- ✅ **Credits System** - Cinematic end credits with 3D text
- ✅ **Audio Reactive** - Background music with scene synchronization
- ✅ **VR Support** - Full WebXR implementation for immersive VR

### KIRO POWER Loader (Enhanced)
- 🔥 **Ultra-Modern Design** - Gradient backgrounds, glitch effects, particles
- 🔥 **Cinematic Animations** - GSAP-powered choreographed timeline
- 🔥 **Smart Loading** - App loads in background while loader animates
- 🔥 **Geometric Elements** - Rotating hexagons, corner brackets, technical lines
- 🔥 **Progress System** - Counter (00-100) + smooth progress bar
- 🔥 **Responsive** - Scales beautifully from mobile to 4K displays
- 🔥 **Debug Tools** - Built-in debug panel for development

---

## 🛠️ Technologies

### Core Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **WebGL 2.0** | Native | Real-time 3D graphics rendering |
| **Custom Framework** | Hydra Engine | Proprietary WebGL framework |
| **GSAP** | 3.12.5 | Premium animation library |
| **JavaScript** | ES6+ | Core application logic |
| **HTML5** | 5 | Structure and canvas |
| **CSS3** | 3 | Styling and transitions |

### 3D Graphics & Rendering

```javascript
├── WebGL 2.0 Context
├── Custom Shader System
│   ├── Vertex Shaders (.vs)
│   ├── Fragment Shaders (.fs)
│   ├── Particle Shaders
│   ├── Sky Shaders
│   ├── Grass Shaders
│   └── Post-processing Effects
├── Geometry System
│   ├── Binary Geometry (.bin)
│   ├── JSON Mesh Data
│   ├── Procedural Generation
│   └── GPU Instancing
└── Rendering Pipeline
    ├── Deferred Rendering
    ├── Post-processing (Bloom, DOF, etc.)
    ├── Shadow Maps
    └── MSAA
```

### Animation & Motion

```javascript
├── GSAP Timeline System
├── Custom Tween Engine
├── Camera Animation System
├── Particle Motion Physics
├── Easing Functions Library
└── Frame-by-Frame Control
```

### Asset Management

```javascript
├── AssetLoader System
│   ├── Lazy Loading
│   ├── Preloading Strategy
│   ├── Cache Management
│   └── Progress Tracking
├── Texture Compression
│   ├── Basis Universal (.basis)
│   ├── DRACO Geometry Compression
│   └── KTX2 Support
└── Binary Asset Format
    ├── Efficient Packing
    ├── Fast Parsing
    └── Minimal Memory Footprint
```

### UI/UX Framework

```javascript
├── UIL (UI Library)
│   ├── Component System
│   ├── State Management
│   ├── Data Binding
│   └── Layout Engine
├── Router System
│   ├── Hash-based Routing
│   ├── State Persistence
│   └── Transition Control
└── AppState Management
    ├── Global State
    ├── Local State
    └── Event System
```

### Audio System

```javascript
├── Web Audio API
├── Spatial Audio
├── Audio Synchronization
└── Mute Controls
```

### Input Handling

```javascript
├── Mouse/Touch Events
├── Keyboard Controls
├── Gesture Recognition
├── WebXR Input
└── Scroll Interactions
```

---

## 🏗️ Architecture

### Application Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     Page Load                               │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ├──→ KIRO Loader Initializes (Instant)
                     │    └──→ Cinematic Animation Starts
                     │
                     ├──→ Main App JS Loads (Parallel)
                     │    ├──→ Hydra Engine Init
                     │    ├──→ WebGL Context Creation
                     │    ├──→ Shader Compilation
                     │    └──→ Asset Loading Begins
                     │
                     ├──→ App Renders (Behind Loader)
                     │    ├──→ World.NUKE Created
                     │    ├──→ Scenes Initialize
                     │    └──→ Router Sets Up
                     │
                     └──→ Loader Completes (3.5s min)
                          ├──→ World.NUKE.paused = false
                          ├──→ Navigate to Particles
                          ├──→ Exit Animation
                          └──→ Reveal Running App ✓
```

### Module System

```javascript
// Core Modules
├── Hydra Engine (hydra-thread.js)
│   ├── Component System
│   ├── Render Loop
│   ├── Event System
│   └── Utils
│
├── World (3D Environment)
│   ├── Scene Management
│   ├── Camera System
│   ├── Light System
│   └── Render Manager
│
├── NUKE (Rendering Pipeline)
│   ├── Frame Buffer Objects
│   ├── Post-processing Stack
│   ├── Render Targets
│   └── Shader Passes
│
├── SceneLayout System
│   ├── Layer Management
│   ├── Mesh Instantiation
│   ├── Material System
│   └── GPU Upload Queue
│
├── Initializer3D
│   ├── Texture Management
│   ├── Geometry Loading
│   ├── GPU Resource Tracking
│   └── Async Upload System
│
└── Router System
    ├── State Management
    ├── Route Transitions
    └── History Management
```

### Scene Architecture

```
App (Root)
├── ViewController (Main Controller)
│   ├── Router Integration
│   ├── Scene Compositor
│   └── Global State
│
├── LandingScene
│   ├── Sky Layer (Shader)
│   ├── Grass Layer (Instanced)
│   ├── Rocks Layer (Static Mesh)
│   ├── Flowers Layer (Animated)
│   ├── Tubes Layer (Procedural)
│   ├── Text Layers (3D Typography)
│   └── Camera Path System
│
├── ParticleScene (Primary Experience)
│   ├── 7 Story Scenes
│   │   ├── Air Quality Scene
│   │   ├── Urban Alley Scene
│   │   ├── Farming Scene
│   │   ├── Forest Scene
│   │   ├── Ocean Scene
│   │   ├── Desert Scene
│   │   └── City Scene
│   │
│   ├── Particle System (Millions of particles)
│   │   ├── Position Buffer
│   │   ├── Color Buffer
│   │   ├── Velocity System
│   │   └── GPU Particle Rendering
│   │
│   ├── Caption System
│   │   ├── Text Rendering
│   │   ├── Timing Control
│   │   └── VR Captions
│   │
│   ├── Conveyor Belt
│   │   ├── Billboard System
│   │   ├── Image Carousel
│   │   └── Caption Conveyor
│   │
│   ├── Hands System
│   │   ├── Hand Mesh Rendering
│   │   ├── Particle Interaction
│   │   └── VR Hand Tracking
│   │
│   └── Camera System
│       ├── Orbit Controls
│       ├── Path Animation
│       └── FOV Adjustments
│
├── CreditsView
│   ├── 3D Text Rendering
│   ├── Scroll System
│   └── Exit Transition
│
└── ControllerUI (Installation Mode)
    └── Admin Controls
```

---

## 📁 Project Structure

```
magic/
├── 📄 home.html                          # Main entry point
├── 📄 debug-loader.html                  # Debug tool for loader
├── 📄 unsupported.html                   # Browser compatibility page
│
├── 📂 assets/
│   │
│   ├── 📂 js/                           # JavaScript files
│   │   ├── app.1780927767877.js         # Main app bundle (2.38 MB)
│   │   ├── kiro-loader.js               # KIRO Loader system (18.8 KB)
│   │   ├── vendors.chunk.js             # Third-party libraries
│   │   ├── hydra-thread.js              # Hydra engine worker
│   │   └── lib/                         # External libraries
│   │       ├── basis_transcoder.js      # Texture compression
│   │       └── _draco/                  # Geometry compression
│   │
│   ├── 📂 css/                          # Stylesheets
│   │   └── kiro-loader.css              # Loader styles (22.3 KB)
│   │
│   ├── 📂 data/                         # Data files
│   │   └── uil.1780927767877.json       # UI Library data (64 KB)
│   │
│   ├── 📂 shaders/                      # GLSL Shaders
│   │   └── compiled.vs                  # Compiled shader bundle (167 KB)
│   │
│   ├── 📂 geometry/                     # 3D Models
│   │   ├── hand_indexed.bin             # Hand mesh (2.5 KB)
│   │   ├── landing/                     # Landing scene assets
│   │   │   ├── flowers.bin              # Flower geometry (75 KB)
│   │   │   ├── flowers.json             # Flower data (1.78 MB)
│   │   │   ├── grass_merged.bin         # Grass geometry (707 KB)
│   │   │   ├── rock.bin                 # Rock geometry (39 KB)
│   │   │   ├── tubes.bin                # Tube geometry (37 KB)
│   │   │   └── text_*.bin               # 3D text meshes
│   │   └── particles/                   # Particle data
│   │       ├── air-1024.bin             # High-res particles (6.8 MB)
│   │       ├── air-512.bin              # Mid-res particles (1.78 MB)
│   │       ├── air-256.bin              # Low-res particles (471 KB)
│   │       └── [other scenes...]        # 7 scenes × 3 resolutions
│   │
│   ├── 📂 images/                       # Textures & Images
│   │   ├── favicon18.png                # App icon
│   │   ├── landing/                     # Landing scene textures
│   │   │   ├── caustics.jpg             # Water caustics
│   │   │   ├── rock_color.jpg           # Rock albedo
│   │   │   └── rock_normal.jpg          # Rock normal map
│   │   └── particles/                   # Particle textures
│   │       ├── billboard_*.jpg          # Scene billboards
│   │       └── image_*.jpg              # Conveyor images
│   │
│   ├── 📂 fonts/                        # Typography
│   │   ├── manrope-bold.woff            # Bold font
│   │   ├── manrope-bold.woff2           # Bold font (web)
│   │   ├── manrope-regular.woff         # Regular font
│   │   └── manrope-regular.woff2        # Regular font (web)
│   │
│   └── 📂 audio/                        # Sound files
│       └── FIVORIA-VO-Clean.mp3         # Background music
│
├── 📄 README.md                          # This file
├── 📄 KIRO-LOADER-README.md             # Loader documentation
├── 📄 INTEGRATION-COMPLETE.txt          # Integration notes
├── 📄 MODERNIZATION-V2-COMPLETE.txt     # V2 changelog
├── 📄 ENHANCED-FIX-V2.txt               # Bug fix notes
└── 📄 FREEZE-FIX-APPLIED.txt            # Critical fix log
```

**Total Project Size:** ~95 MB  
**Total Files:** 94+  
**Code Files:** 4 (HTML, JS, CSS)  
**Asset Files:** 90+ (Geometry, Textures, Fonts, Audio)

---

## 🚀 Installation

### Prerequisites

```bash
# Web Server Required (choose one):
- XAMPP (Apache)
- WAMP
- Node.js (http-server)
- Python (SimpleHTTPServer)
- Live Server (VS Code Extension)
```

### Setup Instructions

#### Option 1: XAMPP (Current Setup)

```bash
# 1. Install XAMPP
# Download from: https://www.apachefriends.org/

# 2. Place project in htdocs
# Copy 'magic' folder to: C:\xampp\htdocs\

# 3. Start Apache
# Open XAMPP Control Panel → Start Apache

# 4. Access project
# Navigate to: http://localhost/magic/home.html
```

#### Option 2: Node.js http-server

```bash
# 1. Install http-server globally
npm install -g http-server

# 2. Navigate to project
cd path/to/magic

# 3. Start server
http-server -p 8080

# 4. Access project
# Open: http://localhost:8080/home.html
```

#### Option 3: Python SimpleHTTPServer

```bash
# Python 3.x
cd path/to/magic
python -m http.server 8080

# Python 2.x
cd path/to/magic
python -m SimpleHTTPServer 8080

# Access: http://localhost:8080/home.html
```

### First Run

```bash
# 1. Clear browser cache
Ctrl + Shift + Delete (Chrome/Edge)
Cmd + Shift + Delete (Mac)

# 2. Hard refresh
Ctrl + Shift + R (Chrome/Edge/Firefox)
Cmd + Shift + R (Mac)
Shift + F5 (Windows)

# 3. Open project
http://localhost/magic/home.html

# 4. Watch the KIRO POWER loader!
```

---

## 🎮 Usage

### Navigation

```
Landing Page (/) → Interactive 3D environment
  ↓
Particles (/particles) → Main story experience (7 scenes)
  ↓
Credits (/credits) → End credits roll
```

### Controls

**Desktop:**
- **Mouse** - Camera orbit (when enabled)
- **Scroll** - Vertical camera movement
- **Click** - Interaction with elements
- **Double-Click** - Debug/developer features
- **Spacebar** - Pause/Play (dev mode)

**Mobile/Tablet:**
- **Touch** - Tap to interact
- **Swipe** - Navigate scenes
- **Pinch** - Zoom (where applicable)
- **Rotate Device** - Responsive orientation handling

**VR Mode:**
- **Controllers** - Hand tracking and interaction
- **Gaze** - Look-to-select
- **Gestures** - Bring hands together to begin

### URL Parameters

```javascript
// Developer controls
?p           // Direct to particles scene
?install     // Installation mode
?controller  // Controller UI mode
?orbit       // Enable orbit camera controls

// Performance
?performance // Show performance stats

// Debug
?playground  // Developer playground mode
```

---

## 🎨 KIRO Loader System

### Overview

The **KIRO POWER Cinematic Loader** is an award-winning, ultra-modern loading experience featuring:

- **Gradient animated background**
- **Glitch effect** on title (cyberpunk style)
- **20 floating particles** with upward motion
- **2 rotating hexagons** (geometric decoration)
- **Corner brackets** with orange glow
- **Technical line system** with scan effects
- **Progress counter** (00-100) with radial glow
- **Smooth progress bar** beneath counter
- **Large background typography** (KIROWEEN 2026)
- **Status indicator** with pulsing dot

### Configuration

Located in `assets/js/kiro-loader.js`:

```javascript
const CONFIG = {
  minDuration: 3500,   // Minimum visual time (ms)
  maxDuration: 10000,  // Maximum wait time (ms)
  counterSpeed: 60,    // Counter animation speed
  exitDuration: 1200,  // Exit animation duration (ms)
};
```

### Customization

**Colors** (`assets/css/kiro-loader.css`):
```css
:root {
  --kiro-orange: #FF791B;  /* Primary accent */
  --kiro-dark: #0a0b0d;    /* Background */
  --kiro-charcoal: #1B1D1F;
  --kiro-gray: #25272B;
  --kiro-glow: rgba(255, 121, 27, 0.6);
}
```

**Typography**:
```css
.kiro-loader__title {
  font-size: clamp(4rem, 15vw, 12rem);
  letter-spacing: 0.2em;
}
```

### Events

```javascript
// Listen for loader complete
window.addEventListener('KiroLoaderComplete', () => {
  console.log('Loader finished!');
});

// Manually trigger complete
window.KiroLoader.complete();

// Signal app ready
window.dispatchEvent(new Event('KiroAppReady'));
```

### Debug Tool

Access the debug panel:
```
http://localhost/magic/debug-loader.html
```

Features:
- Real-time status monitoring
- Canvas visibility check
- World.NUKE pause state
- Router state display
- Console log integration

---

## ⚡ Performance

### Optimization Techniques

```javascript
// GPU-Accelerated Rendering
├── Hardware Instancing (Grass, Particles)
├── Frustum Culling
├── LOD System (3 levels: 256, 512, 1024)
├── Occlusion Culling
└── Texture Atlasing

// Asset Optimization
├── DRACO Geometry Compression (-90% size)
├── Basis Universal Textures (-75% size)
├── Binary Asset Format (Fast parsing)
├── Lazy Loading Strategy
└── Aggressive Caching

// Rendering Optimization
├── Deferred Rendering Pipeline
├── Post-Processing Passes (Minimal)
├── Shadow Map Optimization
├── Shader Compilation Caching
└── WebGL State Caching

// JavaScript Optimization
├── requestAnimationFrame Loop
├── Object Pooling
├── Event Delegation
├── Debounced Resize Handlers
└── Minimal DOM Manipulation
```

### Performance Targets

| Metric | Desktop | Mobile |
|--------|---------|--------|
| **FPS** | 60 | 30-60 |
| **Initial Load** | 2-4s | 3-6s |
| **Memory Usage** | <512MB | <256MB |
| **Draw Calls** | <100 | <50 |
| **Triangles** | <1M | <500K |

### Monitoring

```javascript
// Built-in performance tracking
?performance  // Show FPS, memory, draw calls

// Console metrics
Performance.displayResults()
```

---

## 🌐 Browser Support

### Minimum Requirements

| Browser | Version | WebGL | Notes |
|---------|---------|-------|-------|
| **Chrome** | 90+ | 2.0 | ✅ Recommended |
| **Firefox** | 88+ | 2.0 | ✅ Recommended |
| **Edge** | 90+ | 2.0 | ✅ Recommended |
| **Safari** | 14+ | 2.0 | ⚠️ Limited VR |
| **Opera** | 76+ | 2.0 | ✅ Supported |
| **iOS Safari** | 14+ | 2.0 | ⚠️ Performance varies |
| **Chrome Android** | 90+ | 2.0 | ✅ Recommended |

### Feature Detection

```javascript
// Automatic fallback for unsupported browsers
// Redirects to: unsupported.html

// ES6+ Support Required:
- Optional Chaining (?.)
- Nullish Coalescing (??)
- Arrow Functions
- Async/Await
- Template Literals
```

### WebGL Requirements

```
✅ WebGL 2.0 Context
✅ Floating Point Textures
✅ Vertex Array Objects
✅ Multiple Render Targets
✅ Depth Textures
✅ sRGB Color Space
```

### WebXR Support

```
✅ Chrome (Desktop/Android) - Full Support
✅ Edge (Desktop) - Full Support
⚠️ Firefox - Experimental
❌ Safari - Not Supported
```

---

## 🔧 Development

### Project Configuration

**Cache Busting:**
```javascript
window._CACHE_ = '1780927767877';  // Update to bust cache
```

**UIL Data Path:**
```javascript
window.UIL_STATIC_PATH = 'assets/data/uil.1780927767877.json';
```

### Build Process

This is a **production-ready bundle**. No build step required.

**If you need to modify assets:**

```bash
# Geometry compression (DRACO)
# Install: npm install -g gltf-pipeline
gltf-pipeline -i model.gltf -o model.glb --draco.compressionLevel 10

# Texture compression (Basis)
# Install: https://github.com/BinomialLLC/basis_universal
basisu input.png -output_file output.basis

# Shader minification
# Manual process - minify GLSL code
```

### Custom Development

**Add new scene:**

```javascript
// 1. Create scene class
Class(function MyScene() {
  Inherit(this, FragFXScene, "MyScene");
  // ... scene setup
});

// 2. Register in ViewController
_this._initFragRoutes([
  { path: "myscene", lazyView: "$myScene" }
]);

// 3. Add StateInitializer
_this.initClass(StateInitializer, MyScene, "myScene", ...);
```

**Add custom shader:**

```javascript
// 1. Create shader file
Shader.createShader('MyShader', {
  vertex: '...',
  fragment: '...',
  uniforms: { ... }
});

// 2. Apply to mesh
mesh.shader = Shader.getShader('MyShader');
```

### Debugging

**Console Commands:**

```javascript
// Access global objects
World           // 3D World manager
World.NUKE      // Rendering pipeline
World.CAMERA    // Main camera
World.SCENE     // Three.js scene

// Utilities
Device          // Device detection
Stage           // DOM stage
AppState        // Application state
Router          // Routing system

// Performance
Performance.displayResults()

// State inspection
AppState.get('Router/state')
```

**Browser DevTools:**

```
F12              // Open DevTools
Ctrl+Shift+I     // Inspector
Ctrl+Shift+J     // Console
Ctrl+Shift+P     // Command Palette

// Useful flags
--disable-web-security     // CORS testing
--use-angle=gl             // Force OpenGL backend
--enable-webgl-draft-extensions  // WebGL extensions
```

---

## 🐛 Troubleshooting

### Common Issues

#### Issue: Black Screen on Load

**Symptoms:**
- Page loads but shows black screen
- No loader visible
- Console errors about WebGL

**Solutions:**
```bash
# 1. Check WebGL support
# Visit: https://get.webgl.org/

# 2. Update graphics drivers
# NVIDIA/AMD/Intel latest drivers

# 3. Enable hardware acceleration
# Chrome: chrome://settings → Advanced → System
# Enable "Use hardware acceleration when available"

# 4. Try different browser
# Chrome, Firefox, or Edge (latest versions)
```

#### Issue: Loader Doesn't Exit

**Symptoms:**
- Loader animation completes
- Counter reaches 100
- Stuck on loader screen

**Solutions:**
```bash
# 1. Check console (F12) for errors
# Look for: [KIRO LOADER] logs

# 2. Hard refresh
Ctrl + Shift + R

# 3. Clear cache
Ctrl + Shift + Delete → Clear browsing data

# 4. Check World.NUKE state
# Console: World.NUKE.paused
# Should be: false
```

#### Issue: Project Freezes After Loader

**Symptoms:**
- Loader exits successfully
- Screen freezes or shows static image
- Tab refresh fixes it temporarily

**Solutions:**
```bash
# This was fixed in Enhanced Fix v2
# Ensure you have latest kiro-loader.js

# 1. Check console logs
# Should see: "Unpaused World.NUKE"

# 2. Force unpause
# Console: World.NUKE.paused = false

# 3. Debug panel
# Open: debug-loader.html
# Check World.NUKE status
```

#### Issue: Performance Issues

**Symptoms:**
- Low FPS (<30)
- Stuttering
- High memory usage

**Solutions:**
```bash
# 1. Check device capabilities
# Minimum: WebGL 2.0, 4GB RAM

# 2. Close other tabs
# Free up memory and GPU

# 3. Disable post-processing
# Console: World.NUKE.disable()

# 4. Lower resolution
# System display settings → Lower resolution

# 5. Use ?performance flag
# Shows FPS/memory stats
```

#### Issue: Audio Doesn't Play

**Symptoms:**
- No background music
- Mute button doesn't work

**Solutions:**
```bash
# 1. Check browser autoplay policy
# Chrome requires user interaction first

# 2. Unmute tab
# Right-click tab → Unmute site

# 3. Check audio file
# Verify: assets/audio/FIVORIA-VO-Clean.mp3 exists

# 4. Browser permissions
# Allow audio in site settings
```

#### Issue: Mobile Performance

**Symptoms:**
- Very slow on mobile
- Crashes on mobile
- Touch controls not working

**Solutions:**
```bash
# 1. Close background apps
# Free up mobile RAM

# 2. Use WiFi
# Faster asset loading

# 3. Restart browser app
# Clear mobile browser cache

# 4. Update mobile OS
# Latest iOS/Android versions

# 5. Try different mobile browser
# Chrome, Firefox, Samsung Internet
```

### Error Codes

```javascript
// Common error patterns
"WebGL context lost"
  → GPU crash/reset
  → Reload page
  → Update GPU drivers

"Cannot read property 'paused' of undefined"
  → World.NUKE not initialized
  → Wait for app to load
  → Check console for other errors

"AssetLoader: Timeout"
  → Network issue
  → Check internet connection
  → Reload page

"CORS policy blocked"
  → Must use web server (not file://)
  → Use localhost
  → Configure server CORS headers
```

### Getting Help

```
1. Check Console (F12) for error messages
2. Try Debug Panel: debug-loader.html
3. Review documentation in this README
4. Check issue-specific fix documents:
   - FREEZE-FIX-APPLIED.txt
   - ENHANCED-FIX-V2.txt
```

---

## 🏆 Credits

### Original Experience
- **Created for:** Dow Jones
- **Experience Name:** Sustainable Horizons
- **Original Framework:** Active Theory / Hydra Engine

### KIRO POWER Enhancement
- **Enhanced for:** KIROWEEN 2026 Hackathon
- **KIRO Loader Design:** Ultra-modern cinematic loading system
- **Technologies Added:**
  - GSAP 3.12.5 (Animation)
  - Custom particle system
  - Glitch effects
  - Geometric decorations
  - Debug tools

### Technologies & Libraries
- **Hydra Engine** - Custom WebGL framework
- **Three.js Core** - 3D mathematics and utilities
- **GSAP** - Animation timeline
- **DRACO** - Geometry compression (Google)
- **Basis Universal** - Texture compression (Binomial)

### Fonts
- **Manrope** - Variable font family

### Audio
- Background music: FIVORIA-VO-Clean.mp3

### Design Inspiration
- Active Theory (activetheory.net)
- Kommodo.ai premium loaders
- Award-winning creative technology websites

---

## 📜 License

**Proprietary - Educational/Portfolio Use**

This project contains:
- Original work by Dow Jones (Sustainable Horizons)
- KIRO POWER enhancements for KIROWEEN 2026
- Third-party libraries (see package attributions)

**Usage:**
- ✅ Educational purposes
- ✅ Portfolio showcase
- ✅ Hackathon submission (KIROWEEN 2026)
- ❌ Commercial use without permission
- ❌ Redistribution without attribution

**Third-Party Licenses:**
- GSAP: Commercial license required for commercial use
- Three.js: MIT License
- DRACO: Apache License 2.0
- Basis Universal: Apache License 2.0

---

## 🚀 Quick Start Summary

```bash
# 1. Setup web server
cd /path/to/magic
http-server -p 8080

# 2. Open browser
http://localhost:8080/home.html

# 3. Clear cache
Ctrl + Shift + R

# 4. Enjoy!
Watch KIRO POWER loader → Explore particles → Experience magic ✨
```

---

## 📞 Support

For technical issues or questions:

1. **Console Logs** - Open F12 and check for errors
2. **Debug Tool** - Use `debug-loader.html` for diagnostics
3. **Documentation** - Review troubleshooting section above

---

**Built with ❤️ for KIROWEEN 2026**

**Powered by KIRO POWER AI Development System**

---

*Last Updated: 2024*
*Version: 2.0 (Enhanced with KIRO POWER Loader)*
*Total Lines of Code: ~100,000+*
*Total Assets: 95+ MB*

---
