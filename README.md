# Tenacity Interview Platform - Setup & Running Guide

## 🚀 Quick Start (5 minutes)

### Prerequisites
- Node.js 18+ and npm
- Python 3.11+
- A Gemini API key from Google AI Studio

### Step 1: Get Your Gemini API Key (2 minutes)

1. Go to https://aistudio.google.com/app/apikey
2. Click "Create API key"
3. Copy the key

### Step 2: Setup Backend (2 minutes)

```bash
cd server

# Create virtual environment
python -m venv venv

# Activate it
# On Mac/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Edit .env and add your Gemini API key
# GEMINI_API_KEY=your_key_here
```

### Step 3: Setup Frontend (1 minute)

```bash
cd ../  # Go back to root
npm install

# Create .env.local
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local
```

### Step 4: Run Everything

**Terminal 1 - Backend:**
```bash
cd server
source venv/bin/activate  # or venv\Scripts\activate on Windows
uvicorn main:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

**Open your browser:** http://localhost:3000

---

## ✅ What's Working

### Backend (FastAPI)
- ✅ Student info submission
- ✅ Resume upload & PDF parsing
- ✅ Gemini AI resume analysis
- ✅ Personalized question generation (resume + skill-specific)
- ✅ Follow-up question generation
- ✅ Video upload
- ✅ Interview response scoring
- ✅ AI-powered evaluation summaries
- ✅ Skill assessment questions
- ✅ Admin dashboard API
- ✅ File downloads (resumes, videos)
- ✅ CSV export

### Frontend (Next.js)
- ✅ Beautiful UI (all 7 pages)
- ✅ Video recording with MediaRecorder API
- ✅ Live speech-to-text transcription
- ✅ Interview timer
- ✅ State management with Zustand
- ✅ Auto-save progress
- ✅ Type-safe API client

---

## 📁 Project Structure

```
tenacity-interview-platform/
├── server/                  # FastAPI Backend
│   ├── main.py             # Main application
│   ├── database.py         # SQLAlchemy setup
│   ├── models.py           # Database models
│   ├── api/                # API routes
│   │   ├── submit.py       # Student submissions
│   │   ├── interview.py    # Question generation & scoring
│   │   ├── assessment.py   # Skill assessments
│   │   └── admin.py        # Admin dashboard
│   ├── services/
│   │   └── gemini_service.py  # Gemini AI integration
│   ├── storage/            # File storage
│   │   ├── resumes/
│   │   ├── videos/
│   │   └── submissions/
│   ├── requirements.txt
│   └── .env
├── app/                    # Next.js pages
├── components/             # React components
├── hooks/                  # Custom hooks
│   ├── use-video-recorder.ts
│   ├── use-speech-recognition.ts
│   └── use-timer.ts
├── store/                  # Zustand state
│   └── application-store.ts
├── lib/                    # Utilities
│   └── api-client.ts       # API service layer
├── types/                  # TypeScript types
└── package.json
```

---

## 🔧 API Endpoints

### Student Flow
```
POST   /api/submit/info              - Submit student info
POST   /api/submit/resume            - Upload resume PDF
POST   /api/interview/generate       - Generate questions
POST   /api/interview/follow-up      - Get follow-up question
POST   /api/submit/interview         - Submit responses
POST   /api/submit/video             - Upload video
POST   /api/interview/score          - Score interview
GET    /api/assessment/questions/:track  - Get assessment questions
POST   /api/submit/assessment        - Submit assessment
POST   /api/submit/complete          - Mark complete
```

### Admin Dashboard
```
GET    /api/admin/submissions        - List submissions (with filters)
GET    /api/admin/submission/:id     - Get submission detail
PATCH  /api/admin/submission/:id/status  - Update status
GET    /api/admin/download/resume/:id    - Download resume
GET    /api/admin/download/video/:id     - Download video
GET    /api/admin/export/csv         - Export all to CSV
```

---

## 🎯 Testing the Application

### Test Flow:

1. **Welcome Page** → Click "Begin Application"

2. **Student Info** 
   - Fill in name, email, phone
   - Upload a PDF resume
   - Wait for parsing (Gemini extracts info)
   - Click Continue

3. **Track Selection**
   - Select "Software Development"
   - Click Continue
   - (Backend generates 8 personalized questions)

4. **Pre-Interview**
   - Grant camera/mic permissions
   - Click "Start Interview"

5. **Interview** (8 questions)
   - See your live video feed
   - Speak your answer
   - Watch live transcript appear
   - Timer counts up
   - Click "Done with Answer"
   - Repeat for all 8 questions

6. **Skill Assessment**
   - Answer 5 written questions
   - Click through
   - Submit

7. **Confirmation**
   - Done!

### Check the Database:
```bash
cd server
sqlite3 tenacity.db
SELECT name, email, skill_track, overall_score FROM submissions;
```

---

## 🐛 Troubleshooting

### Camera/Mic Not Working
- Make sure you're on HTTPS or localhost
- Check browser permissions
- Chrome/Edge work best for MediaRecorder API

### Speech Recognition Not Working
- Only works in Chrome/Edge (uses Web Speech API)
- Requires microphone access
- Check browser console for errors

### Backend Errors
```bash
# Check logs in terminal where uvicorn is running
# Common issues:
# - Missing GEMINI_API_KEY in .env
# - Wrong Python version (need 3.11+)
# - Ports already in use
```

### Frontend Errors
```bash
# Check browser console
# Common issues:
# - Backend not running
# - Wrong API URL in .env.local
# - Need to run npm install
```

---

## 📊 How Gemini AI is Used

### 1. Resume Parsing
- Extracts structured data from PDF
- Identifies: education, experience, projects, skills
- Temperature: 0.3 (consistent)

### 2. Question Generation
- **Resume-specific** (2 questions): References actual resume items
- **Skill-specific** (2 questions): Based on selected track
- Temperature: 0.7 (creative but consistent)

### 3. Follow-up Questions
- Generated if answer is too brief (<30 seconds or <50 words)
- Asks for more detail or specific examples
- Temperature: 0.7

### 4. Response Scoring
- 4 dimensions: Clarity, Depth, Relevance, Communication
- Each scored 1-5
- Provides justification and strengths/concerns
- Temperature: 0.3 (deterministic)

### 5. Overall Summary
- Synthesizes all question scores
- Generates 150-200 word evaluation
- Recommendation: Strong Consider / Consider / Needs More Review
- Temperature: 0.3

---

## 🎨 Customization

### Add More Generic Questions
Edit `server/api/interview.py` → `GENERIC_QUESTIONS`

### Add Skill Assessment Questions
Edit `server/api/assessment.py` → `ASSESSMENT_QUESTIONS`

### Change Scoring Weights
Edit `server/services/gemini_service.py` → `score_response` method

### Modify Colors/Styling
Edit `app/globals.css` - all CSS variables are there

---

## 🚢 Next Steps

### For Your Client Demo:
1. Test the full flow multiple times
2. Use different resumes to see personalized questions
3. Try different skill tracks
4. Check the scoring is reasonable

### For Production:
- [ ] Replace SQLite with PostgreSQL
- [ ] Move file storage to S3
- [ ] Add admin authentication
- [ ] Implement rate limiting
- [ ] Add email notifications
- [ ] Set up monitoring/logging
- [ ] Add video compression
- [ ] Deploy to cloud (Vercel + Railway/Render)

---

## 💡 Tips

- **Resume PDFs**: Make sure they're text-based (not scanned images)
- **Video Recording**: Test in Chrome first (best browser support)
- **Gemini Free Tier**: 1,500 requests/day, plenty for prototype
- **Browser Compatibility**: Chrome/Edge for best results
- **Development**: Keep both terminals open (backend + frontend)

---

## 📝 Notes

- Video files are stored as `.webm` (widely supported)
- Transcripts are live but also saved with each response
- All state persists in localStorage (except video blob)
- Database is SQLite - just one file (`tenacity.db`)
- Resume parsing takes ~2-3 seconds (Gemini API call)
- Question generation takes ~3-5 seconds (Gemini API call)
- Scoring takes ~10-15 seconds for 8 questions (multiple Gemini calls)

---

## 🆘 Need Help?

**Backend not starting?**
```bash
cd server
source venv/bin/activate
python -c "import fastapi; print('FastAPI OK')"
```

**Frontend not building?**
```bash
npm run build
# Check for TypeScript errors
```

**Database issues?**
```bash
cd server
rm tenacity.db  # Delete and restart to recreate
```

---

## ✨ You're All Set!

Run both servers, open http://localhost:3000, and you should have a fully functional AI-powered interview platform!

The hardest parts (AI integration, video recording, speech recognition) are all done. Enjoy! 🚀
