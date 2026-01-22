# App Onboarding Videos - Remotion Project

Generate professional onboarding videos for your mobile apps using real app screens.

## 🎯 Features

- **Breathing App Onboarding** (30 seconds)
  - Problem agitation
  - Solution with breathing circle animation
  - Social proof (50K+ users)
  - App preview
  - Call to action

- **UGC Video Generator Onboarding** (30 seconds)
  - Time-waste problem
  - AI-powered solution
  - Income proof ($3K-$15K/mo)
  - 3-step app demo
  - Free trial CTA

## 🚀 Quick Start

### Installation

```bash
cd app-onboarding-videos
npm install
```

### Development

```bash
# Start Remotion Studio
npm start

# Preview Breathing App onboarding
npm run breathe-preview

# Preview UGC App onboarding
npm run ugc-preview
```

### Render Videos

```bash
# Render Breathing App onboarding (30 seconds)
npm run breathe

# Render UGC App onboarding (30 seconds)
npm run ugc
```

Videos will be exported to `out/` directory.

## 📱 Using Real App Screens

### Step 1: Capture App Screens

1. **For Breathing App:**
   ```bash
   # Use iOS Simulator or physical device
   # Open Breathing App
   # Take screenshots of each screen
   ```

   Required screens:
   - Main breathing exercise screen
   - Settings/preferences screen
   - Progress tracking screen
   - Notification/reminders screen

2. **For UGC App:**
   ```bash
   # Take screenshots of:
   - Script upload screen
   - Avatar selection screen
   - Video generation screen
   - Output/results screen
   ```

### Step 2: Add Screens to Project

```bash
# Create screenshots directory
mkdir -p public/screenshots/breathing-app
mkdir -p public/screenshots/ugc-app

# Add your screenshots
# breathing-app/
#   - main-exercise.png
#   - settings.png
#   - progress.png
#
# ugc-app/
#   - upload-script.png
#   - select-avatar.png
#   - generating.png
#   - result.png
```

### Step 3: Update Compositions

Edit `src/BreathingAppOnboarding.tsx` or `src/UGCAppOnboarding.tsx`:

```tsx
// Replace placeholder with real screenshot
<img
  src="/screenshots/breathing-app/main-exercise.png"
  style={{ width: "100%", borderRadius: 20 }}
/>
```

## 🎨 Customization

### Change Colors

Edit the color values in each screen component:

```tsx
// Breathing App
background: "linear-gradient(to bottom, #667eea, #764ba2)"

// UGC App
background: "#4299e1"
```

### Change Text

Update the text in each screen component:

```tsx
<h1>Feeling overwhelmed?</h1>
<p>Your custom text here</p>
```

### Adjust Timing

Edit `durationInFrames` in `src/Root.tsx`:

```tsx
<Composition
  durationInFrames={900} // 30 seconds @ 30fps
  fps={30}
  width={1080}
  height={1920}
/>
```

## 📐 Video Specifications

- **Resolution:** 1080x1920 (iPhone 6.5" format)
- **Frame Rate:** 30 FPS
- **Duration:** 30 seconds each
- **Format:** MP4
- **File Size:** ~5-10 MB per video

### For App Store Previews

These videos are optimized for App Store preview videos:
- iPhone 6.5" displays (1242x2688) - Remotion will scale automatically
- 15-30 seconds duration
- Under 500 MB file size

## 🔧 Advanced Usage

### Add Music/Audio

```tsx
import { Audio } from "remotion";

// In your component
<Audio src="/music/calm-ambient.mp3" />
```

### Add Transitions

```tsx
import { interpolate } from "remotion";

const opacity = interpolate(frame, [0, 30], [0, 1]);
```

### Export as Image Sequence

```bash
npx remotion render BreathingAppOnboarding out/breathing-app/ --sequence --png
```

## 📦 Deployment

### Export to App Store Connect

```bash
# Render videos
npm run breathe
npm run ugc

# Videos are in out/
# Upload to App Store Connect as preview videos
```

### Automated Rendering (Optional)

Set up a rendering server:

```bash
# Install Remotion Lambda (AWS)
npm install @remotion/lambda

# Render in the cloud
npx remotion lambda render BreathingAppOnboarding
```

## 🎓 Ernesto's Principles Applied

### "Ugly But Clear"
- Big text, readable at small sizes
- One message per screen
- High contrast backgrounds

### "Onboarding is 70% of the App"
- Problem → Solution → Social Proof → Demo → CTA
- Follows proven structure from Calm, Headspace
- Hard paywall at end

### "Speed of Sound"
- Generate videos in minutes, not hours
- No video editing skills needed
- Iterate quickly based on data

## 📊 A/B Testing

Create variations by duplicating compositions:

```tsx
// Variation B: Different headline
<Composition
  id="BreathingAppOnboarding-B"
  component={BreathingAppOnboardingB}
  durationInFrames={900}
/>
```

Track which version converts better:
- Higher app store conversion rate?
- More free trial signups?
- Lower drop-off during video?

## 🚀 Next Steps

1. **Capture real app screens** from both apps
2. **Replace placeholders** in compositions
3. **Render videos** using npm scripts
4. **Upload to App Store** as preview videos
5. **Monitor metrics** and iterate

## 📚 Resources

- [Remotion Documentation](https://www.remotion.dev/docs)
- [App Store Preview Specs](https://developer.apple.com/app-store/app-previews/)
- [Ernesto's Guide](../marketing/ERNESTO_LAUNCH_CHECKLIST.md)

---

Generated with [Claude Code](https://claude.ai/code)
via [Happy](https://happy.engineering)

Co-Authored-By: Claude <noreply@anthropic.com>
Co-Authored-By: Happy <yesreply@happy.engineering>
