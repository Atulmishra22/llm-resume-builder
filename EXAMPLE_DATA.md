# Example LinkedIn Profile Data

This file contains sample data structures to help you format your LinkedIn profile information.

## Basic Profile Structure

```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane.smith@email.com",
  "phone": "+1-555-123-4567",
  "location": "Seattle, WA",
  "website": "https://janesmith.dev",
  "headline": "Full Stack Developer | React & Node.js Specialist",
  "summary": "Results-driven Full Stack Developer with 6+ years of experience building scalable web applications. Proven track record of delivering high-quality software solutions in fast-paced environments. Passionate about clean code, user experience, and modern web technologies.",
  
  "experience": [
    {
      "title": "Senior Full Stack Developer",
      "company": "TechCorp Inc.",
      "location": "Seattle, WA",
      "startDate": "03/2021",
      "endDate": "Present",
      "current": true,
      "description": "Led development of cloud-based SaaS platform serving 10,000+ users. Architected microservices using Node.js and React. Mentored junior developers and conducted code reviews.",
      "skills": ["React", "Node.js", "TypeScript", "AWS", "MongoDB", "Docker"]
    },
    {
      "title": "Full Stack Developer",
      "company": "StartupXYZ",
      "location": "San Francisco, CA",
      "startDate": "06/2019",
      "endDate": "02/2021",
      "current": false,
      "description": "Developed and maintained customer-facing web applications. Implemented RESTful APIs and integrated third-party services. Improved application performance by 40%.",
      "skills": ["JavaScript", "React", "Express.js", "PostgreSQL", "Redis"]
    },
    {
      "title": "Junior Web Developer",
      "company": "Digital Agency Co.",
      "location": "Portland, OR",
      "startDate": "01/2018",
      "endDate": "05/2019",
      "current": false,
      "description": "Built responsive websites for clients using modern web technologies. Collaborated with designers to implement pixel-perfect UIs. Maintained WordPress sites and custom plugins.",
      "skills": ["HTML", "CSS", "JavaScript", "WordPress", "PHP"]
    }
  ],
  
  "education": [
    {
      "school": "University of Washington",
      "degree": "Bachelor of Science",
      "field": "Computer Science",
      "startDate": "2014",
      "endDate": "2018",
      "grade": "3.7",
      "activities": "President of Computer Science Club, Member of ACM"
    }
  ],
  
  "skills": [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "Python",
    "Django",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "AWS",
    "Docker",
    "Kubernetes",
    "Git",
    "CI/CD",
    "REST APIs",
    "GraphQL",
    "Agile",
    "Scrum"
  ],
  
  "certifications": [
    {
      "name": "AWS Certified Developer - Associate",
      "issuer": "Amazon Web Services",
      "date": "June 2022",
      "url": "https://aws.amazon.com/certification/"
    },
    {
      "name": "Professional Scrum Master I",
      "issuer": "Scrum.org",
      "date": "March 2021",
      "url": "https://www.scrum.org/assessments/professional-scrum-master-i-certification"
    }
  ],
  
  "languages": [
    {
      "name": "English",
      "proficiency": "Native"
    },
    {
      "name": "Spanish",
      "proficiency": "Professional Working"
    }
  ]
}
```

## Minimal Profile Structure

If you don't have all the information, here's a minimal structure:

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "headline": "Software Engineer",
  "summary": "Experienced software engineer with expertise in web development",
  "experience": [
    {
      "title": "Software Engineer",
      "company": "Tech Company",
      "startDate": "2020",
      "current": true,
      "description": "Developing web applications"
    }
  ],
  "education": [
    {
      "school": "University Name",
      "degree": "Bachelor's",
      "field": "Computer Science",
      "endDate": "2020"
    }
  ],
  "skills": ["JavaScript", "Python", "React"]
}
```

## Tips for Best Results

1. **Be Specific**: Include specific technologies, tools, and methodologies you've used
2. **Quantify Achievements**: Add numbers, percentages, and metrics when possible
3. **Use Action Verbs**: Start descriptions with strong action verbs (Led, Developed, Implemented, etc.)
4. **Keep It Current**: Include your most recent and relevant experiences
5. **Skills Matter**: List all relevant technical skills - the AI will categorize them
6. **Don't Omit Details**: More information helps the AI generate better content

## How to Get Your LinkedIn Data

### Method 1: Manual Copy (Recommended for this app)
1. Visit your LinkedIn profile
2. Copy your information section by section
3. Format it as JSON following the examples above

### Method 2: LinkedIn Data Export
1. Go to LinkedIn Settings & Privacy
2. Navigate to "Get a copy of your data"
3. Select the data you want
4. Download and extract the JSON files
5. Adapt the format to match the structure above

## GitHub Username

Don't forget to add your GitHub username in the app to automatically include your projects!
