"use client"

import { useState } from "react"
import { TenacityLogo } from "@/components/tenacity-logo"
import { PageContainer } from "@/components/page-container"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowRight, Upload } from "lucide-react"
import { useRouter } from "next/navigation"
import { useApplicationStore } from "@/store/application-store"
import { apiClient } from "@/lib/api-client"
import { useToast } from "@/hooks/use-toast"

export default function StudentInfoPage() {
  const router = useRouter()
  const { toast } = useToast()
  const { setStudentInfo, setSubmissionId, setResumeData } = useApplicationStore()
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  })
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.type !== "application/pdf") {
        toast({
          title: "Invalid file type",
          description: "Please upload a PDF file",
          variant: "destructive",
        })
        return
      }
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload a file smaller than 5MB",
          variant: "destructive",
        })
        return
      }
      setResumeFile(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!resumeFile) {
      toast({
        title: "Resume required",
        description: "Please upload your resume",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      // Submit student info
      const { submission_id } = await apiClient.submitStudentInfo(formData)
      setSubmissionId(submission_id)
      setStudentInfo(formData)

      // Upload resume
      const { parsed_data } = await apiClient.uploadResume(
        submission_id,
        resumeFile,
        (progress) => setUploadProgress(progress)
      )

      setResumeData(submission_id, parsed_data)

      toast({
        title: "Information submitted!",
        description: "Moving to track selection...",
      })

      router.push("/track-selection")
    } catch (error) {
      console.error("Submission error:", error)
      toast({
        title: "Submission failed",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
      setUploadProgress(0)
    }
  }

  return (
    <PageContainer>
      <TenacityLogo />

      <h2 className="text-3xl font-semibold mb-4">Tell Us About Yourself</h2>
      <p className="text-base text-[#334155] leading-relaxed mb-8">
        Let's start with some basic information
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="name">Full Name *</Label>
          <Input
            id="name"
            type="text"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            placeholder="john@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="mt-2"
          />
        </div>

        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="(555) 123-4567"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
            className="mt-2"
          />
        </div>

        <div>
          <Label>Upload Resume (PDF) *</Label>
          <div
            className="mt-2 border-2 border-dashed border-[#A78BFA] bg-[#F9FAFB] rounded-xl p-8 text-center cursor-pointer hover:border-[#7C3AED] hover:bg-[#F3F4F6] transition-all"
            onClick={() => document.getElementById("resume-upload")?.click()}
          >
            <div className="text-5xl mb-3">📄</div>
            <p className="font-semibold text-[#334155] mb-1">
              {resumeFile ? resumeFile.name : "Drag and drop your resume here"}
            </p>
            <p className="text-sm text-[#64748B]">
              or click to browse (PDF only, max 5MB)
            </p>
            <input
              id="resume-upload"
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {uploadProgress > 0 && uploadProgress < 100 && (
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-[#7C3AED] to-[#F59E0B] h-2 rounded-full transition-all"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <p className="text-sm text-[#64748B] mt-2 text-center">
                Uploading... {Math.round(uploadProgress)}%
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="confirm"
            required
            className="w-5 h-5 rounded border-gray-300"
          />
          <Label htmlFor="confirm" className="cursor-pointer">
            I confirm that all information provided is accurate
          </Label>
        </div>

        <div className="flex justify-between pt-4">
          <Button
            type="button"
            onClick={() => router.push("/")}
            variant="outline"
            className="border-2 border-[#7C3AED] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white"
          >
            ← Back
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-white rounded-lg px-8 py-3 font-semibold hover:-translate-y-0.5 hover:shadow-xl transition-all disabled:opacity-50"
          >
            {isSubmitting ? "Submitting..." : "Continue"}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </form>
    </PageContainer>
  )
}