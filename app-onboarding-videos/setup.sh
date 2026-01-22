#!/bin/bash
# App Onboarding Videos - Quick Setup Script

set -e

echo "🎬 App Onboarding Videos - Setup"
echo "=================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Install from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node --version) found"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Create directories for screenshots
echo ""
echo "📁 Creating screenshot directories..."
mkdir -p public/screenshots/breathing-app
mkdir -p public/screenshots/ugc-app
mkdir -p out

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 Next steps:"
echo "1. Add app screenshots to public/screenshots/{breathing-app,ugc-app}/"
echo "2. Run: npm start"
echo "3. Preview in browser: http://localhost:3000"
echo "4. Render videos: npm run breathe | npm run ugc"
echo ""
echo "📖 See README.md for detailed instructions"
