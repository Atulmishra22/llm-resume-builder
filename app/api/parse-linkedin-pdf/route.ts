import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get('content-type') || '';
    let manualData: string | undefined;

    // Handle both FormData (from file upload) and JSON (from text input)
    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const file = formData.get('file') as File;
      
      if (!file) {
        return NextResponse.json(
          { error: 'No file provided' },
          { status: 400 }
        );
      }

      // Read file as text
      manualData = await file.text();
    } else {
      // Handle JSON body
      const body = await request.json();
      manualData = body.manualData;
    }

    if (!manualData) {
      return NextResponse.json(
        { error: 'Profile data is required' },
        { status: 400 }
      );
    }

    // Parse the manual data (can be JSON or plain text)
    let parsedData;
    try {
      parsedData = JSON.parse(manualData);
    } catch {
      // If not JSON, create a basic structure from plain text
      parsedData = {
        firstName: '',
        lastName: '',
        email: '',
        headline: 'Professional',
        summary: manualData,
        experience: [],
        education: [],
        skills: extractSkills(manualData),
      };
    }

    return NextResponse.json(parsedData);
  } catch (error: any) {
    console.error('Data parsing error:', error);
    return NextResponse.json(
      { error: 'Failed to parse data: ' + error.message },
      { status: 500 }
    );
  }
}

function extractSkills(text: string): string[] {
  const commonSkills = [
    'JavaScript', 'TypeScript', 'Python', 'Java', 'React', 'Node.js',
    'Angular', 'Vue', 'AWS', 'Docker', 'Kubernetes', 'Git', 'SQL',
    'MongoDB', 'PostgreSQL', 'GraphQL', 'REST', 'API', 'Agile', 'Scrum',
    'C++', 'C#', 'PHP', 'Ruby', 'Go', 'Rust', 'Swift', 'Kotlin',
    'HTML', 'CSS', 'Sass', 'Tailwind', 'Bootstrap', 'Redux', 'Next.js',
    'Express', 'Django', 'Flask', 'Spring', 'Laravel', 'Rails',
    'MySQL', 'Redis', 'Elasticsearch', 'Firebase', 'Azure', 'GCP',
    'Jenkins', 'CI/CD', 'Microservices', 'Linux', 'Bash'
  ];
  
  const foundSkills: string[] = [];
  const lowerText = text.toLowerCase();
  
  commonSkills.forEach(skill => {
    if (lowerText.includes(skill.toLowerCase())) {
      foundSkills.push(skill);
    }
  });
  
  return [...new Set(foundSkills)]; // Remove duplicates
}
