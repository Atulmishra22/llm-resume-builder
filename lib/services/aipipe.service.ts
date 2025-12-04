import axios from 'axios';

export interface AIPipeConfig {
  apiKey: string;
  baseUrl?: string;
  model?: string;
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export class AIPipeService {
  private apiKey: string;
  private baseUrl: string;
  private model: string;

  constructor(config: AIPipeConfig) {
    this.apiKey = config.apiKey;
    this.baseUrl = config.baseUrl || 'https://aipipe.org/openrouter/v1';
    this.model = config.model || 'openai/gpt-4o-mini';
  }

  async chat(messages: ChatMessage[]): Promise<string> {
    try {
      const response = await axios.post(
        `${this.baseUrl}/chat/completions`,
        {
          model: this.model,
          messages,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${this.apiKey}`,
          },
        }
      );

      return response.data.choices[0].message.content;
    } catch (error: any) {
      if (error.response) {
        throw new Error(
          `AIPipe API Error: ${error.response.status} - ${error.response.data.error?.message || 'Unknown error'}`
        );
      }
      throw new Error(`Failed to communicate with AIPipe: ${error.message}`);
    }
  }

  async generateResumeContent(
    prompt: string,
    context: Record<string, any>
  ): Promise<string> {
    const systemPrompt = `You are an expert ATS (Applicant Tracking System) resume writer and career consultant. 
Your task is to create professional, ATS-friendly resume content that:
1. Uses industry-standard keywords and formatting
2. Highlights achievements with quantifiable results
3. Uses strong action verbs
4. Is optimized for ATS scanning
5. Follows best practices for modern resume writing
6. Is concise, clear, and impactful

Always format the response in a structured JSON format that can be easily parsed.`;

    const userPrompt = `${prompt}

Context:
${JSON.stringify(context, null, 2)}

Generate professional, ATS-optimized content based on the above information.`;

    const messages: ChatMessage[] = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ];

    return this.chat(messages);
  }

  async optimizeExperienceDescription(
    title: string,
    company: string,
    description: string,
    skills: string[]
  ): Promise<string> {
    const prompt = `Optimize the following job experience description to be ATS-friendly and impactful:

Job Title: ${title}
Company: ${company}
Current Description: ${description}
Relevant Skills: ${skills.join(', ')}

Create 3-5 bullet points that:
- Start with strong action verbs
- Include quantifiable achievements where possible
- Incorporate relevant keywords naturally
- Are concise (1-2 lines each)
- Follow ATS best practices

IMPORTANT: Return ONLY the bullet points as plain text, each starting with a bullet (•). Do NOT wrap in JSON.`;

    const response = await this.generateResumeContent(prompt, {});
    return this.extractTextFromResponse(response);
  }

  async generateProfessionalSummary(
    name: string,
    headline: string,
    experience: any[],
    skills: string[],
    githubProjects: any[]
  ): Promise<string> {
    const prompt = `Create a compelling professional summary for:

Name: ${name}
Current Role/Headline: ${headline}
Years of Experience: ${experience.length > 0 ? 'Multiple roles' : 'Entry level'}
Key Skills: ${skills.slice(0, 10).join(', ')}
Notable Projects: ${githubProjects.map((p) => p.name).join(', ')}

Create a 3-4 sentence professional summary that:
- Highlights key strengths and expertise
- Includes relevant keywords for ATS
- Shows career progression and achievements
- Is engaging and professional
- Is written in third person without pronouns

IMPORTANT: Return ONLY the plain text summary. Do NOT wrap it in JSON or any other format.`;

    const response = await this.generateResumeContent(prompt, {
      experience,
      skills,
      githubProjects,
    });
    
    return this.extractTextFromResponse(response);
  }

  async categorizeSkills(skills: string[]): Promise<{
    technical: string[];
    tools: string[];
    soft: string[];
    languages: string[];
  }> {
    const prompt = `Categorize the following skills into: Technical Skills, Tools & Frameworks, Soft Skills, and Programming Languages.

Skills: ${skills.join(', ')}

Return a JSON object with keys: technical, tools, soft, languages (all arrays of strings).
Only return the JSON, no additional text.`;

    const response = await this.generateResumeContent(prompt, {});
    
    try {
      // Extract JSON from response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (error) {
      console.error('Failed to parse skill categorization:', error);
    }

    // Fallback: simple categorization
    return {
      technical: skills.filter((s) =>
        /react|node|python|java|typescript|javascript|database|api/i.test(s)
      ),
      tools: skills.filter((s) =>
        /git|docker|aws|azure|jenkins|kubernetes/i.test(s)
      ),
      soft: skills.filter((s) =>
        /leadership|communication|teamwork|problem/i.test(s)
      ),
      languages: skills.filter((s) =>
        /^(python|java|javascript|typescript|c\+\+|c#|ruby|go|rust|php|swift|kotlin)$/i.test(
          s
        )
      ),
    };
  }

  async enhanceProjectDescription(
    projectName: string,
    description: string,
    technologies: string[]
  ): Promise<string> {
    const prompt = `Enhance this GitHub project description for a resume:

Project: ${projectName}
Description: ${description}
Technologies: ${technologies.join(', ')}

Create a 1-2 sentence professional description that:
- Highlights the project's purpose and impact
- Mentions key technologies
- Is professional and concise
- Uses strong action verbs

IMPORTANT: Return ONLY the plain text description. Do NOT wrap it in JSON or any other format.`;

    const response = await this.generateResumeContent(prompt, {});
    return this.extractTextFromResponse(response);
  }

  private extractTextFromResponse(response: string): string {
    // Try to extract from JSON if wrapped
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        // Try common keys
        return parsed.professional_summary || 
               parsed.summary || 
               parsed.description || 
               parsed.enhanced_description || 
               parsed.project_description || 
               parsed.text || 
               response;
      }
    } catch (e) {
      // Not JSON, continue
    }
    
    // Remove markdown code blocks
    let cleaned = response.replace(/```json\s*/g, '').replace(/```\s*/g, '');
    
    // Remove extra whitespace
    cleaned = cleaned.trim();
    
    return cleaned;
  }
}
