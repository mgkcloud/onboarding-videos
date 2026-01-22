# Rendered App Onboarding Videos - Delivered

**Date:** 2026-01-22
**Status:** ✅ Complete - Videos rendered, uploaded to R2, and email sent

---

## 📧 Email Sent

**Message ID:** `<202601220615.29319493983@smtp-relay.mailin.fr>`
**Delivered to:** willvarney@outlook.com

---

## 🎬 Rendered Videos

### Breathing App Onboarding
**URL:** https://gnn.fy.studio/app-onboarding/breathing-app.mp4
- **Duration:** 32 seconds (5 screens)
- **Size:** 7.05 MB
- **Resolution:** 1080x1920 (iPhone 6.5")
- **Frame Rate:** 30 FPS
- **Codec:** H.264

**Screens:**
1. Problem: "Feeling overwhelmed?"
2. Solution: "Breathe through it" + animated breathing circle
3. Social Proof: "Join 50,000+ people" + 4.9 rating
4. App Preview: Real breathing UI (idle state)
5. CTA: "Start your free trial"

### UGC App Onboarding
**URL:** https://gnn.fy.studio/app-onboarding/ugc-app.mp4
- **Duration:** 32 seconds (5 screens)
- **Size:** 5.82 MB
- **Resolution:** 1080x1920 (iPhone 6.5")
- **Frame Rate:** 30 FPS
- **Codec:** H.264

**Screens:**
1. Problem: "20 HOURS FOR ONE VIDEO?"
2. Solution: "20 HOURS → 10 MINUTES" + split screen
3. Social Proof: "Creators making $3K-$15K/mo"
4. App Demo: Real UGC app UI (script + avatars)
5. CTA: "5 FREE VIDEOS"

---

## ✨ Video Features

### Real App UI Components
- **Breathing App:** Animated breathing circle (expands/contracts), breath counter, heart rate input
- **UGC App:** Script input textarea, avatar selection, generate button

### Smooth Animations
- Fade transitions between screens
- Breathing circle scales 1→2→1 over 6 seconds
- Buttons pulse with CSS animations
- Shake effect on problem screen

### Ernesto's Framework
✅ Problem agitation
✅ Solution presentation
✅ Social proof (testimonials)
✅ Real app demo (not screenshots)
✅ Hard paywall CTA

---

## 📊 Technical Details

### Rendering Process
```bash
cd app-onboarding-videos
npx remotion render BreathingAppOnboarding out/breathing-app.mp4
npx remotion render UGCAppOnboarding out/ugc-app.mp4
```

### Upload to R2
```bash
cd ~/code/ugc_video_generator
node upload-videos.js
```

**Public Domain:** https://gnn.fy.studio
**Bucket:** goon (Cloudflare R2)
**Verification:** HTTP 200 confirmed

---

## 🚀 Next Steps

### For App Store Submission
1. Download videos from R2 URLs
2. Add to App Store Connect as preview videos
3. Assign to correct iOS device sizes:
   - iPhone 6.5" Display (1242x2688)
   - iPhone 5.5" Display (1242x2208)

### For Marketing
- Use in social media ads
- Embed on landing pages
- Share in email campaigns
- Add to product tours

---

## 📁 File Locations

**Source:** `app-onboarding-videos/`
- `src/BreathingAppOnboarding.tsx` (Real UI components)
- `src/UGCAppOnboarding.tsx` (Real UI components)
- `out/breathing-app.mp4` (7.05 MB)
- `out/ugc-app.mp4` (5.82 MB)

**R2 Upload Script:** `~/code/ugc_video_generator/upload-videos.js`

---

Generated with [Claude Code](https://claude.ai/code)
via [Happy](https://happy.engineering)

Co-Authored-By: Claude <noreply@anthropic.com>
Co-Authored-By: Happy <yesreply@happy.engineering>
