import { Badge } from "@/components/ui/badge"

interface QuestionCardProps {
  questionNumber: string
  totalQuestions: string
  category: string
  questionText: string
}

export function QuestionCard({ questionNumber, totalQuestions, category, questionText }: QuestionCardProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm text-[#334155] font-medium">
          Question {questionNumber} of {totalQuestions}
        </span>
        <Badge className="bg-[#F59E0B] text-white rounded-full px-3 py-1 text-xs font-semibold hover:bg-[#F59E0B]">
          {category}
        </Badge>
      </div>
      <div className="bg-[#F1F5F9] border-l-4 border-[#7C3AED] rounded-xl p-6">
        <p className="text-[#0F172A] text-[17px] leading-relaxed font-medium">{questionText}</p>
      </div>
    </div>
  )
}
