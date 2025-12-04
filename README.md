# ATS Resume Builder 📄✨

An AI-powered application that generates ATS (Applicant Tracking System) friendly resumes by analyzing your LinkedIn profile and GitHub projects using advanced language models.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC)
![License](https://img.shields.io/badge/license-MIT-green)

## 🌟 Features

- **AI-Powered Resume Generation**: Uses AIPipe with OpenRouter integration for professional content
- **LinkedIn Data Processing**: Support for file upload (JSON/TXT/PDF) or manual text entry
- **GitHub Analysis**: Automatically analyze repositories to showcase projects and tech stack
- **Smart Skill Categorization**: AI organizes skills into technical, tools, languages, and soft skills
- **Professional Summary Generation**: Creates compelling summaries tailored to your experience
- **Experience Optimization**: Transforms job descriptions into ATS-friendly bullet points
- **Project Enhancement**: AI-enhanced descriptions for GitHub projects
- **DOCX Export**: Generate downloadable Word documents in professional format
- **Rate Limiting**: Built-in protection (5 generations per 24 hours) to prevent API abuse
- **Secure API Keys**: Server-side only - never exposed to the browser
- **Modern UI/UX**: Clean interface with 3-step wizard and real-time feedback
- **Fully Responsive**: Works seamlessly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn
- AIPipe API key (sign up at [aipipe.org](https://aipipe.org))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Atulmishra22/llm-resume-builder.git
   cd llm-resume-builder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your API keys:
   ```env
   # Required: Get from https://aipipe.org
   AIPIPE_API_KEY=your_aipipe_api_key_here
   
   # Optional: Higher GitHub API rate limits
   GITHUB_TOKEN=your_github_personal_access_token
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 How to Use

### Step 1: Upload LinkedIn Data

Choose your preferred method:

#### Option A: File Upload (Recommended)
1. Click the "Upload File" button
2. Upload LinkedIn data as:
   - **JSON file**: LinkedIn data export (Profile.json) - Best option
   - **TXT file**: Plain text with your profile information
   - **PDF file**: LinkedIn PDF export (limited parsing)

**How to export LinkedIn data as JSON:**
1. Go to LinkedIn Settings & Privacy → Data Privacy
2. Click "Get a copy of your data"
3. Select "Want something in particular? Select the data files you're most interested in."
4. Check "Profile" and download
5. Upload the `Profile.json` file

#### Option B: Paste JSON/Text
1. Click "Paste JSON" tab
2. Paste your LinkedIn data in JSON format or plain text
3. System will automatically parse and extract information

### Step 2: Add GitHub Username (Optional)
- Enter your GitHub username to include projects in your resume
- Projects are automatically analyzed for technologies used
- Top 4 starred repositories will be featured

### Step 3: Generate & Download
1. Click "Generate AI Resume" button
2. AI will process your data (takes 10-30 seconds)
3. Preview your resume data
4. Click "Download Resume as DOCX"
5. Professional Word document will be generated

## 🔒 Security & Rate Limiting

### API Key Security
- All API keys stored in `.env.local` (never committed to Git)
- Keys used **server-side only** in API routes
- Never exposed to browser or frontend code

### Rate Limiting
- **5 resume generations per 24 hours** per user
- Based on IP address tracking
- Automatic reset after 24 hours
- Prevents API token exhaustion
- Rate limit counter displayed in UI
## 📝 Example LinkedIn Data Format

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@email.com",
  "phone": "+1-234-567-8900",
  "location": "San Francisco, CA",
  "headline": "Senior Software Engineer",
  "summary": "Experienced developer with expertise in full-stack development...",
  "experience": [
    {
      "title": "Senior Software Engineer",
      "company": "Tech Corp",
      "location": "San Francisco, CA",
      "startDate": "Jan 2020",
      "endDate": "Present",
      "current": true,
      "description": "Lead development of microservices architecture",
      "skills": ["Node.js", "React", "AWS", "Docker"]
    }
  ],
  "education": [
    {
      "school": "Stanford University",
      "degree": "Bachelor of Science",
      "field": "Computer Science",
      "startDate": "2015",
      "endDate": "2019",
      "grade": "3.8"
    }
  ],
  "skills": ["JavaScript", "Python", "React", "AWS", "Docker"],
  "certifications": [
    {
      "name": "AWS Certified Solutions Architect",
      "issuer": "Amazon Web Services",
      "date": "2023"
    }
  ]
}
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard:
   - `AIPIPE_API_KEY` (required)
   - `GITHUB_TOKEN` (optional)
4. Deploy!

### Other Platforms
Compatible with any platform supporting Next.js 16:
- Netlify
- Railway
- Render
- AWS Amplify

**Important**: Always set environment variables in your deployment platform's settings.

## 🏗️ Project Structure

```
ats-resume-builder/
├── app/
│   ├── api/
│   │   ├── generate-resume/     # Main resume generation endpoint (with rate limiting)
│   │   ├── github/              # GitHub data fetching
│   │   └── parse-linkedin-pdf/  # LinkedIn data parsing (JSON/TXT/PDF)
│   ├── page.tsx                 # Main UI component
│   ├── layout.tsx               # App layout
│   └── globals.css              # Global styles
├── lib/
│   ├── services/
│   │   ├── aipipe.service.ts           # AI/LLM integration (OpenRouter)
│   │   ├── document-generator.service.ts # DOCX generation
│   │   ├── github.service.ts            # GitHub API integration
│   │   ├── linkedin.service.ts          # LinkedIn data parsing
│   │   └── resume-generator.service.ts  # Resume orchestration
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   └── utils/
│       ├── index.ts             # Utility functions
│       └── rate-limiter.ts      # Rate limiting logic
├── .env.example                 # Environment variables template
├── .gitignore                   # Git ignore rules
├── package.json                 # Dependencies
└── README.md                    # This file
```

## 🛠️ Technologies Used

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3
- **AI/LLM**: AIPipe with OpenRouter integration
- **Document Generation**: docx library
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **APIs**: GitHub REST API v3

## 🎨 Features in Detail

### ATS Optimization
- **Keyword Rich**: Automatically includes industry-relevant keywords
- **Action Verbs**: Uses strong action verbs in descriptions
- **Quantifiable Achievements**: Encourages measurable results
- **Clean Formatting**: Ensures ATS-friendly structure with proper headings

### AI-Powered Content
- **Context-Aware**: Understands your experience and industry
- **Professional Tone**: Maintains consistent professional language
- **Tailored Descriptions**: Customizes content based on your data
- **JSON Response Parsing**: Extracts clean text from AI responses

### Document Generation
- **Professional Layout**: Clean, modern resume design
- **ATS-Compatible**: Passes through most ATS systems
- **Proper Formatting**: Black text, consistent sizing, proper spacing
- **Customizable**: Easy to edit in Word after download

## 🔒 Privacy & Security

- **No Data Storage**: Your data is processed in real-time and not stored
- **Secure API Calls**: All API communications use HTTPS
- **Server-Side Processing**: API keys never exposed to browser
- **You Control Your Data**: You provide and own all information
- **Rate Limited**: Prevents abuse and protects your API tokens

## 🚧 Troubleshooting

### Common Issues

**Issue**: "Rate limit exceeded"
- **Solution**: Wait 24 hours or check rate limit counter in UI

**Issue**: "Failed to generate resume"
- **Solution**: Verify AIPipe API key is valid and has credits

**Issue**: "GitHub API rate limit exceeded"
- **Solution**: Add a GitHub personal access token in `.env.local`

**Issue**: "Invalid LinkedIn data format"
- **Solution**: Ensure JSON is properly formatted, or use file upload

**Issue**: "Text appears white/invisible in document"
- **Solution**: This has been fixed - all text now has explicit black color

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [AIPipe](https://aipipe.org) for LLM API integration
- [OpenRouter](https://openrouter.ai) for AI model access
- [docx](https://github.com/dolanmiu/docx) for document generation
- [Lucide](https://lucide.dev) for beautiful icons
- [Tailwind CSS](https://tailwindcss.com) for styling
- [Next.js](https://nextjs.org) for the framework

## 📧 Contact

Atul Mishra - [@Atulmishra22](https://github.com/Atulmishra22)

Project Link: [https://github.com/Atulmishra22/llm-resume-builder](https://github.com/Atulmishra22/llm-resume-builder)

---

**Note**: This tool is designed to help create professional resumes. Always review and customize the generated content before using it for job applications. The AI-generated content should be used as a starting point and tailored to your specific needs.
