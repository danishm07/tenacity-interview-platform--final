// Student Information
export interface StudentInfo {
  name: string
  email: string
  phone: string
}

// Skill Tracks
export type SkillTrack =
  | 'business_analytics'
  | 'business_research'
  | 'graphic_design_marketing'
  | 'sales_outreach'
  | 'software_development'
  | 'ui_ux_design'

export const SKILL_TRACK_LABELS: Record<SkillTrack, string> = {
  business_analytics: 'Business Analytics',
  business_research: 'Business Research',
  graphic_design_marketing: 'Graphic Design / Digital Marketing',
  sales_outreach: 'Sales & Outreach',
  software_development: 'Software Development',
  ui_ux_design: 'UI/UX Design',
}

// Resume Data
export interface ParsedResume {
  name: string
  email: string
  education: Education[]
  experience: Experience[]
  projects: Project[]
  skills: string[]
  key_highlights: string[]
}

export interface Education {
  degree: string
  institution: string
  year: string
}

export interface Experience {
  title: string
  company: string
  description: string
}

export interface Project {
  name: string
  description: string
  technologies: string[]
}

// Interview Questions
export type QuestionCategory = 'generic' | 'resume' | 'skill'

export interface Question {
  id: string
  category: QuestionCategory
  text: string
  categoryLabel: string
  resumeReference?: string // For resume-specific questions
  skillArea?: string // For skill-specific questions
}

export interface FollowUpQuestion {
  question: string
  transcript: string
  duration: number
}

export interface InterviewResponse {
  questionId: string
  question: string
  transcript: string
  duration: number
  timestamp: Date
  followUp?: FollowUpQuestion
}

// Interview Scoring
export interface QuestionScore {
  questionId: string
  clarity: number
  depth: number
  relevance: number
  communication: number
  justification: string
  strengths: string[]
  concerns: string[]
}

export interface InterviewScores {
  overall_score: number
  dimension_scores: {
    clarity: number
    depth: number
    relevance: number
    communication: number
  }
  per_question_scores: QuestionScore[]
  summary: string
  key_strengths: string[]
  concerns: string[]
  recommendation: 'Strong Consider' | 'Consider' | 'Needs More Review'
  confidence_level: 'high' | 'medium' | 'low'
}

// Skill Assessment
export interface SkillAssessmentQuestion {
  id: string
  text: string
  type: 'long_text' | 'short_text'
  max_words?: number
}

export interface SkillAssessmentResponse {
  question: string
  answer: string
}

// Complete Submission
export interface Submission {
  id: string
  created_at: string
  updated_at: string
  
  // Student Info
  student_info: StudentInfo
  resume_path: string
  
  // Parsed Resume
  resume_data: ParsedResume
  
  // Interview
  skill_track: SkillTrack
  questions: Question[]
  responses: InterviewResponse[]
  interview_duration: number
  video_path?: string
  
  // Scoring
  scores?: InterviewScores
  
  // Skill Assessment
  skill_assessment_responses: SkillAssessmentResponse[]
  
  // Status
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected'
}

// API Request/Response types
export interface GenerateQuestionsRequest {
  resume_data: ParsedResume
  skill_track: SkillTrack
}

export interface GenerateQuestionsResponse {
  questions: Question[]
}

export interface FollowUpRequest {
  original_question: string
  answer_transcript: string
  category: string
}

export interface FollowUpResponse {
  follow_up_question: string
}

export interface ScoreInterviewRequest {
  questions: Question[]
  responses: InterviewResponse[]
}

export interface ScoreInterviewResponse {
  scores: InterviewScores
}

// Local Storage types for state persistence
export interface ApplicationState {
  currentStep: number
  studentInfo?: StudentInfo
  resumeFile?: File
  resumeData?: ParsedResume
  skillTrack?: SkillTrack
  questions?: Question[]
  currentQuestionIndex: number
  responses: InterviewResponse[]
  videoBlob?: Blob
  assessmentResponses: SkillAssessmentResponse[]
  submissionId?: string
}
