import { FileText } from "lucide-react"

interface TranscriptDisplayProps {
  transcript: string
  isEmpty?: boolean
}

export function TranscriptDisplay({ transcript, isEmpty = false }: TranscriptDisplayProps) {
  return (
    <div className="bg-[#F9FAFB] border-2 border-[#E5E7EB] rounded-xl p-5">
      <div className="flex items-center gap-2 mb-3 text-[#5B21B6] font-semibold text-sm">
        <FileText className="w-4 h-4" />
        <span>Live Transcript</span>
      </div>
      <div
        className={`text-[#334155] leading-relaxed text-[15px] max-h-48 overflow-y-auto ${
          isEmpty ? "italic text-[#9CA3AF]" : ""
        }`}
      >
        {isEmpty ? "Start speaking..." : transcript}
      </div>
    </div>
  )
}
