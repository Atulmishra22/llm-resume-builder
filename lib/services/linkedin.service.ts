// LinkedIn data parser/processor
// Note: LinkedIn scraping requires user to provide their data export or manual input
// due to LinkedIn's terms of service

export interface LinkedInExperience {
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  skills?: string[];
}

export interface LinkedInEducation {
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  grade?: string;
  activities?: string;
}

export interface LinkedInProfile {
  firstName: string;
  lastName: string;
  headline: string;
  summary: string;
  email: string;
  phone?: string;
  location?: string;
  website?: string;
  experience: LinkedInExperience[];
  education: LinkedInEducation[];
  skills: string[];
  certifications?: Array<{
    name: string;
    issuer: string;
    date: string;
    url?: string;
  }>;
  languages?: Array<{
    name: string;
    proficiency: string;
  }>;
}

export class LinkedInService {
  /**
   * Parse LinkedIn data from user-provided JSON export
   */
  parseLinkedInData(data: any): LinkedInProfile {
    return {
      firstName: data.firstName || '',
      lastName: data.lastName || '',
      headline: data.headline || '',
      summary: data.summary || data.about || '',
      email: data.email || '',
      phone: data.phone || data.phoneNumber || '',
      location: data.location || data.address || '',
      website: data.website || data.websites?.[0] || '',
      experience: this.parseExperience(data.experience || data.positions || []),
      education: this.parseEducation(data.education || []),
      skills: this.parseSkills(data.skills || []),
      certifications: this.parseCertifications(data.certifications || []),
      languages: this.parseLanguages(data.languages || []),
    };
  }

  private parseExperience(experienceData: any[]): LinkedInExperience[] {
    return experienceData.map((exp) => ({
      title: exp.title || exp.position || '',
      company: exp.company || exp.companyName || '',
      location: exp.location || '',
      startDate: this.formatDate(exp.startDate || exp.start),
      endDate: exp.endDate || exp.end ? this.formatDate(exp.endDate || exp.end) : undefined,
      current: exp.current || exp.isCurrent || false,
      description: exp.description || '',
      skills: exp.skills || [],
    }));
  }

  private parseEducation(educationData: any[]): LinkedInEducation[] {
    return educationData.map((edu) => ({
      school: edu.school || edu.schoolName || '',
      degree: edu.degree || edu.degreeName || '',
      field: edu.field || edu.fieldOfStudy || '',
      startDate: this.formatDate(edu.startDate || edu.start),
      endDate: edu.endDate || edu.end ? this.formatDate(edu.endDate || edu.end) : undefined,
      grade: edu.grade || edu.gpa || '',
      activities: edu.activities || '',
    }));
  }

  private parseSkills(skillsData: any[]): string[] {
    if (Array.isArray(skillsData)) {
      return skillsData.map((skill) =>
        typeof skill === 'string' ? skill : skill.name || skill.skill || ''
      ).filter(Boolean);
    }
    return [];
  }

  private parseCertifications(certData: any[]) {
    return certData.map((cert) => ({
      name: cert.name || cert.certificationName || '',
      issuer: cert.issuer || cert.authority || '',
      date: this.formatDate(cert.date || cert.timePeriod?.startDate),
      url: cert.url || cert.licenseUrl || '',
    }));
  }

  private parseLanguages(langData: any[]) {
    return langData.map((lang) => ({
      name: lang.name || lang.language || '',
      proficiency: lang.proficiency || lang.level || 'Professional',
    }));
  }

  private formatDate(date: any): string {
    if (!date) return '';
    
    // Handle various date formats
    if (typeof date === 'string') return date;
    
    if (date.year && date.month) {
      return `${date.month}/${date.year}`;
    }
    
    if (date.year) {
      return date.year.toString();
    }
    
    return '';
  }

  /**
   * Create a manual profile from form data
   */
  createManualProfile(formData: Partial<LinkedInProfile>): LinkedInProfile {
    return {
      firstName: formData.firstName || '',
      lastName: formData.lastName || '',
      headline: formData.headline || '',
      summary: formData.summary || '',
      email: formData.email || '',
      phone: formData.phone || '',
      location: formData.location || '',
      website: formData.website || '',
      experience: formData.experience || [],
      education: formData.education || [],
      skills: formData.skills || [],
      certifications: formData.certifications || [],
      languages: formData.languages || [],
    };
  }
}
