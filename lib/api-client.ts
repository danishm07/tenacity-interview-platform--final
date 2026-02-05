import type {
  StudentInfo,
  ParsedResume,
  SkillTrack,
  GenerateQuestionsResponse,
  FollowUpRequest,
  FollowUpResponse,
  ScoreInterviewRequest,
  ScoreInterviewResponse,
  SkillAssessmentQuestion,
  Submission,
} from '@/types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

class APIClient {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`

    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    }

    try {
      const response = await fetch(url, config)

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: response.statusText }))
        throw new Error(error.message || `HTTP ${response.status}: ${response.statusText}`)
      }

      return await response.json()
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error)
      throw error
    }
  }

  // Submit student info
  async submitStudentInfo(data: StudentInfo): Promise<{ submission_id: string }> {
    return this.request('/api/submit/info', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Upload resume
  async uploadResume(
    submissionId: string,
    file: File,
    onProgress?: (progress: number) => void
  ): Promise<{ resume_path: string; parsed_data: ParsedResume }> {
    const formData = new FormData()
    formData.append('submission_id', submissionId)
    formData.append('file', file)

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest()

      // Track upload progress
      if (onProgress) {
        xhr.upload.addEventListener('progress', (event) => {
          if (event.lengthComputable) {
            const progress = (event.loaded / event.total) * 100
            onProgress(progress)
          }
        })
      }

      xhr.addEventListener('load', () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const response = JSON.parse(xhr.responseText)
            resolve(response)
          } catch (error) {
            reject(new Error('Failed to parse response'))
          }
        } else {
          reject(new Error(`Upload failed: ${xhr.statusText}`))
        }
      })

      xhr.addEventListener('error', () => {
        reject(new Error('Upload failed'))
      })

      xhr.open('POST', `${API_BASE_URL}/api/submit/resume`)
      xhr.send(formData)
    })
  }

  // Generate personalized interview questions
  async generateQuestions(
    submissionId: string,
    skillTrack: SkillTrack
  ): Promise<GenerateQuestionsResponse> {
    return this.request('/api/interview/generate', {
      method: 'POST',
      body: JSON.stringify({ submission_id: submissionId, skill_track: skillTrack }),
    })
  }

  // Generate follow-up question
  async generateFollowUp(data: FollowUpRequest): Promise<FollowUpResponse> {
    return this.request('/api/interview/follow-up', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Submit interview responses
  async submitInterview(
    submissionId: string,
    responses: any[]
  ): Promise<{ success: boolean }> {
    return this.request('/api/submit/interview', {
      method: 'POST',
      body: JSON.stringify({ submission_id: submissionId, responses }),
    })
  }

  // Upload video
  async uploadVideo(
    submissionId: string,
    videoBlob: Blob,
    onProgress?: (progress: number) => void
  ): Promise<{ video_path: string }> {
    const formData = new FormData()
    formData.append('submission_id', submissionId)
    formData.append('video_blob', videoBlob, 'interview.webm')

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest()

      if (onProgress) {
        xhr.upload.addEventListener('progress', (event) => {
          if (event.lengthComputable) {
            const progress = (event.loaded / event.total) * 100
            onProgress(progress)
          }
        })
      }

      xhr.addEventListener('load', () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const response = JSON.parse(xhr.responseText)
            resolve(response)
          } catch (error) {
            reject(new Error('Failed to parse response'))
          }
        } else {
          reject(new Error(`Upload failed: ${xhr.statusText}`))
        }
      })

      xhr.addEventListener('error', () => {
        reject(new Error('Video upload failed'))
      })

      xhr.open('POST', `${API_BASE_URL}/api/submit/video`)
      xhr.send(formData)
    })
  }

  // Score interview
  async scoreInterview(submissionId: string): Promise<ScoreInterviewResponse> {
    return this.request('/api/interview/score', {
      method: 'POST',
      body: JSON.stringify({ submission_id: submissionId }),
    })
  }

  // Submit skill assessment
  async submitAssessment(
    submissionId: string,
    responses: any[]
  ): Promise<{ success: boolean }> {
    return this.request('/api/submit/assessment', {
      method: 'POST',
      body: JSON.stringify({ submission_id: submissionId, responses }),
    })
  }

  // Complete submission
  async completeSubmission(submissionId: string): Promise<{ success: boolean; submission: Submission }> {
    return this.request('/api/submit/complete', {
      method: 'POST',
      body: JSON.stringify({ submission_id: submissionId }),
    })
  }

  // Admin: Get all submissions
  async getSubmissions(params?: {
    status?: string
    skill_track?: string
    sort?: string
    page?: number
    per_page?: number
  }): Promise<{ submissions: Submission[]; total: number; page: number; per_page: number }> {
    const queryParams = new URLSearchParams()
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString())
        }
      })
    }
    
    const url = `/api/admin/submissions${queryParams.toString() ? `?${queryParams}` : ''}`
    return this.request(url)
  }

  // Admin: Get single submission
  async getSubmission(id: string): Promise<Submission> {
    return this.request(`/api/admin/submission/${id}`)
  }

  // Admin: Update submission status
  async updateSubmissionStatus(
    id: string,
    status: 'pending' | 'reviewed' | 'accepted' | 'rejected'
  ): Promise<{ success: boolean }> {
    return this.request(`/api/admin/submission/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    })
  }

  // Admin: Download resume
  getResumeDownloadUrl(id: string): string {
    return `${API_BASE_URL}/api/admin/download/resume/${id}`
  }

  // Admin: Download video
  getVideoDownloadUrl(id: string): string {
    return `${API_BASE_URL}/api/admin/download/video/${id}`
  }

  // Admin: Export CSV
  getExportCsvUrl(): string {
    return `${API_BASE_URL}/api/admin/export/csv`
  }
}

export const apiClient = new APIClient()
