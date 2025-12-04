import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  UnderlineType,
  BorderStyle,
} from 'docx';
import { ResumeData } from './resume-generator.service';

export class DocumentGeneratorService {
  async generateResumeDocument(resumeData: ResumeData): Promise<Blob> {
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: [
            // Header - Name
            new Paragraph({
              text: `${resumeData.personalInfo.firstName} ${resumeData.personalInfo.lastName}`,
              heading: HeadingLevel.TITLE,
              alignment: AlignmentType.CENTER,
              spacing: { after: 100 },
            }),

            // Contact Information
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { after: 200 },
              children: [
                new TextRun({
                  text: resumeData.personalInfo.email,
                  size: 20,
                  color: '000000',
                }),
                ...(resumeData.personalInfo.phone
                  ? [
                      new TextRun({ text: ' | ', size: 20, color: '000000' }),
                      new TextRun({
                        text: resumeData.personalInfo.phone,
                        size: 20,
                        color: '000000',
                      }),
                    ]
                  : []),
                ...(resumeData.personalInfo.location
                  ? [
                      new TextRun({ text: ' | ', size: 20, color: '000000' }),
                      new TextRun({
                        text: resumeData.personalInfo.location,
                        size: 20,
                        color: '000000',
                      }),
                    ]
                  : []),
                ...(resumeData.personalInfo.github
                  ? [
                      new TextRun({ text: ' | ', size: 20, color: '000000' }),
                      new TextRun({
                        text: resumeData.personalInfo.github.replace(
                          'https://github.com/',
                          'github.com/'
                        ),
                        size: 20,
                        color: '000000',
                      }),
                    ]
                  : []),
              ],
            }),

            // Professional Summary
            this.createSectionHeader('PROFESSIONAL SUMMARY'),
            new Paragraph({
              spacing: { after: 200 },
              alignment: AlignmentType.JUSTIFIED,
              children: [
                new TextRun({
                  text: resumeData.summary,
                  color: '000000',
                  size: 22,
                }),
              ],
            }),

            // Technical Skills
            this.createSectionHeader('TECHNICAL SKILLS'),
            ...this.createSkillsSection(resumeData.skills),

            // Professional Experience
            this.createSectionHeader('PROFESSIONAL EXPERIENCE'),
            ...this.createExperienceSection(resumeData.experience),

            // Projects
            ...(resumeData.projects.length > 0
              ? [
                  this.createSectionHeader('PROJECTS'),
                  ...this.createProjectsSection(resumeData.projects),
                ]
              : []),

            // Education
            this.createSectionHeader('EDUCATION'),
            ...this.createEducationSection(resumeData.education),

            // Certifications
            ...(resumeData.certifications && resumeData.certifications.length > 0
              ? [
                  this.createSectionHeader('CERTIFICATIONS'),
                  ...this.createCertificationsSection(
                    resumeData.certifications
                  ),
                ]
              : []),
          ],
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    return blob;
  }

  private createSectionHeader(text: string): Paragraph {
    return new Paragraph({
      text,
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 200, after: 100 },
      border: {
        bottom: {
          color: '000000',
          space: 1,
          style: BorderStyle.SINGLE,
          size: 6,
        },
      },
    });
  }

  private createSkillsSection(skills: ResumeData['skills']): Paragraph[] {
    const paragraphs: Paragraph[] = [];

    if (skills.languages.length > 0) {
      paragraphs.push(
        new Paragraph({
          spacing: { after: 100 },
          children: [
            new TextRun({
              text: 'Programming Languages: ',
              bold: true,
              color: '000000',
              size: 22,
            }),
            new TextRun({
              text: skills.languages.join(', '),
              color: '000000',
              size: 22,
            }),
          ],
        })
      );
    }

    if (skills.technical.length > 0) {
      paragraphs.push(
        new Paragraph({
          spacing: { after: 100 },
          children: [
            new TextRun({
              text: 'Technical Skills: ',
              bold: true,
              color: '000000',
              size: 22,
            }),
            new TextRun({
              text: skills.technical.join(', '),
              color: '000000',
              size: 22,
            }),
          ],
        })
      );
    }

    if (skills.tools.length > 0) {
      paragraphs.push(
        new Paragraph({
          spacing: { after: 200 },
          children: [
            new TextRun({
              text: 'Tools & Frameworks: ',
              bold: true,
              color: '000000',
              size: 22,
            }),
            new TextRun({
              text: skills.tools.join(', '),
              color: '000000',
              size: 22,
            }),
          ],
        })
      );
    }

    return paragraphs;
  }

  private createExperienceSection(
    experience: ResumeData['experience']
  ): Paragraph[] {
    const paragraphs: Paragraph[] = [];

    experience.forEach((exp, index) => {
      // Job title and company
      paragraphs.push(
        new Paragraph({
          spacing: { before: index > 0 ? 150 : 0, after: 50 },
          children: [
            new TextRun({
              text: exp.title,
              bold: true,
              size: 22,
              color: '000000',
            }),
            new TextRun({
              text: ` | ${exp.company}`,
              size: 22,
              color: '000000',
            }),
          ],
        })
      );

      // Date and location
      paragraphs.push(
        new Paragraph({
          spacing: { after: 100 },
          children: [
            new TextRun({
              text: `${exp.startDate} - ${exp.current ? 'Present' : exp.endDate || 'Present'}`,
              italics: true,
              size: 20,
              color: '000000',
            }),
            ...(exp.location
              ? [
                  new TextRun({
                    text: ` | ${exp.location}`,
                    italics: true,
                    size: 20,
                    color: '000000',
                  }),
                ]
              : []),
          ],
        })
      );

      // Bullet points
      exp.bullets.forEach((bullet) => {
        paragraphs.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 50 },
            children: [
              new TextRun({
                text: bullet,
                color: '000000',
                size: 22,
              }),
            ],
          })
        );
      });
    });

    paragraphs.push(
      new Paragraph({
        text: '',
        spacing: { after: 100 },
      })
    );

    return paragraphs;
  }

  private createProjectsSection(
    projects: ResumeData['projects']
  ): Paragraph[] {
    const paragraphs: Paragraph[] = [];

    projects.forEach((project, index) => {
      // Project name
      paragraphs.push(
        new Paragraph({
          spacing: { before: index > 0 ? 150 : 0, after: 50 },
          children: [
            new TextRun({
              text: project.name,
              bold: true,
              size: 22,
              color: '000000',
            }),
            ...(project.technologies.length > 0
              ? [
                  new TextRun({
                    text: ` | ${project.technologies.join(', ')}`,
                    size: 20,
                    italics: true,
                    color: '000000',
                  }),
                ]
              : []),
          ],
        })
      );

      // Description
      paragraphs.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 100 },
          children: [
            new TextRun({
              text: project.description,
              color: '000000',
              size: 22,
            }),
          ],
        })
      );
    });

    paragraphs.push(
      new Paragraph({
        text: '',
        spacing: { after: 100 },
      })
    );

    return paragraphs;
  }

  private createEducationSection(
    education: ResumeData['education']
  ): Paragraph[] {
    const paragraphs: Paragraph[] = [];

    education.forEach((edu, index) => {
      // School name
      paragraphs.push(
        new Paragraph({
          spacing: { before: index > 0 ? 150 : 0, after: 50 },
          children: [
            new TextRun({
              text: edu.school,
              bold: true,
              size: 22,
              color: '000000',
            }),
          ],
        })
      );

      // Degree
      paragraphs.push(
        new Paragraph({
          spacing: { after: 50 },
          children: [
            new TextRun({
              text: `${edu.degree} in ${edu.field}`,
              size: 20,
              color: '000000',
            }),
            ...(edu.grade
              ? [
                  new TextRun({
                    text: ` | GPA: ${edu.grade}`,
                    size: 20,
                    color: '000000',
                  }),
                ]
              : []),
          ],
        })
      );

      // Dates
      paragraphs.push(
        new Paragraph({
          spacing: { after: 100 },
          children: [
            new TextRun({
              text: `${edu.startDate} - ${edu.endDate || 'Present'}`,
              italics: true,
              size: 20,
              color: '000000',
            }),
          ],
        })
      );
    });

    return paragraphs;
  }

  private createCertificationsSection(
    certifications: NonNullable<ResumeData['certifications']>
  ): Paragraph[] {
    const paragraphs: Paragraph[] = [];

    certifications.forEach((cert) => {
      paragraphs.push(
        new Paragraph({
          spacing: { after: 100 },
          children: [
            new TextRun({
              text: cert.name,
              bold: true,
              color: '000000',
            }),
            new TextRun({
              text: ` | ${cert.issuer} | ${cert.date}`,
              color: '000000',
            }),
          ],
        })
      );
    });

    return paragraphs;
  }

  downloadDocument(blob: Blob, filename: string = 'resume.docx') {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }
}
