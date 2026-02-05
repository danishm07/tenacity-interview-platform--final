"use client"

import { TenacityLogo } from "@/components/tenacity-logo"
import { PageContainer } from "@/components/page-container"
import { InfoBox } from "@/components/info-box"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"

export default function WelcomePage() {
  const router = useRouter()

  return (
    <PageContainer>
      <TenacityLogo />

      <h2 className="text-3xl font-semibold mb-4">Welcome to Your Interview</h2>
      <p className="text-base text-[#334155] leading-relaxed mb-8">
        Thank you for your interest in becoming a Tenacity Titan. This interview process is designed to understand how
        you think, solve problems, and collaborate with others.
      </p>

      <InfoBox
        title="What to Expect"
        items={[
          "Resume upload and basic information",
          "AI-powered video interview (8 questions)",
          "Skill-specific assessment",
        ]}
      />

      <InfoBox
        title="Before you begin:"
        variant="checkmarks"
        items={[
          "Find a quiet, well-lit space",
          "Ensure stable internet connection",
          "Have your resume ready (PDF format)",
          "Set aside 30-40 minutes",
        ]}
      />

      <div className="flex justify-center mt-8">
        <Button
          onClick={() => router.push("/student-info")}
          className="bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-white rounded-lg px-8 py-3 font-semibold hover:-translate-y-0.5 hover:shadow-xl transition-all"
          size="lg"
        >
          Begin Application
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </PageContainer>
  )
}
