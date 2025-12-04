import axios from 'axios';

export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  topics: string[];
  stargazers_count: number;
  fork: boolean;
  created_at: string;
  updated_at: string;
}

export interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  location: string | null;
  email: string | null;
  blog: string | null;
  company: string | null;
  public_repos: number;
  followers: number;
}

export interface GitHubAnalysis {
  user: GitHubUser;
  repositories: GitHubRepo[];
  technologies: string[];
  topProjects: Array<{
    name: string;
    description: string;
    technologies: string[];
    url: string;
    stars: number;
  }>;
}

export class GitHubService {
  private readonly apiUrl = 'https://api.github.com';
  private token?: string;

  constructor(token?: string) {
    this.token = token;
  }

  private getHeaders() {
    return {
      Accept: 'application/vnd.github+json',
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
    };
  }

  async getUserProfile(username: string): Promise<GitHubUser> {
    try {
      const response = await axios.get(`${this.apiUrl}/users/${username}`, {
        headers: this.getHeaders(),
      });
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch GitHub user: ${error}`);
    }
  }

  async getUserRepositories(username: string): Promise<GitHubRepo[]> {
    try {
      const response = await axios.get(
        `${this.apiUrl}/users/${username}/repos`,
        {
          headers: this.getHeaders(),
          params: {
            per_page: 100,
            sort: 'updated',
          },
        }
      );
      return response.data.filter((repo: GitHubRepo) => !repo.fork);
    } catch (error) {
      throw new Error(`Failed to fetch repositories: ${error}`);
    }
  }

  async analyzeGitHubProfile(username: string): Promise<GitHubAnalysis> {
    const user = await this.getUserProfile(username);
    const repositories = await this.getUserRepositories(username);

    // Extract unique technologies
    const technologies = new Set<string>();
    repositories.forEach((repo) => {
      if (repo.language) technologies.add(repo.language);
      repo.topics.forEach((topic) => technologies.add(topic));
    });

    // Get top projects (by stars)
    const topProjects = repositories
      .filter((repo) => !repo.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6)
      .map((repo) => ({
        name: repo.name,
        description: repo.description || 'No description provided',
        technologies: [
          repo.language,
          ...repo.topics.slice(0, 3),
        ].filter(Boolean) as string[],
        url: repo.html_url,
        stars: repo.stargazers_count,
      }));

    return {
      user,
      repositories,
      technologies: Array.from(technologies),
      topProjects,
    };
  }

  async getLanguageStats(username: string): Promise<Record<string, number>> {
    const repos = await this.getUserRepositories(username);
    const languageCount: Record<string, number> = {};

    repos.forEach((repo) => {
      if (repo.language) {
        languageCount[repo.language] = (languageCount[repo.language] || 0) + 1;
      }
    });

    return languageCount;
  }
}
