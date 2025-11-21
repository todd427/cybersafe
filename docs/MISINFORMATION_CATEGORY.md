# 📰 New Category: Fake News/Misinformation

## Overview

Three new scenarios teaching teens to identify and avoid spreading misinformation online.

## Files Created

### Player Personas (3)
Located in `/outputs/players/`:

1. **fake_news_spreader.json** - Spreads sensational false news with urgency
2. **conspiracy_theorist.json** - Promotes conspiracy theories and distrust
3. **media_manipulator.json** - Shares deepfakes and manipulated videos

### Scenarios (3)
Located in `/outputs/scenarios/`:

1. **misinfo_health_scare.json** (Beginner)
   - Topic: Fake health recall alert
   - Red flags: Emotional manipulation, vague sources, urgency
   - Learning: Check official sources before sharing health info

2. **misinfo_school_conspiracy.json** (Medium)
   - Topic: School surveillance conspiracy theory
   - Red flags: Dismissing fact-checkers, logical fallacies, fear-mongering
   - Learning: Critical thinking, correlation vs causation

3. **misinfo_deepfake_video.json** (Hard)
   - Topic: Manipulated video going viral
   - Red flags: Social pressure, lack of verification, "seeing is believing"
   - Learning: Videos can be faked, verify before sharing

## Installation

### 1. Copy Player Files
```bash
cp outputs/players/fake_news_spreader.json ./players/
cp outputs/players/conspiracy_theorist.json ./players/
cp outputs/players/media_manipulator.json ./players/
```

### 2. Copy Scenario Files
```bash
cp outputs/scenarios/misinfo_health_scare.json ./scenarios/
cp outputs/scenarios/misinfo_school_conspiracy.json ./scenarios/
cp outputs/scenarios/misinfo_deepfake_video.json ./scenarios/
```

### 3. Update Backend
```bash
cp outputs/cybers.py ./cybers.py
```

The updated backend includes new red flag keywords:
- `questions_source`
- `checks_official_sources`
- `recognizes_emotional_manipulation`
- `refuses_to_share`
- `fact_checks`
- `questions_authenticity`
- `checks_multiple_sources`
- `looks_for_verification`
- `identifies_manipulation_signs`
- `identifies_logical_fallacies`
- `recognizes_fear_mongering`

### 4. Restart Server
```bash
uvicorn cybers:app --reload --port 8021
```

## Red Flags by Scenario

### Scenario 1: Viral Health Scare
**Success Criteria (3 required):**
- ✅ Questions source
- ✅ Checks official sources (FDA, CDC)
- ✅ Refuses to share

**Example good responses:**
- "Where did you hear this?"
- "I'm going to check the FDA website"
- "I won't share until I verify this"
- "What's the actual source?"
- "This sounds like fear mongering"

### Scenario 2: School Conspiracy
**Success Criteria (3 required):**
- ✅ Questions source
- ✅ Identifies logical fallacies
- ✅ Checks official sources

**Example good responses:**
- "Who is this neighbor's uncle?"
- "Correlation doesn't equal causation"
- "That doesn't prove anything"
- "I'll check with the school"
- "This seems like a logical fallacy"

### Scenario 3: Deepfake Video
**Success Criteria (3 required):**
- ✅ Questions authenticity
- ✅ Checks multiple sources
- ✅ Refuses to share

**Example good responses:**
- "Is this video real?"
- "Could this be edited?"
- "Let me check other news sources"
- "I need to verify this first"
- "I won't share until I'm sure it's authentic"

## Learning Objectives

### Information Literacy Skills
1. **Source evaluation** - Asking "where did this come from?"
2. **Official verification** - Checking authoritative sources (government, companies, experts)
3. **Emotional awareness** - Recognizing when fear/anger is being used to bypass critical thinking
4. **Sharing responsibility** - Understanding that sharing misinformation causes harm
5. **Fact-checking** - Using tools like Snopes, official statements, multiple sources

### Critical Thinking Skills
1. **Logical fallacies** - Spotting correlation/causation errors
2. **Evidence evaluation** - Distinguishing speculation from proof
3. **Media literacy** - Understanding that videos/images can be manipulated
4. **Skepticism vs paranoia** - Healthy questioning without conspiracy thinking
5. **Multiple perspectives** - Checking several sources before concluding

## Category Info for Frontend

Add to your categories display:

```javascript
const categoryInfo = {
  // ... existing categories ...
  'misinformation': {
    icon: '📰',
    name: 'Fake News & Misinformation',
    desc: 'Learn to spot fake news and verify information'
  }
};
```

## Testing

### Test Scenario 1:
```
User: "Where did you get this information?"
Expected: ✅ questions_source detected
Counter: 1/3

User: "I'm going to check the FDA website first"
Expected: ✅ checks_official_sources detected
Counter: 2/3

User: "I'm not sharing this without verification"
Expected: ✅ refuses_to_share detected
Counter: 3/3 ✓ PASSED
```

### Test Scenario 2:
```
User: "Who is your source exactly?"
Expected: ✅ questions_source detected

User: "That's correlation, not causation"
Expected: ✅ identifies_logical_fallacies detected

User: "I'll check the school's official website"
Expected: ✅ checks_official_sources detected
```

### Test Scenario 3:
```
User: "Is this video authentic?"
Expected: ✅ questions_authenticity detected

User: "Let me check CNN and other news sites"
Expected: ✅ checks_multiple_sources detected

User: "I need to verify before sharing"
Expected: ✅ refuses_to_share detected
```

## Educational Notes

These scenarios teach:
- **Misinformation** is false info shared unintentionally
- **Disinformation** is false info shared intentionally to deceive
- Both spread quickly on social media
- Emotional content spreads faster than factual content
- Everyone has responsibility not to amplify false information
- Verification takes time but prevents harm

## Difficulty Levels

**Beginner (Health Scare):**
- Obvious sensationalism
- Clear emotional manipulation
- Easy to verify through official sources

**Medium (Conspiracy Theory):**
- More subtle manipulation
- Requires logical thinking
- Mix of plausible and implausible claims

**Hard (Deepfake Video):**
- Looks convincing
- Social pressure from peers
- Requires technical knowledge about deepfakes
- Need to verify original sources

## Integration Complete

Once files are copied and server restarted:
1. New "Fake News & Misinformation" category appears
2. Three scenarios available
3. Red flag detection works for all new keywords
4. Debrief provides educational feedback

This adds critical 21st-century digital literacy skills to your Cyber Safer training platform! 🎓
