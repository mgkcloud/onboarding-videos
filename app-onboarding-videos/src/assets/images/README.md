# Ghost Hand Animation Assets

## Current Assets

### handpoint.png
- **Size:** 2048x2048 pixels (862KB)
- **Format:** PNG with transparency
- **Usage:** Idle/hover state (finger pointing)
- **Location:** `src/assets/images/handpoint.png`

### handpress.png
- **Size:** 2048x2048 pixels (835KB)
- **Format:** PNG with transparency
- **Usage:** Press state (finger pressed down)
- **Location:** `src/assets/images/handpress.png`

## Usage in GhostHand Component

Both images are used in the GhostHand component:
```typescript
import handpointImage from "../assets/images/handpoint.png";
import handpressImage from "../assets/images/handpress.png";

<img
  src={press ? handpressImage : handpointImage}
  alt="Ghost Hand pointing"
  style={{
    width: 120,
    height: 120,
    objectFit: "contain",
  }}
/>
```

## Implementation Status

✅ **2-Frame Animation Implemented**
- Idle state: `handpoint.png` (finger pointing)
- Press state: `handpress.png` (finger pressed)
- Automatic switching based on `press` prop
- Combined with spring physics for realistic motion

## Future Animation Frames

To animate the press-down tap animation, we'll need additional frames:

### Required Frames for Press Animation

1. **handpoint-idle.png** (Current `handpoint.png`)
   - Finger pointing, no press
   - Hover state

2. **handpoint-press-01.png**
   - Finger starting to press down
   - Scale: 0.95
   - Slight angle change

3. **handpoint-press-02.png**
   - Finger fully pressed
   - Scale: 0.9
   - Maximum angle (5°)

4. **handpoint-press-03.png**
   - Finger starting to release
   - Scale: 0.95
   - Angle returning to 0

5. **handpoint-idle.png** (Reuse frame 1)
   - Back to neutral
   - Scale: 1.0
   - Angle: 0°

## Implementation Plan

### Option 1: Frame-Based Animation
```typescript
const frames = [
  handpointIdle,
  handpointPress01,
  handpointPress02,
  handpointPress03,
  handpointIdle,
];

const frameIndex = Math.floor(pressProgress * (frames.length - 1));
<img src={frames[frameIndex]} />
```

### Option 2: Sequence of Images
Use Remotion's `Sequence` component to time frames:
```typescript
<Sequence>
  <Img src={handpointIdle} durationInFrames={10} />
  <Img src={handpointPress01} durationInFrames={5} />
  <Img src={handpointPress02} durationInFrames={5} />
  <Img src={handpointPress03} durationInFrames={5} />
  <Img src={handpointIdle} durationInFrames={10} />
</Sequence>
```

### Option 3: Spring + Frame Blend
Combine spring physics with frame selection for maximum realism:
```typescript
const scale = spring({ ... });
const frameIndex = Math.floor(scale * frames.length);
<img src={frames[frameIndex]} style={{ transform: `scale(${scale})` }} />
```

## Asset Organization

```
src/assets/images/
├── handpoint-idle.png       # Current: handpoint.png (rename)
├── handpoint-press-01.png    # TODO: Add press frame 1
├── handpoint-press-02.png    # TODO: Add press frame 2
├── handpoint-press-03.png    # TODO: Add press frame 3
└── handpoint-release.png     # TODO: Add release frame
```

## Naming Convention

Suggested naming pattern:
- `handpoint-[state]-[frame].png`
- States: `idle`, `hover`, `press`, `release`
- Frames: `01`, `02`, `03`, etc.

Example:
- `handpoint-idle.png`
- `handpoint-hover-01.png`
- `handpoint-press-01.png`
- `handpoint-press-02.png`
- `handpoint-release-01.png`

## Image Specifications

For consistent animation:
- **Resolution:** 2048x2048 (match current)
- **Format:** PNG with transparency
- **Background:** Transparent
- **Hand Position:** Consistent anchor point (bottom center)
- **Size:** Keep hand size consistent across frames
- **Quality:** High resolution for crisp rendering at 1080p

## Current Status

✅ Single frame implemented (idle state)
⏳ Waiting for additional press frames from designer
⏳ Will update GhostHand component once frames are provided

---

**Last Updated:** 2026-01-22
**Next Action:** Request press animation frames from designer
