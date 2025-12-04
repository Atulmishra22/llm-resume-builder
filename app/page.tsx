'use client';

import { useState } from 'react';
import { Github, FileText, Sparkles, Download, Loader2, Upload } from 'lucide-react';

interface FormData {
  githubUsername: string;
  linkedinData: string;
}

export default function Home() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    githubUsername: '',
    linkedinData: '',
  });
  const [resumeData, setResumeData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [uploadMethod, setUploadMethod] = useState<'pdf' | 'json' | 'form'>('pdf');
  const [pdfUploaded, setPdfUploaded] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [rateLimit, setRateLimit] = useState<{remaining: number; limit: number} | null>(null);

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const handlePDFUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError('');
    setPdfUploaded(false);
    setUploadedFileName(file.name);

    try {
      const formDataObj = new FormData();
      formDataObj.append('file', file);

      const response = await fetch('/api/parse-linkedin-pdf', {
        method: 'POST',
        body: formDataObj,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to parse PDF');
      }

      const parsedData = await response.json();
      setFormData((prev) => ({
        ...prev,
        linkedinData: JSON.stringify(parsedData, null, 2),
      }));
      setPdfUploaded(true);
      setError('');
    } catch (err: any) {
      setError('PDF parsing failed: ' + err.message);
      setPdfUploaded(false);
      setUploadedFileName('');
    } finally {
      setLoading(false);
    }
  };

  const generateResume = async () => {
    setLoading(true);
    setError('');

    try {
      let linkedinDataParsed;
      try {
        linkedinDataParsed = JSON.parse(formData.linkedinData);
      } catch {
        throw new Error('Invalid LinkedIn data format. Please upload a PDF or enter valid JSON.');
      }

      const response = await fetch('/api/generate-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          linkedinData: linkedinDataParsed,
          githubUsername: formData.githubUsername || undefined,
        }),
      });

      // Update rate limit info from headers
      const remaining = response.headers.get('X-RateLimit-Remaining');
      const limit = response.headers.get('X-RateLimit-Limit');
      if (remaining && limit) {
        setRateLimit({ remaining: parseInt(remaining), limit: parseInt(limit) });
      }

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate resume');
      }

      const data = await response.json();
      setResumeData(data);
      setStep(2);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const downloadResume = async () => {
    setLoading(true);
    try {
      const { DocumentGeneratorService } = await import(
        '@/lib/services/document-generator.service'
      );
      const docService = new DocumentGeneratorService();
      const blob = await docService.generateResumeDocument(resumeData);
      docService.downloadDocument(
        blob,
        `${resumeData.personalInfo.firstName}_${resumeData.personalInfo.lastName}_Resume.docx`
      );
    } catch (err: any) {
      setError('Failed to generate document: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ATS Resume Builder
              </h1>
              <p className="text-gray-600 text-sm">
                AI-Powered Professional Resume Generator
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Rate Limit Indicator */}
        {rateLimit && (
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">
                  Remaining Resume Generations: {rateLimit.remaining} / {rateLimit.limit}
                </span>
              </div>
              {rateLimit.remaining <= 2 && (
                <span className="text-xs text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
                  {rateLimit.remaining === 0 ? 'Limit reached' : 'Running low'}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-4">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                    step >= s
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'border-gray-300 text-gray-400'
                  }`}
                >
                  {s}
                </div>
                {s < 2 && (
                  <div
                    className={`w-32 h-1 mx-2 transition-all ${
                      step > s ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-48 mt-3">
            <span className="text-sm font-medium text-gray-700">Upload Data</span>
            <span className="text-sm font-medium text-gray-700">Download Resume</span>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        {/* Step 1: Upload LinkedIn Data */}
        {step === 1 && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Upload Your LinkedIn Profile
              </h2>
              <p className="text-gray-600">
                Choose how you want to provide your profile information
              </p>
            </div>

            <div className="space-y-6">
              {/* Method Selection */}
              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => setUploadMethod('pdf')}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                    uploadMethod === 'pdf'
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <Upload className="w-5 h-5 mx-auto mb-1" />
                  <div className="text-sm font-semibold">Upload PDF</div>
                  <div className="text-xs text-gray-500">Easiest method</div>
                </button>
                <button
                  onClick={() => setUploadMethod('json')}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 transition-all ${
                    uploadMethod === 'json'
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <FileText className="w-5 h-5 mx-auto mb-1" />
                  <div className="text-sm font-semibold">Paste JSON</div>
                  <div className="text-xs text-gray-500">For advanced users</div>
                </button>
              </div>

              {/* PDF Upload */}
              {uploadMethod === 'pdf' && (
                <div>
                  <div className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                    pdfUploaded ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-blue-500'
                  }`}>
                    {pdfUploaded ? (
                      <>
                        <div className="w-12 h-12 mx-auto mb-4 bg-green-500 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <h3 className="text-lg font-semibold mb-2 text-green-700">PDF Uploaded Successfully!</h3>
                        <p className="text-green-600 mb-4">{uploadedFileName}</p>
                        <button
                          onClick={() => {
                            setPdfUploaded(false);
                            setUploadedFileName('');
                            setFormData(prev => ({ ...prev, linkedinData: '' }));
                          }}
                          className="text-blue-600 hover:text-blue-700 font-semibold"
                        >
                          Upload Different File
                        </button>
                      </>
                    ) : (
                      <>
                        <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                        <h3 className="text-lg font-semibold mb-2">Upload LinkedIn PDF</h3>
                        <p className="text-gray-600 mb-4">
                          Export your LinkedIn profile as PDF and upload it here
                        </p>
                        <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4 mb-4 text-left text-sm">
                          <p className="font-semibold text-yellow-900 mb-2">⚠️ PDF Upload Limitation:</p>
                          <p className="text-yellow-800 mb-3">
                            LinkedIn PDFs contain limited information. For best results, use the JSON export option instead.
                          </p>
                          <p className="font-semibold text-yellow-900 mb-2">To export LinkedIn data as JSON:</p>
                          <ol className="list-decimal list-inside space-y-1 text-yellow-800">
                            <li>Go to Settings & Privacy → Data Privacy</li>
                            <li>Click "Get a copy of your data"</li>
                            <li>Select "Want something in particular? Select the data files you're most interested in."</li>
                            <li>Check "Profile" and download</li>
                            <li>Upload the Profile.json file here</li>
                          </ol>
                        </div>
                        <input
                          type="file"
                          accept=".pdf,.json,.txt"
                          onChange={handlePDFUpload}
                          className="hidden"
                          id="pdf-upload"
                          disabled={loading}
                        />
                        <label
                          htmlFor="pdf-upload"
                          className={`inline-block bg-blue-600 text-white py-2 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-all ${
                            loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                          }`}
                        >
                          {loading ? (
                            <span className="flex items-center gap-2">
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Processing file...
                            </span>
                          ) : (
                            'Choose File (PDF/JSON/TXT)'
                          )}
                        </label>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* JSON Input */}
              {uploadMethod === 'json' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Profile Data (JSON format)
                  </label>
                  <textarea
                    value={formData.linkedinData}
                    onChange={(e) =>
                      handleInputChange('linkedinData', e.target.value)
                    }
                    rows={12}
                    placeholder={`Paste JSON data:
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "headline": "Senior Software Engineer",
  "summary": "Experienced developer...",
  "experience": [...],
  "education": [...],
  "skills": ["JavaScript", "Python", "React"]
}`}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none font-mono text-sm transition-all text-gray-900 bg-white"
                  />
                </div>
              )}

              {/* GitHub Username */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GitHub Username (Optional)
                </label>
                <div className="relative">
                  <Github className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.githubUsername}
                    onChange={(e) =>
                      handleInputChange('githubUsername', e.target.value)
                    }
                    placeholder="octocat"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900 bg-white"
                  />
                </div>
                <p className="mt-1 text-sm text-gray-500">
                  Add your GitHub projects to your resume
                </p>
              </div>

              <button
                onClick={generateResume}
                disabled={!formData.linkedinData || loading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating Resume...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate ATS Resume
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Preview & Download */}
        {step === 2 && resumeData && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Your ATS-Optimized Resume
                  </h2>
                  <p className="text-gray-600">
                    Review and download your professional resume
                  </p>
                </div>
                <button
                  onClick={downloadResume}
                  disabled={loading}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                      Download DOCX
                    </>
                  )}
                </button>
              </div>

              {/* Resume Preview */}
              <div className="border rounded-lg p-8 bg-gray-50">
                {/* Header */}
                <div className="text-center mb-6 pb-6 border-b-2 border-gray-300">
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">
                    {resumeData.personalInfo.firstName}{' '}
                    {resumeData.personalInfo.lastName}
                  </h1>
                  <p className="text-gray-600">
                    {resumeData.personalInfo.email}
                    {resumeData.personalInfo.phone &&
                      ` | ${resumeData.personalInfo.phone}`}
                    {resumeData.personalInfo.location &&
                      ` | ${resumeData.personalInfo.location}`}
                    {resumeData.personalInfo.github &&
                      ` | ${resumeData.personalInfo.github}`}
                  </p>
                </div>

                {/* Summary */}
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-2 pb-1 border-b border-gray-300">
                    PROFESSIONAL SUMMARY
                  </h2>
                  <p className="text-gray-700">{resumeData.summary}</p>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-2 pb-1 border-b border-gray-300">
                    TECHNICAL SKILLS
                  </h2>
                  {resumeData.skills.languages.length > 0 && (
                    <p className="mb-2">
                      <strong>Programming Languages:</strong>{' '}
                      {resumeData.skills.languages.join(', ')}
                    </p>
                  )}
                  {resumeData.skills.technical.length > 0 && (
                    <p className="mb-2">
                      <strong>Technical Skills:</strong>{' '}
                      {resumeData.skills.technical.join(', ')}
                    </p>
                  )}
                  {resumeData.skills.tools.length > 0 && (
                    <p>
                      <strong>Tools & Frameworks:</strong>{' '}
                      {resumeData.skills.tools.join(', ')}
                    </p>
                  )}
                </div>

                {/* Experience */}
                {resumeData.experience.length > 0 && (
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b border-gray-300">
                      PROFESSIONAL EXPERIENCE
                    </h2>
                    {resumeData.experience.map((exp: any, idx: number) => (
                      <div key={idx} className="mb-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-bold text-gray-900">
                              {exp.title} | {exp.company}
                            </h3>
                            <p className="text-sm text-gray-600 italic">
                              {exp.startDate} -{' '}
                              {exp.current ? 'Present' : exp.endDate}
                              {exp.location && ` | ${exp.location}`}
                            </p>
                          </div>
                        </div>
                        <ul className="list-disc list-inside mt-2 space-y-1">
                          {exp.bullets.map((bullet: string, bidx: number) => (
                            <li key={bidx} className="text-gray-700">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {/* Projects */}
                {resumeData.projects.length > 0 && (
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b border-gray-300">
                      PROJECTS
                    </h2>
                    {resumeData.projects.map((project: any, idx: number) => (
                      <div key={idx} className="mb-3">
                        <h3 className="font-bold text-gray-900">
                          {project.name}
                          {project.technologies.length > 0 &&
                            ` | ${project.technologies.join(', ')}`}
                        </h3>
                        <p className="text-gray-700">{project.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Education */}
                {resumeData.education.length > 0 && (
                  <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-3 pb-1 border-b border-gray-300">
                      EDUCATION
                    </h2>
                    {resumeData.education.map((edu: any, idx: number) => (
                      <div key={idx} className="mb-3">
                        <h3 className="font-bold text-gray-900">{edu.school}</h3>
                        <p className="text-gray-700">
                          {edu.degree} in {edu.field}
                          {edu.grade && ` | GPA: ${edu.grade}`}
                        </p>
                        <p className="text-sm text-gray-600 italic">
                          {edu.startDate} - {edu.endDate || 'Present'}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 flex gap-4">
                <button
                  onClick={() => {
                    setStep(1);
                    setResumeData(null);
                  }}
                  className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-200 transition-all"
                >
                  Create New Resume
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            Built with Next.js, Tailwind CSS, and AI • ATS-Optimized Resume Builder
          </p>
        </div>
      </footer>
    </div>
  );
}
