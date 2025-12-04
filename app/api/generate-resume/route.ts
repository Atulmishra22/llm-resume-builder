import { NextRequest, NextResponse } from 'next/server';
import { LinkedInService } from '@/lib/services/linkedin.service';
import { GitHubService } from '@/lib/services/github.service';
import { ResumeGeneratorService } from '@/lib/services/resume-generator.service';

export async function POST(request: NextRequest) {
  try {
    const { linkedinData, githubUsername } = await request.json();

    // Get API keys from environment variables (SERVER SIDE ONLY)
    const aipipeApiKey = process.env.AIPIPE_API_KEY;
    const githubToken = process.env.GITHUB_TOKEN;

    if (!aipipeApiKey) {
      return NextResponse.json(
        { error: 'Server configuration error: AIPipe API key not configured' },
        { status: 500 }
      );
    }

    if (!linkedinData) {
      return NextResponse.json(
        { error: 'LinkedIn profile data is required' },
        { status: 400 }
      );
    }

    // Parse LinkedIn data
    const linkedinService = new LinkedInService();
    const linkedinProfile = linkedinService.parseLinkedInData(linkedinData);

    // Fetch GitHub data if username provided
    let githubAnalysis;
    if (githubUsername) {
      const githubService = new GitHubService(githubToken);
      githubAnalysis = await githubService.analyzeGitHubProfile(githubUsername);
    }

    // Generate resume using server-side API key
    const resumeGenerator = new ResumeGeneratorService(aipipeApiKey);
    const resumeData = await resumeGenerator.generateResume(
      linkedinProfile,
      githubAnalysis
    );

    return NextResponse.json(resumeData);
  } catch (error: any) {
    console.error('Resume generation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate resume' },
      { status: 500 }
    );
  }
}
