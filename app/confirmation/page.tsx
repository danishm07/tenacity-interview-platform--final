"use client"

import { TenacityLogo } from "@/components/tenacity-logo"
import { PageContainer } from "@/components/page-container"
import { InfoBox } from "@/components/info-box"
import { Button } from "@/components/ui/button"
import { Check, ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export default function ConfirmationPage() {
  const router = useRouter()

  return (
    <PageContainer>
      <TenacityLogo />

      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#F59E0B] flex items-center justify-center mx-auto mb-6">
        <Check className="w-10 h-10 text-white" />
      </div>

      <h2 className="text-3xl font-semibold text-center mb-4">Application Complete!</h2>
      <p className="text-base text-[#334155] leading-relaxed text-center mb-8">
        Thank you for completing your Tenacity application. We appreciate the time and effort you put into your
        responses.
      </p>

      <InfoBox
        title="What happens next?"
        variant="checkmarks"
        items={[
          "Our team will review your interview responses",
          "We'll evaluate your skill assessment",
          "You'll hear from us within 3-5 business days",
        ]}
      />

      <div className="text-center mt-8 text-[#334155]">
        <p>Questions about your application?</p>
        <p className="text-[#7C3AED] font-semibold mt-2">contact@tenacity.com</p>
      </div>

      <div className="flex justify-center mt-8">
        <Button
          onClick={() => router.push("/")}
          className="bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-white rounded-lg px-8 py-3 font-semibold hover:-translate-y-0.5 hover:shadow-xl transition-all"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Start (Demo)
        </Button>
      </div>
    </PageContainer>
  )
}
