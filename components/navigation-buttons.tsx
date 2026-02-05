"use client"

import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight } from "lucide-react"

interface NavigationButtonsProps {
  onBack?: () => void
  onContinue?: () => void
  backLabel?: string
  continueLabel?: string
  showBack?: boolean
  showContinue?: boolean
  continueDisabled?: boolean
}

export function NavigationButtons({
  onBack,
  onContinue,
  backLabel = "Back",
  continueLabel = "Continue",
  showBack = true,
  showContinue = true,
  continueDisabled = false,
}: NavigationButtonsProps) {
  return (
    <div className="flex justify-between gap-4 mt-8">
      {showBack && onBack && (
        <Button
          variant="outline"
          onClick={onBack}
          className="border-2 border-[#7C3AED] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white rounded-lg px-8 py-3 font-semibold transition-all bg-transparent"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {backLabel}
        </Button>
      )}
      {showContinue && onContinue && (
        <Button
          onClick={onContinue}
          disabled={continueDisabled}
          className="bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-white rounded-lg px-8 py-3 font-semibold hover:-translate-y-0.5 hover:shadow-xl transition-all ml-auto"
        >
          {continueLabel}
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      )}
    </div>
  )
}
