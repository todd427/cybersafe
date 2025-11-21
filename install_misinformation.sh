#!/bin/bash

# Cyber Safer - Install Misinformation Category
# Run this script from your project root directory

echo "🛡️ Installing Misinformation Category for Cyber Safer..."
echo ""

# Check if directories exist
if [ ! -d "players" ]; then
    echo "❌ ERROR: 'players' directory not found!"
    echo "   Make sure you're running this from your project root."
    exit 1
fi

if [ ! -d "scenarios" ]; then
    echo "❌ ERROR: 'scenarios' directory not found!"
    echo "   Make sure you're running this from your project root."
    exit 1
fi

# Install players
echo "📦 Installing player personas..."
cp player_fake_news_spreader.json ./players/fake_news_spreader.json
cp player_conspiracy_theorist.json ./players/conspiracy_theorist.json
cp player_media_manipulator.json ./players/media_manipulator.json
echo "   ✅ Installed 3 player personas"

# Install scenarios
echo "📦 Installing scenarios..."
cp scenario_misinfo_health_scare.json ./scenarios/misinfo_health_scare.json
cp scenario_misinfo_school_conspiracy.json ./scenarios/misinfo_school_conspiracy.json
cp scenario_misinfo_deepfake_video.json ./scenarios/misinfo_deepfake_video.json
echo "   ✅ Installed 3 scenarios"

# Update backend
echo "📦 Updating backend..."
if [ -f "cybers.py" ]; then
    cp cybers.py cybers.py.backup
    echo "   📄 Backed up existing cybers.py to cybers.py.backup"
fi
cp outputs/cybers.py ./cybers.py
echo "   ✅ Updated cybers.py with new red flag keywords"

echo ""
echo "✅ Installation complete!"
echo ""
echo "Next steps:"
echo "1. Restart your server: uvicorn cybers:app --reload --port 8021"
echo "2. Navigate to: http://localhost:8021/categories.html"
echo "3. Look for '📰 Fake News & Misinformation' category"
echo ""
echo "Test scenarios:"
echo "  - Viral Health Scare (Beginner)"
echo "  - School Surveillance Conspiracy (Medium)"
echo "  - Too Real to Be Fake? (Hard)"
echo ""
