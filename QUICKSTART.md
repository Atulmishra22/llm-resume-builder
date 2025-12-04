# Quick Start Guide 🚀

Get your ATS Resume Builder up and running in 5 minutes!

## Prerequisites ✅

- [ ] Node.js 18+ installed ([Download](https://nodejs.org/))
- [ ] AIPipe API key ([Get one](https://aipipe.com))
- [ ] GitHub account (optional, for project integration)

## Installation Steps

### 1. Install Dependencies
```powershell
cd d:\projects\project_1\ats-resume-builder
npm install
```

### 2. Configure Environment
Create a `.env.local` file (copy from `.env.example`):
```powershell
Copy-Item .env.example .env.local
```

Edit `.env.local` and add your AIPipe API key:
```env
AIPIPE_API_KEY=your_actual_api_key_here
```

### 3. Run Development Server
```powershell
npm run dev
```

### 4. Open the App
Open your browser and navigate to:
```
http://localhost:3000
```

## First Resume in 3 Steps

### Step 1: Enter API Key
- Paste your AIPipe API key
- (Optional) Add your GitHub username
- Click "Continue to Profile Data"

### Step 2: Add Your Data
Choose one of these options:

**Option A - Use Example Data:**
1. Open `EXAMPLE_DATA.md`
2. Copy the sample JSON
3. Replace with your actual information
4. Paste into the form

**Option B - Minimal Quick Start:**
```json
{
  "firstName": "Your",
  "lastName": "Name",
  "email": "your.email@example.com",
  "headline": "Your Job Title",
  "summary": "Brief professional summary",
  "experience": [],
  "education": [],
  "skills": ["Skill1", "Skill2", "Skill3"]
}
```

### Step 3: Generate & Download
1. Click "Generate Resume"
2. Wait for AI processing (30-60 seconds)
3. Review your resume
4. Click "Download DOCX"

## Tips for Best Results 💡

1. **Complete Profile**: More data = better resume
2. **GitHub Integration**: Add your GitHub username to showcase projects
3. **Specific Skills**: List all technologies you know
4. **Quantify Achievements**: Include numbers in experience descriptions
5. **Review & Edit**: Download and customize the DOCX file as needed

## Troubleshooting 🔧

**Issue**: Dependencies won't install
```powershell
# Clear cache and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

**Issue**: Port 3000 already in use
```powershell
# Run on different port
npm run dev -- -p 3001
```

**Issue**: API key not working
- Verify your key is correct (no extra spaces)
- Check if you have API credits remaining
- Ensure key is in `.env.local`, not `.env.example`

## Project Structure Overview

```
ats-resume-builder/
├── app/
│   ├── api/              # API endpoints
│   └── page.tsx          # Main application
├── lib/
│   └── services/         # Core logic
├── .env.local            # Your API keys (create this)
├── .env.example          # Template
└── README.md             # Full documentation
```

## What's Next?

- [ ] Read the full [README.md](README.md) for detailed features
- [ ] Check [EXAMPLE_DATA.md](EXAMPLE_DATA.md) for data formatting help
- [ ] Customize the resume template in `document-generator.service.ts`
- [ ] Deploy to Vercel for production use

## Need Help?

- Check [README.md](README.md) for detailed documentation
- Review [EXAMPLE_DATA.md](EXAMPLE_DATA.md) for data examples
- Open an issue on GitHub for bugs

---

Happy job hunting! 🎯
