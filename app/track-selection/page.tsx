"use client"

import { useState } from "react"
import { TenacityLogo } from "@/components/tenacity-logo"
import { PageContainer } from "@/components/page-container"
import { NavigationButtons } from "@/components/navigation-buttons"
import { InfoBox } from "@/components/info-box"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"

const tracks = [
  { id: "analytics", label: "Business Analytics" },
  { id: "research", label: "Business Research" },
  { id: "design", label: "Graphic Design / Digital Marketing" },
  { id: "sales", label: "Sales & Outreach" },
  { id: "software", label: "Software Development" },
  { id: "ux", label: "UI/UX Design" },
]

export default function TrackSelectionPage() {
  const router = useRouter()
  const [selectedTrack, setSelectedTrack] = useState("software")

  return (
    <PageContainer>
      <TenacityLogo />

      <h2 className="text-3xl font-semibold mb-4">Select Your Skill Track</h2>
      <p className="text-base text-[#334155] leading-relaxed mb-8">
        Choose the area that best matches your interests and experience. This will help us tailor interview questions
        and your assessment.
      </p>

      <RadioGroup value={selectedTrack} onValueChange={setSelectedTrack}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
          {tracks.map((track) => (
            <div
              key={track.id}
              className={`border-2 rounded-xl p-5 cursor-pointer transition-all ${
                selectedTrack === track.id
                  ? "border-[#7C3AED] bg-gradient-to-br from-[rgba(124,58,237,0.05)] to-[rgba(245,158,11,0.05)]"
                  : "border-[#E2E8F0] bg-white hover:border-[#7C3AED] hover:bg-[#F9FAFB]"
              }`}
              onClick={() => setSelectedTrack(track.id)}
            >
              <div className="flex items-center">
                <RadioGroupItem value={track.id} id={track.id} className="mr-3" />
                <Label htmlFor={track.id} className="text-[15px] font-medium cursor-pointer">
                  {track.label}
                </Label>
              </div>
            </div>
          ))}
        </div>
      </RadioGroup>

      <InfoBox
        title="What's next:"
        items={[
          "8 interview questions (mix of behavioral, resume-based, and skill-specific)",
          "Written skill assessment for your chosen track",
        ]}
      />

      <NavigationButtons onBack={() => router.push("/student-info")} onContinue={() => router.push("/pre-interview")} />
    </PageContainer>
  )
}
