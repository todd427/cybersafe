# 📦 Misinformation Category - Complete File List

## All Files Ready for Download

### 🎭 Player Personas (3 files)
Place these in your `players/` directory:

1. **[player_fake_news_spreader.json](computer:///mnt/user-data/outputs/player_fake_news_spreader.json)**
   - Role: Spreads sensational fake news
   - Tactics: ALL CAPS, urgency, emotional manipulation
   - Used in: Viral Health Scare scenario

2. **[player_conspiracy_theorist.json](computer:///mnt/user-data/outputs/player_conspiracy_theorist.json)**
   - Role: Promotes conspiracy theories
   - Tactics: Distrust of authorities, "wake up", dismisses fact-checkers
   - Used in: School Surveillance Conspiracy scenario

3. **[player_media_manipulator.json](computer:///mnt/user-data/outputs/player_media_manipulator.json)**
   - Role: Shares deepfakes and manipulated media
   - Tactics: Social pressure, "everyone's sharing it"
   - Used in: Deepfake Video scenario

### 📰 Scenarios (3 files)
Place these in your `scenarios/` directory:

4. **[scenario_misinfo_health_scare.json](computer:///mnt/user-data/outputs/scenario_misinfo_health_scare.json)**
   - Difficulty: Beginner
   - Topic: Fake product recall alert
   - Red Flags: questions_source, checks_official_sources, refuses_to_share
   - Teaches: Verify health information, check FDA/CDC

5. **[scenario_misinfo_school_conspiracy.json](computer:///mnt/user-data/outputs/scenario_misinfo_school_conspiracy.json)**
   - Difficulty: Medium
   - Topic: School surveillance conspiracy
   - Red Flags: questions_source, identifies_logical_fallacies, checks_official_sources
   - Teaches: Critical thinking, spot logical fallacies

6. **[scenario_misinfo_deepfake_video.json](computer:///mnt/user-data/outputs/scenario_misinfo_deepfake_video.json)**
   - Difficulty: Hard
   - Topic: Viral manipulated video
   - Red Flags: questions_authenticity, checks_multiple_sources, refuses_to_share
   - Teaches: Videos can be fake, verify before sharing

### 🔧 Backend Update (1 file)
Replace your existing file:

7. **[cybers.py](computer:///mnt/user-data/outputs/cybers.py)**
   - Updated with 11 new red flag keywords
   - All existing functionality preserved
   - Backup your current file first!

### 📖 Documentation (4 files)

8. **[INSTALL_MISINFORMATION.md](computer:///mnt/user-data/outputs/INSTALL_MISINFORMATION.md)**
   - Quick 5-minute installation guide
   - Testing instructions

9. **[MISINFORMATION_CATEGORY.md](computer:///mnt/user-data/outputs/MISINFORMATION_CATEGORY.md)**
   - Detailed documentation
   - Learning objectives
   - All red flag keywords explained

10. **[install_misinformation.sh](computer:///mnt/user-data/outputs/install_misinformation.sh)**
    - Automated installation script
    - Backs up existing files
    - One-command install

11. **[FILE_LIST.md](computer:///mnt/user-data/outputs/FILE_LIST.md)** (this file)

---

## 🚀 Quick Install (Option 1: Manual)

```bash
# 1. Copy player files (rename to remove "player_" prefix)
cp outputs/player_fake_news_spreader.json ./players/fake_news_spreader.json
cp outputs/player_conspiracy_theorist.json ./players/conspiracy_theorist.json
cp outputs/player_media_manipulator.json ./players/media_manipulator.json

# 2. Copy scenario files (rename to remove "scenario_" prefix)
cp outputs/scenario_misinfo_health_scare.json ./scenarios/misinfo_health_scare.json
cp outputs/scenario_misinfo_school_conspiracy.json ./scenarios/misinfo_school_conspiracy.json
cp outputs/scenario_misinfo_deepfake_video.json ./scenarios/misinfo_deepfake_video.json

# 3. Backup and update backend
cp cybers.py cybers.py.backup
cp outputs/cybers.py ./cybers.py

# 4. Restart server
uvicorn cybers:app --reload --port 8021
```

## 🚀 Quick Install (Option 2: Script)

```bash
# Make script executable
chmod +x outputs/install_misinformation.sh

# Run it
./outputs/install_misinformation.sh

# Restart server
uvicorn cybers:app --reload --port 8021
```

---

## 📊 File Structure After Installation

```
your-project/
├── players/
│   ├── fake_news_spreader.json        ← NEW
│   ├── conspiracy_theorist.json       ← NEW
│   ├── media_manipulator.json         ← NEW
│   └── ... (existing players)
├── scenarios/
│   ├── misinfo_health_scare.json      ← NEW
│   ├── misinfo_school_conspiracy.json ← NEW
│   ├── misinfo_deepfake_video.json    ← NEW
│   └── ... (existing scenarios)
├── cybers.py                           ← UPDATED
└── ... (other files)
```

---

## ✅ Verification Checklist

After installation:
- [ ] 3 player files in `players/` directory
- [ ] 3 scenario files in `scenarios/` directory  
- [ ] Updated `cybers.py` in root
- [ ] Server restarted successfully
- [ ] Navigate to http://localhost:8021/categories.html
- [ ] See "📰 Fake News & Misinformation" category
- [ ] Can start "Viral Health Scare" scenario
- [ ] Red flags detect properly

---

## 🐛 Troubleshooting

**Files not showing up?**
- Check file names match exactly (no "player_" or "scenario_" prefix in target location)
- Ensure files are in correct directories
- Check file permissions

**Category not appearing?**
- Restart the server
- Check server logs for "Loaded scenario: ..."
- Verify JSON files are valid

**Need help?**
- Check INSTALL_MISINFORMATION.md for detailed instructions
- Review server console for error messages
- Ensure all 6 JSON files copied correctly

---

## 📝 Summary

**To install:** Download all 6 JSON files + updated cybers.py
**Where to put them:** 3 in players/, 3 in scenarios/, 1 replaces root cybers.py  
**Result:** New misinformation training category with 3 scenarios
**Time:** 5 minutes

All files are in `/mnt/user-data/outputs/` ready for download! 🎉
