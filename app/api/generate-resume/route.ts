import { NextRequest, NextResponse } from 'next/server';
import { LinkedInService } from '@/lib/services/linkedin.service';
import { GitHubService } from '@/lib/services/github.service';
import { ResumeGeneratorService } from '@/lib/services/resume-generator.service';
import { checkRateLimit, getClientIdentifier } from '@/lib/utils/rate-limiter';

export async function POST(request: NextRequest) {
  try {
    // Check rate limit
    const clientId = getClientIdentifier(request);
    const rateLimit = checkRateLimit(clientId);

    if (!rateLimit.allowed) {
      const resetDate = new Date(rateLimit.resetTime);
      return NextResponse.json(
        {
          error: 'Rate limit exceeded. You have reached the maximum of 5 resume generations per 24 hours.',
          resetTime: resetDate.toISOString(),
          message: `Please try again after ${resetDate.toLocaleString()}`,
        },
        { 
          status: 429,
          headers: {
            'X-RateLimit-Limit': '5',
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': rateLimit.resetTime.toString(),
          }
        }
      );
    }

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

    return NextResponse.json(resumeData, {
      headers: {
        'X-RateLimit-Limit': '5',
        'X-RateLimit-Remaining': rateLimit.remaining.toString(),
        'X-RateLimit-Reset': rateLimit.resetTime.toString(),
      }
    });
  } catch (error: any) {
    console.error('Resume generation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate resume' },
      { status: 500 }
    );
  }
}
