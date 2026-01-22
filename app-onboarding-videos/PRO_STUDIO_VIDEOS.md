# Pro Studio Onboarding Videos - Visual Design Brief

**Date:** 2026-01-22
**Style:** "Pro Studio" Aesthetic (High-End Creative Apps)
**Status:** ✅ Implementation Complete, Ready to Render

---

## 🎨 The Visual DNA (Style Guide)

### Core Principles

**1. The "Infinite Dark" Canvas**
- **Color:** `#111111` (deep premium charcoal, NOT pure black)
- **Purpose:** Makes bright subjects "pop" with maximum contrast
- **Feel:** Premium, professional, expensive

**2. Hyper-Real Isolation**
- **Technique:** 2.5D "layered" feel with drop shadows
- **Effect:** Subjects float above the canvas
- **Shadow:** `drop-shadow(0px 30px 60px rgba(0, 0, 0, 0.8))`

**3. Physics-Based Motion**
- **Easing Curve:** Bezier(0.2, 0.8, 0.2, 1.0)
- **Feel:** Fast start, long smooth "brake" at end
- **Implementation:** Custom cubic bezier function in code

### Color Palette

**Canvas:**
- Background: `#111111` (premium charcoal)
- Highlights: `rgba(255, 255, 255, 0.1)` (subtle glow)

**Accent Gradients:**
- Deep Purple: `#4c1d95`
- Hot Pink: `#db2777`
- Cyan: `#06b6d4`

---

## 🎬 The 3-Part Onboarding Series

### Slide 1: Smart Composition (Crop & Frame)
**Concept:** Precision and Control
**Duration:** 5 seconds (loop)

**Visual Subject:**
- High-resolution fashion portrait (woman in sun hat)
- Centered on dark canvas
- 3:4 aspect ratio (portrait orientation)

**Animation Timeline:**
- **0.0s - 2.0s:** Hold tilted state (15° rotation, zoomed out)
- **2.0s - 3.5s:** Smooth rotation to 0° + zoom to face (Rule of Thirds)
- **3.5s - 4.5s:** "Snap" into perfect vertical alignment
- **4.5s - 5.0s:** Fade out and loop

**Key Visual Details:**
- Magnetic movement (image "wants" to snap to grid)
- Rule of Thirds grid overlay appears during snap
- Lighting brightens slightly when "selected"
- Border glow: `0 0 1px rgba(255, 255, 255, 0.1)`

**Bezier Implementation:**
```typescript
const rotation = interpolate(progress, [0, 0.4, 0.7], [15, 15, 0], {
  easing: (t) => {
    // Bezier(0.2, 0.8, 0.2, 1.0)
    const u = 1 - t;
    return 3 * u * u * t * 0.2 + 3 * u * t * t * 0.2 + t * t * t;
  }
});
```

---

### Slide 2: Magic Isolation (Cutout & Context)
**Concept:** Versatility and Speed
**Duration:** 5 seconds (loop)

**Visual Subject:**
- Same subject from Slide 1
- Shows background removal capability
- 3:4 aspect ratio

**Animation Timeline:**
- **0.0s - 1.0s:** Full photo visible (subject + busy street background)
- **1.0s - 1.25s:** Ripple of light passes over (instant cutout trigger)
- **1.25s - 1.5s:** Background vanishes (1 frame, NOT gradual erase)
- **1.5s - 3.0s:** New gradient flows in from bottom (liquid effect)
- **3.0s - 4.0s:** Subject pops (scale 1.05) + drop shadow grows
- **4.0s - 5.0s:** Hold and fade out

**Key Visual Details:**
- **Cutout:** Instant (1 frame), transparency shows
- **New Background:** Neon Purple (#4c1d95) → Hot Pink (#db2777) gradient
- **Flow Effect:** Slides in from bottom like liquid
- **Subject Pop:** Scale to 1.05 + drop shadow (30px blur, 50% opacity)

**Ripple Effect:**
```typescript
const rippleScale = interpolate(progress, [0.2, 0.25], [0, 2]);
const rippleOpacity = 1 - rippleScale / 2;
```

---

### Slide 3: Alchemical Creation (Generative Fill)
**Concept:** Creativity from Nothing
**Duration:** 6 seconds (loop)

**Visual Subject:**
- Glowing empty rectangular frame
- Text cursor in void (no UI chrome)
- 16:9 aspect ratio (landscape)

**Animation Timeline:**
- **0.0s - 1.0s:** Blinking cursor in empty void
- **1.0s - 1.5s:** Digital particles/mist swirls into frame
- **1.5s - 3.5s:** Mist coalesces into hyper-realistic image
- **3.5s - 4.0s:** Image sharpens to 4K resolution
- **4.0s - 5.0s:** Shimmer effect sweeps diagonally
- **5.0s - 6.0s:** Hold and fade out

**Key Visual Details:**
- **Mist Effect:** Radial gradient with blur (20px)
- **Mist Colors:** Purple → Pink → Cyan
- **Assembly Effect:** Mist "grows" into image (not just fade)
- **Shimmer:** Linear gradient sweep (90deg, white 30% opacity)
- **Final Image:** Woman on wooden pier at sunset

**Sharpening Effect:**
```typescript
const imageBlur = interpolate(progress, [0.25, 0.6], [20, 0]);
const imageOpacity = interpolate(progress, [0.25, 0.6], [0, 1]);
```

---

## 🌌 The Ambient Backdrop (Behind Phone)

### Visual Description
- **Effect:** Mesh Gradient / Aurora Borealis
- **Motion:** Very slow, liquid blending
- **Feel:** Oil in water, glowing atmosphere

### Colors
- Deep Purple: `rgba(76, 29, 149, 0.4)`
- Hot Pink: `rgba(219, 39, 119, 0.3)`
- Cyan: `rgba(6, 182, 212, 0.2)`

### Implementation
```typescript
background: `
  radial-gradient(ellipse at 20% 30%, rgba(76, 29, 149, 0.4) 0%, transparent 50%),
  radial-gradient(ellipse at 80% 70%, rgba(219, 39, 119, 0.3) 0%, transparent 50%),
  radial-gradient(ellipse at 50% 50%, rgba(6, 182, 212, 0.2) 0%, transparent 50%)
`
filter: blur(150px)
```

### Animation
- **Duration:** 10 seconds
- **Type:** Ease-in-out infinite alternate
- **Speed:** Very slow (lazy color shifts)

---

## 🎯 Rendering Specifications

### Output Settings
```typescript
{
  fps: 30,
  width: 1080,
  height: 1920, // iPhone 6.5" portrait
  codec: "h264",
  crf: 23
}
```

### Duration Breakdown
- **Slide 1:** 150 frames (5 seconds)
- **Slide 2:** 150 frames (5 seconds)
- **Slide 3:** 180 frames (6 seconds)
- **Total:** 480 frames (16 seconds)

### Render Command
```bash
npx remotion render /home/mgk/code/life-os/app-onboarding-videos/src/index.ts \
  ProStudioOnboarding \
  /home/mgk/code/life-os/app-onboarding-videos/out/pro-studio-onboarding.mp4 \
  --overwrite
```

---

## 🖼️ Asset Requirements

### Placeholders to Replace

**Slide 1 (Fashion Portrait):**
```typescript
// Current: Gradient placeholder
<div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
  Fashion Portrait
</div>

// TODO: Replace with actual image
<img src="fashion-portrait.jpg" alt="Woman in sun hat" />
```

**Slide 2 (Subject Cutout):**
```typescript
// Current: Gradient circle placeholder
<div style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
  Subject Cutout
</div>

// TODO: Replace with PNG cutout
<img src="subject-cutout.png" alt="Woman with transparent background" />
```

**Slide 3 (Final Image):**
```typescript
// Current: Gradient placeholder
<div style={{ background: 'linear-gradient(135deg, #fbbf24 0%, #f97316 50%, #ef4444 100%)' }}>
  Woman on Pier at Sunset
</div>

// TODO: Replace with generated image
<img src="woman-pier-sunset.jpg" alt="Generative fill result" />
```

### Image Specifications
- **Resolution:** 2048x2048 or higher
- **Format:** PNG (for cutouts) or JPG (for photos)
- **Quality:** High (80-100%)
- **Background:** Transparent for cutouts

---

## 🤖 AI Generation Prompts

### For Runway Gen-2 or Luma Dream Machine

**Slide 1 (Crop):**
```
"Cinematic product demo shot, top-down view of a photo of a fashion model on a black digital surface. The photo smoothly rotates from tilted to straight and zooms in to frame the face perfectly. High-end UI motion graphics style, 4k, clean, minimal."
```

**Slide 2 (Cutout):**
```
"A photo of a woman on a black background. Suddenly the background of the photo disappears leaving a cutout of the woman. Then a vibrant purple and blue smooth gradient flows in behind the woman. The woman pops forward with a drop shadow. Tech product visualization, sleek, smooth motion."
```

**Slide 3 (Gen Fill):**
```
"A glowing empty rectangular frame on a black background fills with swirling colorful digital mist. The mist rapidly morphs into a high-resolution photograph of a woman on a pier at sunset. Magical tech reveal, volumetric lighting, particle effects, 4k."
```

---

## 📐 Technical Implementation

### Custom Bezier Easing
```typescript
// Bezier(0.2, 0.8, 0.2, 1.0)
const easing = (t) => {
  const p1 = 0.2;
  const p2 = 0.8;
  const p3 = 0.2;
  const p4 = 1.0;

  const u = 1 - t;
  return (
    3 * u * u * t * p1 +
    3 * u * t * t * p3 +
    t * t * t
  );
};
```

### Drop Shadow System
```typescript
boxShadow: `
  0 20px 60px rgba(0, 0, 0, 0.8),  // Deep shadow
  0 0 1px rgba(255, 255, 255, 0.1) // Subtle highlight
`
```

### Layered Z-Index
```
Layer 0: Ambient backdrop (blur 150px)
Layer 1: Phone mockup (bezel + shadow)
Layer 2: Screen background (#111111)
Layer 3: Photo/image content
Layer 4: Overlays (grid, ripple, shimmer)
```

---

## 🚀 Usage & Deployment

### For Marketing
- **Landing Page:** Hero video background
- **App Store:** Feature graphic (16:9)
- **Social Media:** Instagram Reels, TikTok
- **Product Tours:** Onboarding flow introduction

### Looping Behavior
- Each slide loops independently (5-6 seconds)
- Seamless fade between slides
- Total 16-second cycle (all 3 slides)

### File Location
```
app-onboarding-videos/
├── src/
│   ├── ProStudioOnboarding.tsx  ✅ Complete
│   └── Root.tsx                 ✅ Registered
└── out/
    └── pro-studio-onboarding.mp4  ⏳ Ready to render
```

---

## 📊 Comparison: Original vs Pro Studio

| Aspect | Ghost Hand Videos | Pro Studio Videos |
|--------|-------------------|-------------------|
| Canvas | #000000 (pure black) | #111111 (premium charcoal) |
| Motion | Spring physics | Bezier(0.2, 0.8, 0.2, 1.0) |
| Subjects | Ghost Hand interactions | Photo manipulation demos |
| Feel | Interactive, tutorial | Cinematic, showcase |
| Use Case | App functionality | Feature highlights |

---

Generated with [Claude Code](https://claude.ai/code)
via [Happy](https://happy.engineering)

Co-Authored-By: Claude <noreply@anthropic.com>
Co-Authored-By: Happy <yesreply@happy.engineering>
