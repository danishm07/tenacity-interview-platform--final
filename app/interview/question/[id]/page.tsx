"use client"

import { useEffect, useRef, useState } from "react"
import { TenacityLogo } from "@/components/tenacity-logo"
import { PageContainer } from "@/components/page-container"
import { InfoBox } from "@/components/info-box"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import { useVideoRecorder } from "@/hooks/use-video-recorder"

export default function PreInterviewPage() {
  const router = useRouter()
  const videoRef = useRef<HTMLVideoElement>(null)
  const { stream, requestPermissions, error } = useVideoRecorder()
  const [isTested, setIsTested] = useState(false)

  useEffect(() => {
    if (stream && videoRef.current) {
      videoRef.current.srcObject = stream
    }
  }, [stream])

  const handleTest = async () => {
    try {
      await requestPermissions()
      setIsTested(true)
    } catch (err) {
      console.error("Permission error:", err)
    }
  }

  return (
    <PageContainer>
      <TenacityLogo />

      <h2 className="text-3xl font-semibold mb-4">Interview Setup</h2>
      <p className="text-base text-[#334155] leading-relaxed mb-8">
        Let's make sure your camera and microphone are working properly before we begin.
      </p>

      <div className="bg-[#F1F5F9] rounded-xl p-6 text-center mb-6">
        <h3 className="text-lg font-semibold mb-4">Camera & Microphone Test</h3>
        
        <div className="w-full max-w-md mx-auto aspect-[4/3] bg-gradient-to-br from-[#1E293B] to-[#334155] rounded-lg mb-4 overflow-hidden">
          {stream ? (
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#A78BFA]">
              <div className="text-center">
                <div className="text-6xl mb-4">📹</div>
                <div>Click "Test Camera & Microphone" below</div>
              </div>
            </div>
          )}
        </div>

        {!stream && !error && (
          <Button
            onClick={handleTest}
            className="bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-white rounded-lg px-6 py-2 font-semibold hover:-translate-y-0.5 hover:shadow-xl transition-all"
          >
            Test Camera & Microphone
          </Button>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <div className="flex items-center gap-2 text-red-800">
              <XCircle className="w-5 h-5" />
              <p className="text-sm font-medium">{error}</p>
            </div>
            <p className="text-xs text-red-600 mt-2">
              Please allow camera and microphone access in your browser settings
            </p>
          </div>
        )}

        {stream && isTested && (
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm font-medium">Camera Ready</span>
            </div>
            <div className="flex items-center gap-2 text-green-600">
              <CheckCircle2 className="w-5 h-5" />
              <span className="text-sm font-medium">Microphone Ready</span>
            </div>
          </div>
        )}
      </div>

      <InfoBox
        title="Interview Format"
        items={[
          "You'll be asked 8 questions covering different topics",
          "Some questions will reference your resume and experience",
          "Some questions will be specific to your chosen skill track",
          "Take your time to think before answering",
          "You'll see a live transcript of what you're saying",
        ]}
      />

      <InfoBox
        title="Interview Topics"
        items={[
          "Problem solving and critical thinking",
          "Working independently and handling ambiguity",
          "Your specific projects and experiences",
          "Technical skills and approaches",
        ]}
      />

      <div className="flex justify-between mt-8">
        <Button
          onClick={() => router.push("/track-selection")}
          variant="outline"
          className="border-2 border-[#7C3AED] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white"
        >
          ← Back
        </Button>
        <Button
          onClick={() => router.push("/interview/question/1")}
          disabled={!stream || !isTested}
          className="bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-white rounded-lg px-8 py-3 font-semibold hover:-translate-y-0.5 hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Start Interview
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </PageContainer>
  )
}