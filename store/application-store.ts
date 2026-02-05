import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  StudentInfo,
  SkillTrack,
  ParsedResume,
  Question,
  InterviewResponse,
  SkillAssessmentResponse,
} from '@/types'

interface ApplicationStore {
  // Current step in the flow
  currentStep: number
  setCurrentStep: (step: number) => void

  // Student info
  studentInfo: StudentInfo | null
  setStudentInfo: (info: StudentInfo) => void

  // Resume
  resumePath: string | null
  resumeData: ParsedResume | null
  setResumeData: (path: string, data: ParsedResume) => void

  // Skill track
  skillTrack: SkillTrack | null
  setSkillTrack: (track: SkillTrack) => void

  // Interview questions
  questions: Question[]
  setQuestions: (questions: Question[]) => void
  currentQuestionIndex: number
  setCurrentQuestionIndex: (index: number) => void
  getCurrentQuestion: () => Question | null
  nextQuestion: () => void
  previousQuestion: () => void

  // Interview responses
  responses: InterviewResponse[]
  addResponse: (response: InterviewResponse) => void
  updateResponse: (questionId: string, updates: Partial<InterviewResponse>) => void

  // Video recording
  videoBlob: Blob | null
  setVideoBlob: (blob: Blob) => void

  // Skill assessment
  assessmentResponses: SkillAssessmentResponse[]
  setAssessmentResponse: (questionIndex: number, answer: string, question: string) => void

  // Submission
  submissionId: string | null
  setSubmissionId: (id: string) => void

  // Reset
  reset: () => void
}

const initialState = {
  currentStep: 0,
  studentInfo: null,
  resumePath: null,
  resumeData: null,
  skillTrack: null,
  questions: [],
  currentQuestionIndex: 0,
  responses: [],
  videoBlob: null,
  assessmentResponses: [],
  submissionId: null,
}

export const useApplicationStore = create<ApplicationStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      setCurrentStep: (step) => set({ currentStep: step }),

      setStudentInfo: (info) => set({ studentInfo: info }),

      setResumeData: (path, data) =>
        set({ resumePath: path, resumeData: data }),

      setSkillTrack: (track) => set({ skillTrack: track }),

      setQuestions: (questions) => set({ questions }),

      setCurrentQuestionIndex: (index) => set({ currentQuestionIndex: index }),

      getCurrentQuestion: () => {
        const { questions, currentQuestionIndex } = get()
        return questions[currentQuestionIndex] || null
      },

      nextQuestion: () =>
        set((state) => ({
          currentQuestionIndex: Math.min(
            state.currentQuestionIndex + 1,
            state.questions.length - 1
          ),
        })),

      previousQuestion: () =>
        set((state) => ({
          currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0),
        })),

      addResponse: (response) =>
        set((state) => ({
          responses: [...state.responses, response],
        })),

      updateResponse: (questionId, updates) =>
        set((state) => ({
          responses: state.responses.map((r) =>
            r.questionId === questionId ? { ...r, ...updates } : r
          ),
        })),

      setVideoBlob: (blob) => set({ videoBlob: blob }),

      setAssessmentResponse: (questionIndex, answer, question) =>
        set((state) => {
          const newResponses = [...state.assessmentResponses]
          newResponses[questionIndex] = { question, answer }
          return { assessmentResponses: newResponses }
        }),

      setSubmissionId: (id) => set({ submissionId: id }),

      reset: () => set(initialState),
    }),
    {
      name: 'tenacity-application-storage',
      // Don't persist video blob (too large)
      partialize: (state) => ({
        ...state,
        videoBlob: null,
      }),
    }
  )
)
