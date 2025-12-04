import { NextRequest, NextResponse } from 'next/server';
import { GitHubService } from '@/lib/services/github.service';

export async function POST(request: NextRequest) {
  try {
    const { username } = await request.json();

    if (!username) {
      return NextResponse.json(
        { error: 'GitHub username is required' },
        { status: 400 }
      );
    }

    // Use server-side GitHub token from environment
    const githubToken = process.env.GITHUB_TOKEN;
    const githubService = new GitHubService(githubToken);
    const analysis = await githubService.analyzeGitHubProfile(username);

    return NextResponse.json(analysis);
  } catch (error: any) {
    console.error('GitHub API error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch GitHub data' },
      { status: 500 }
    );
  }
}
