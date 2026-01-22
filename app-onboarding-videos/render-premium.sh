#!/bin/bash

# Premium Ghost Hand Onboarding Videos - Render Script
# This script renders both premium videos with the correct paths

set -e

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

echo "🎬 Rendering Premium Ghost Hand Onboarding Videos"
echo "📁 Project directory: $PROJECT_DIR"
echo ""

# Render Breathing App
echo "▶️  Rendering Premium Breathing App (32 seconds, ~960 frames)..."
npx remotion render src/index.ts PremiumBreathingOnboarding out/premium-breathing-app.mp4 --overwrite
echo "✅ Breathing App complete"
echo ""

# Render UGC App
echo "▶️  Rendering Premium UGC App (33 seconds, ~990 frames)..."
npx remotion render src/index.ts PremiumUGCOnboarding out/premium-ugc-app.mp4 --overwrite
echo "✅ UGC App complete"
echo ""

echo "🎉 Both premium videos rendered successfully!"
echo ""
echo "📊 Output:"
ls -lh out/premium-*.mp4 | awk '{print "  " $9 " - " $5}'
echo ""
echo "📤 Upload to R2:"
echo "  node ~/code/ugc_video_generator/upload-premium-videos.js"
