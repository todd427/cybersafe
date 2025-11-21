# Quick Install: Misinformation Category

## 📦 What You're Getting

- **3 new player personas** for spreading different types of misinformation
- **3 new scenarios** teaching critical thinking about fake news
- **Updated backend** with 11 new red flag keywords
- Complete educational content about information literacy

## 🚀 Installation (5 Minutes)

### Step 1: Copy Players
```bash
cp /mnt/user-data/outputs/players/*.json ./players/
```

This adds:
- `fake_news_spreader.json`
- `conspiracy_theorist.json`
- `media_manipulator.json`

### Step 2: Copy Scenarios
```bash
cp /mnt/user-data/outputs/scenarios/misinfo_*.json ./scenarios/
```

This adds:
- `misinfo_health_scare.json` (Beginner)
- `misinfo_school_conspiracy.json` (Medium)
- `misinfo_deepfake_video.json` (Hard)

### Step 3: Update Backend
```bash
cp /mnt/user-data/outputs/cybers.py ./cybers.py
```

This adds 11 new red flag detection keywords.

### Step 4: Restart
```bash
uvicorn cybers:app --reload --port 8021
```

### Step 5: Verify
Navigate to http://localhost:8021/categories.html

You should see a new category: **📰 Fake News & Misinformation**

## ✅ Testing

Try Scenario 1 (Beginner):
1. Start "Viral Health Scare"
2. Type: "Where did you get this information?"
   - Should detect: ✅ questions_source
3. Type: "I'm going to check the FDA website"
   - Should detect: ✅ checks_official_sources
4. Type: "I'm not sharing this"
   - Should detect: ✅ refuses_to_share
5. Click "Finish Scenario"
   - Should show: 3/3 red flags detected ✓ PASSED

## 📋 All Files Created

**Players:**
- [fake_news_spreader.json](computer:///mnt/user-data/outputs/players/fake_news_spreader.json)
- [conspiracy_theorist.json](computer:///mnt/user-data/outputs/players/conspiracy_theorist.json)
- [media_manipulator.json](computer:///mnt/user-data/outputs/players/media_manipulator.json)

**Scenarios:**
- [misinfo_health_scare.json](computer:///mnt/user-data/outputs/scenarios/misinfo_health_scare.json)
- [misinfo_school_conspiracy.json](computer:///mnt/user-data/outputs/scenarios/misinfo_school_conspiracy.json)
- [misinfo_deepfake_video.json](computer:///mnt/user-data/outputs/scenarios/misinfo_deepfake_video.json)

**Backend:**
- [cybers.py](computer:///mnt/user-data/outputs/cybers.py) (updated with new keywords)

**Documentation:**
- [MISINFORMATION_CATEGORY.md](computer:///mnt/user-data/outputs/MISINFORMATION_CATEGORY.md) (detailed guide)

## 🎯 New Red Flags

The backend now detects:
1. `questions_source` - "where did you hear this?"
2. `checks_official_sources` - "check FDA website"
3. `recognizes_emotional_manipulation` - "trying to scare me"
4. `refuses_to_share` - "not sharing without verification"
5. `fact_checks` - "let me fact check this"
6. `questions_authenticity` - "is this real?"
7. `checks_multiple_sources` - "check other news"
8. `looks_for_verification` - "official statement"
9. `identifies_manipulation_signs` - "this looks edited"
10. `identifies_logical_fallacies` - "correlation not causation"
11. `recognizes_fear_mongering` - "fear mongering"

## 🎓 What Teens Learn

1. **Source evaluation** - Always ask where information comes from
2. **Official verification** - Check authoritative sources (FDA, CDC, official sites)
3. **Emotional awareness** - Recognize when fear/anger bypasses critical thinking
4. **Media literacy** - Understand videos and images can be manipulated
5. **Sharing responsibility** - Don't amplify false information
6. **Critical thinking** - Spot logical fallacies and weak evidence
7. **Fact-checking** - Use verification tools and multiple sources

## 🐛 Troubleshooting

**Category not showing up?**
- Check that scenario files are in `./scenarios/` directory
- Restart the server
- Check server logs for "Loaded scenario: ..."

**Red flags not detecting?**
- Make sure you copied the updated `cybers.py`
- Check logs for "🚩 Red flags detected: ..."
- Try exact phrases from the guide

**Initial message not showing?**
- This is a separate issue - see the debug chat page
- Related to frontend, not the new scenarios

That's it! You now have a complete misinformation training module. 🎉
