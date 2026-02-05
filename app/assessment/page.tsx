"use client"

import { useState, useRef } from "react"
import { TenacityLogo } from "@/components/tenacity-logo"
import { PageContainer } from "@/components/page-container"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useApplicationStore } from "@/store/application-store"
import { apiClient } from "@/lib/api-client"
import { Download, Upload, X, FileText, ArrowRight } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const SKILL_TRACK_LABELS = {
  software_development: "Software Development",
  business_analytics: "Business Analytics",
  business_research: "Business Research",
  graphic_design_marketing: "Graphic Design / Digital Marketing",
  sales_outreach: "Sales & Outreach",
  ui_ux_design: "UI/UX Design",
}

const ASSESSMENT_FILES = {
  software_development: "/assessments/software_development_assessment.pdf",
  business_analytics: "/assessments/business_analytics_assessment.pdf",
  business_research: "/assessments/business_research_assessment.pdf",
  graphic_design_marketing: "/assessments/graphic_design_marketing_assessment.pdf",
  sales_outreach: "/assessments/sales_outreach_assessment.pdf",
  ui_ux_design: "/assessments/ui_ux_design_assessment.pdf",
}

export default function AssessmentPage() {
  const router = useRouter()
  const { toast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const { skillTrack, submissionId } = useApplicationStore()
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [isUploading, setIsUploading] = useState(false)

  const skillTrackLabel = skillTrack ? SKILL_TRACK_LABELS[skillTrack] : "Assessment"
  const assessmentPdfUrl = skillTrack ? ASSESSMENT_FILES[skillTrack] : ""

  const handleDownload = () => {
    if (assessmentPdfUrl) {
      window.open(assessmentPdfUrl, "_blank")
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length > 0) {
      setUploadedFiles((prev) => [...prev, ...files])
    }
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      setUploadedFiles((prev) => [...prev, ...files])
    }
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
  }

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i]
  }

  const handleSubmit = async () => {
    if (uploadedFiles.length === 0) {
      toast({
        title: "No files uploaded",
        description: "Please upload at least one file before continuing.",
        variant: "destructive",
      })
      return
    }

    setIsUploading(true)

    try {
      // Upload all files
      const uploadedFileData = []
      
      for (const file of uploadedFiles) {
        const formData = new FormData()
        formData.append("submission_id", submissionId || "")
        formData.append("file", file)

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/submit/assessment-file`, {
          method: "POST",
          body: formData,
        })

        if (!response.ok) {
          throw new Error(`Failed to upload ${file.name}`)
        }

        const data = await response.json()
        uploadedFileData.push({
          filename: file.name,
          path: data.file_path,
          size: file.size,
        })
      }

      // Save assessment data
      await apiClient.submitAssessment(submissionId || "", uploadedFileData)

      // Complete submission
      await apiClient.completeSubmission(submissionId || "")

      toast({
        title: "Assessment submitted!",
        description: "Your application is complete.",
      })

      router.push("/confirmation")
    } catch (error) {
      console.error("Upload error:", error)
      toast({
        title: "Upload failed",
        description: error instanceof Error ? error.message : "Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <PageContainer>
      <TenacityLogo />

      <h2 className="text-3xl font-semibold mb-4">{skillTrackLabel} Assessment</h2>
      <p className="text-base text-[#334155] leading-relaxed mb-8">
        Complete the assessment and upload your work below. You may also include additional files such as
        portfolios, code samples, or design work.
      </p>

      {/* Download Section */}
      <div className="bg-gradient-to-br from-[#7C3AED]/5 to-[#F59E0B]/5 border-2 border-[#7C3AED]/20 rounded-xl p-8 mb-8">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] rounded-lg flex items-center justify-center flex-shrink-0">
            <Download className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold mb-2">Download Your Assessment</h3>
            <p className="text-[#334155] mb-4">
              Your assessment has been tailored to {skillTrackLabel}.
            </p>
            <Button
              onClick={handleDownload}
              className="bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-white rounded-lg px-6 py-2 font-semibold hover:-translate-y-0.5 hover:shadow-xl transition-all"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Assessment PDF
            </Button>
          </div>
        </div>
      </div>

      {/* Upload Section */}
      <div className="bg-white border-2 border-[#E2E8F0] rounded-xl p-8 mb-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-lg flex items-center justify-center flex-shrink-0">
            <Upload className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold mb-2">Upload Your Completed Assessment</h3>
            <p className="text-[#334155]">
              Upload your completed assessment and any additional materials (portfolios, code samples, etc.)
            </p>
          </div>
        </div>

        {/* Dropzone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className="border-2 border-dashed border-[#A78BFA] bg-[#F9FAFB] rounded-xl p-12 text-center cursor-pointer hover:border-[#7C3AED] hover:bg-[#F3F4F6] transition-all"
        >
          <div className="text-6xl mb-4">📤</div>
          <p className="text-[#334155] font-medium mb-2">
            Drag and drop files here or click to browse
          </p>
          <p className="text-sm text-[#64748B]">
            Accepted: PDF, images, ZIP files • Maximum 50MB per file
          </p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.png,.jpg,.jpeg,.zip,.doc,.docx"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>

        {/* Uploaded Files List */}
        {uploadedFiles.length > 0 && (
          <div className="mt-6">
            <h4 className="font-semibold text-[#0F172A] mb-3">Uploaded Files:</h4>
            <div className="space-y-2">
              {uploadedFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-[#F1F5F9] rounded-lg p-4"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-[#7C3AED]" />
                    <div>
                      <p className="font-medium text-[#0F172A]">{file.name}</p>
                      <p className="text-sm text-[#64748B]">{formatFileSize(file.size)}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(index)}
                    className="text-[#EF4444] hover:bg-red-50 rounded-lg p-2 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <div className="flex justify-center mt-8">
        <Button
          onClick={handleSubmit}
          disabled={isUploading || uploadedFiles.length === 0}
          className="bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-white rounded-lg px-8 py-3 font-semibold hover:-translate-y-0.5 hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isUploading ? "Uploading..." : "Submit Application"}
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </PageContainer>
  )
}
