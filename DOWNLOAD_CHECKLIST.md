# ✅ Download Checklist - Misinformation Category

## 🎭 PLAYERS (Download these 3 files)
Put in your `players/` folder (remove the "player_" prefix when saving):

- [ ] [player_fake_news_spreader.json](computer:///mnt/user-data/outputs/player_fake_news_spreader.json)
      → Save as: `players/fake_news_spreader.json`

- [ ] [player_conspiracy_theorist.json](computer:///mnt/user-data/outputs/player_conspiracy_theorist.json)
      → Save as: `players/conspiracy_theorist.json`

- [ ] [player_media_manipulator.json](computer:///mnt/user-data/outputs/player_media_manipulator.json)
      → Save as: `players/media_manipulator.json`

---

## 📰 SCENARIOS (Download these 3 files)
Put in your `scenarios/` folder (remove the "scenario_" prefix when saving):

- [ ] [scenario_misinfo_health_scare.json](computer:///mnt/user-data/outputs/scenario_misinfo_health_scare.json)
      → Save as: `scenarios/misinfo_health_scare.json`

- [ ] [scenario_misinfo_school_conspiracy.json](computer:///mnt/user-data/outputs/scenario_misinfo_school_conspiracy.json)
      → Save as: `scenarios/misinfo_school_conspiracy.json`

- [ ] [scenario_misinfo_deepfake_video.json](computer:///mnt/user-data/outputs/scenario_misinfo_deepfake_video.json)
      → Save as: `scenarios/misinfo_deepfake_video.json`

---

## 🔧 BACKEND (Download this 1 file)
⚠️ **BACKUP YOUR CURRENT FILE FIRST!**

- [ ] Backup: `cp cybers.py cybers.py.backup`

- [ ] [cybers.py](computer:///mnt/user-data/outputs/cybers.py)
      → Save as: `cybers.py` (replace existing)

---

## 🚀 AFTER DOWNLOADING

1. **Verify file locations:**
   ```
   players/fake_news_spreader.json       ✓
   players/conspiracy_theorist.json       ✓
   players/media_manipulator.json         ✓
   scenarios/misinfo_health_scare.json    ✓
   scenarios/misinfo_school_conspiracy.json ✓
   scenarios/misinfo_deepfake_video.json  ✓
   cybers.py (updated)                    ✓
   ```

2. **Restart server:**
   ```bash
   uvicorn cybers:app --reload --port 8021
   ```

3. **Test:**
   - Go to: http://localhost:8021/categories.html
   - Look for: 📰 Fake News & Misinformation
   - Click it and try "Viral Health Scare"

---

## 📚 OPTIONAL DOCUMENTATION

These explain everything but aren't required for installation:

- [ ] [FILE_LIST.md](computer:///mnt/user-data/outputs/FILE_LIST.md) - Complete file manifest
- [ ] [INSTALL_MISINFORMATION.md](computer:///mnt/user-data/outputs/INSTALL_MISINFORMATION.md) - Quick guide
- [ ] [MISINFORMATION_CATEGORY.md](computer:///mnt/user-data/outputs/MISINFORMATION_CATEGORY.md) - Detailed docs
- [ ] [install_misinformation.sh](computer:///mnt/user-data/outputs/install_misinformation.sh) - Auto-install script

---

## 🎯 That's It!

**Total files to download: 7**
- 3 players
- 3 scenarios  
- 1 backend update

**Time to install: 5 minutes**

**Result: New category with 3 training scenarios! 🎉**
