# ATS Resume Builder 📄✨

An AI-powered application that generates ATS (Applicant Tracking System) friendly resumes by analyzing your LinkedIn profile and GitHub projects using advanced language models.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC)
![License](https://img.shields.io/badge/license-MIT-green)

## 🌟 Features

- **AI-Powered Resume Generation**: Uses AIPipe LLM to create professional, ATS-optimized content
- **LinkedIn Integration**: Parse and extract data from LinkedIn profiles
- **GitHub Analysis**: Automatically analyze GitHub repositories to showcase projects and technologies
- **Smart Skill Categorization**: AI categorizes skills into technical, tools, languages, and soft skills
- **Professional Summary Generation**: Creates compelling summaries based on your experience
- **Experience Optimization**: Transforms job descriptions into impactful, keyword-rich bullet points
- **Project Enhancement**: Highlights GitHub projects with professional descriptions
- **DOCX Export**: Generate downloadable Word documents (.docx format)
- **Modern UI/UX**: Clean, professional interface with step-by-step wizard
- **Fully Responsive**: Works seamlessly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn
- AIPipe API key (get one at [aipipe.com](https://aipipe.com))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ats-resume-builder.git
   cd ats-resume-builder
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
   AIPIPE_API_KEY=your_aipipe_api_key_here
   GITHUB_TOKEN=your_github_token_here  # Optional
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 How to Use

### Step 1: API Configuration
1. Enter your **AIPipe API key** (required)
2. Enter your **GitHub username** (optional - enhances resume with projects)
3. Add **GitHub token** (optional - for higher API rate limits)

### Step 2: LinkedIn Profile Data
You can provide your LinkedIn data in two ways:

#### Option A: JSON Export
Export your LinkedIn data and paste it in JSON format:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@email.com",
  "phone": "+1-234-567-8900",
  "location": "San Francisco, CA",
  "headline": "Senior Software Engineer",
  "summary": "Passionate software engineer with 5+ years of experience...",
  "experience": [
    {
      "title": "Senior Software Engineer",
      "company": "Tech Corp",
      "location": "San Francisco, CA",
      "startDate": "01/2020",
      "endDate": "Present",
      "current": true,
      "description": "Led development of microservices architecture...",
      "skills": ["Node.js", "React", "AWS"]
    }
  ],
  "education": [
    {
      "school": "University of California",
      "degree": "Bachelor of Science",
      "field": "Computer Science",
      "startDate": "2015",
      "endDate": "2019",
      "grade": "3.8"
    }
  ],
  "skills": ["JavaScript", "Python", "React", "Node.js", "AWS"]
}
```

#### Option B: Manual Entry
Simply paste your professional summary or key details, and the AI will structure it.

### Step 3: Review & Download
1. Review your generated ATS-optimized resume
2. Click **Download DOCX** to save the resume in Word format
3. Use the downloaded file for job applications

## 🏗️ Project Structure

```
ats-resume-builder/
├── app/
│   ├── api/
│   │   ├── generate-resume/
│   │   │   └── route.ts          # Resume generation API endpoint
│   │   └── github/
│   │       └── route.ts          # GitHub data API endpoint
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main application page
├── lib/
│   └── services/
│       ├── aipipe.service.ts     # AIPipe LLM integration
│       ├── github.service.ts     # GitHub API integration
│       ├── linkedin.service.ts   # LinkedIn data parser
│       ├── resume-generator.service.ts  # Resume generation logic
│       └── document-generator.service.ts # DOCX document creation
├── public/                       # Static assets
├── .env.example                  # Environment variables template
├── package.json                  # Dependencies
└── README.md                     # This file
```

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icons

### Backend & Services
- **Next.js API Routes** - Serverless API endpoints
- **Axios** - HTTP client for API calls
- **docx** - Word document generation

### AI & Integrations
- **AIPipe** - LLM for content generation and optimization
- **GitHub API** - Repository and profile analysis

## 📋 API Documentation

### AIPipe Service
The application uses AIPipe to:
- Generate professional summaries
- Optimize job descriptions with ATS keywords
- Enhance project descriptions
- Categorize skills intelligently

### GitHub Service
Analyzes GitHub profiles to extract:
- User information and bio
- Repository details
- Programming languages used
- Top projects by stars
- Technology stack

## 🎨 Features in Detail

### ATS Optimization
- **Keyword Rich**: Automatically includes industry-relevant keywords
- **Action Verbs**: Uses strong action verbs in descriptions
- **Quantifiable Achievements**: Encourages measurable results
- **Clean Formatting**: Ensures ATS-friendly structure

### AI-Powered Content
- **Context-Aware**: Understands your experience and industry
- **Professional Tone**: Maintains consistent professional language
- **Tailored Descriptions**: Customizes content based on your data

### Document Generation
- **Professional Layout**: Clean, modern resume design
- **ATS-Compatible**: Passes through most ATS systems
- **Customizable**: Easy to edit after download

## 🔒 Privacy & Security

- **No Data Storage**: Your data is not stored on our servers
- **Secure API Calls**: All API communications are encrypted
- **Local Processing**: Resume generation happens in real-time
- **You Control Your Data**: You provide and own all information

## 🚧 Troubleshooting

### Common Issues

**Issue**: "Failed to generate resume"
- **Solution**: Check that your AIPipe API key is valid and has sufficient credits

**Issue**: "GitHub API rate limit exceeded"
- **Solution**: Add a GitHub personal access token for higher rate limits

**Issue**: "Invalid LinkedIn data format"
- **Solution**: Ensure JSON is properly formatted, or use manual entry mode

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide](https://lucide.dev/)
- Document generation with [docx](https://github.com/dolanmiu/docx)

## 📧 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Made with ❤️ for job seekers worldwide**
