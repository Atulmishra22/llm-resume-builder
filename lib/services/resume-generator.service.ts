import { GitHubAnalysis } from './github.service';
import { LinkedInProfile } from './linkedin.service';
import { AIPipeService } from './aipipe.service';

export interface ResumeData {
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    location?: string;
    website?: string;
    linkedin?: string;
    github?: string;
  };
  summary: string;
  experience: Array<{
    title: string;
    company: string;
    location?: string;
    startDate: string;
    endDate?: string;
    current: boolean;
    description: string;
    bullets: string[];
  }>;
  education: Array<{
    school: string;
    degree: string;
    field: string;
    startDate: string;
    endDate?: string;
    grade?: string;
  }>;
  skills: {
    technical: string[];
    tools: string[];
    languages: string[];
    soft?: string[];
  };
  projects: Array<{
    name: string;
    description: string;
    technologies: string[];
    url?: string;
  }>;
  certifications?: Array<{
    name: string;
    issuer: string;
    date: string;
  }>;
}

export class ResumeGeneratorService {
  private aiService: AIPipeService;

  constructor(apiKey: string) {
    this.aiService = new AIPipeService({ apiKey });
  }

  async generateResume(
    linkedinProfile: LinkedInProfile,
    githubAnalysis?: GitHubAnalysis
  ): Promise<ResumeData> {
    // 1. Build personal information
    const personalInfo = {
      firstName: linkedinProfile.firstName,
      lastName: linkedinProfile.lastName,
      email: linkedinProfile.email,
      phone: linkedinProfile.phone,
      location: linkedinProfile.location,
      website: linkedinProfile.website,
      github: githubAnalysis?.user.login
        ? `https://github.com/${githubAnalysis.user.login}`
        : undefined,
    };

    // 2. Combine skills from LinkedIn and GitHub
    const allSkills = [
      ...linkedinProfile.skills,
      ...(githubAnalysis?.technologies || []),
    ];
    const uniqueSkills = Array.from(new Set(allSkills));

    // 3. Categorize skills using AI
    const categorizedSkills = await this.aiService.categorizeSkills(
      uniqueSkills
    );

    // 4. Generate professional summary
    const summary = await this.aiService.generateProfessionalSummary(
      `${linkedinProfile.firstName} ${linkedinProfile.lastName}`,
      linkedinProfile.headline,
      linkedinProfile.experience,
      uniqueSkills,
      githubAnalysis?.topProjects || []
    );

    // 5. Optimize experience descriptions
    const experience = await Promise.all(
      linkedinProfile.experience.map(async (exp) => {
        const optimizedDescription =
          await this.aiService.optimizeExperienceDescription(
            exp.title,
            exp.company,
            exp.description,
            exp.skills || []
          );

        // Split into bullet points
        const bullets = optimizedDescription
          .split('\n')
          .filter((line) => line.trim().startsWith('•') || line.trim().startsWith('-'))
          .map((line) => line.replace(/^[•\-]\s*/, '').trim())
          .filter(Boolean);

        return {
          title: exp.title,
          company: exp.company,
          location: exp.location,
          startDate: exp.startDate,
          endDate: exp.endDate,
          current: exp.current,
          description: exp.description,
          bullets: bullets.length > 0 ? bullets : [exp.description],
        };
      })
    );

    // 6. Enhance GitHub projects
    const projects = await Promise.all(
      (githubAnalysis?.topProjects.slice(0, 4) || []).map(async (project) => {
        const enhancedDescription =
          await this.aiService.enhanceProjectDescription(
            project.name,
            project.description,
            project.technologies
          );

        return {
          name: project.name,
          description: enhancedDescription,
          technologies: project.technologies.slice(0, 5),
          url: project.url,
        };
      })
    );

    // 7. Format education
    const education = linkedinProfile.education.map((edu) => ({
      school: edu.school,
      degree: edu.degree,
      field: edu.field,
      startDate: edu.startDate,
      endDate: edu.endDate,
      grade: edu.grade,
    }));

    // 8. Format certifications
    const certifications = linkedinProfile.certifications?.map((cert) => ({
      name: cert.name,
      issuer: cert.issuer,
      date: cert.date,
    }));

    return {
      personalInfo,
      summary,
      experience,
      education,
      skills: categorizedSkills,
      projects,
      certifications,
    };
  }

  async regenerateSection(
    sectionType: 'summary' | 'experience' | 'project',
    data: any,
    context: any
  ): Promise<string> {
    switch (sectionType) {
      case 'summary':
        return this.aiService.generateProfessionalSummary(
          context.name,
          context.headline,
          context.experience,
          context.skills,
          context.projects
        );

      case 'experience':
        return this.aiService.optimizeExperienceDescription(
          data.title,
          data.company,
          data.description,
          data.skills || []
        );

      case 'project':
        return this.aiService.enhanceProjectDescription(
          data.name,
          data.description,
          data.technologies
        );

      default:
        throw new Error(`Unknown section type: ${sectionType}`);
    }
  }
}
