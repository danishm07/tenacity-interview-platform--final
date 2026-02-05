import { User } from "lucide-react"

interface VideoPlaceholderProps {
  timer?: string
  isRecording?: boolean
}

export function VideoPlaceholder({ timer = "0:00", isRecording = false }: VideoPlaceholderProps) {
  return (
    <div>
      <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-[#1E293B] to-[#334155] rounded-xl flex items-center justify-center overflow-hidden">
        <div className="text-center">
          <User className="w-16 h-16 mx-auto mb-4 text-[#A78BFA]" />
          <div className="text-[#A78BFA] text-lg">Your Camera Feed</div>
        </div>
        {isRecording && (
          <div className="absolute top-4 right-4 bg-[#EF4444] text-white px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-2 animate-pulse-recording">
            <span className="w-2 h-2 bg-white rounded-full"></span>
            Recording
          </div>
        )}
      </div>
      <div className="text-center mt-6">
        <div className="text-[#334155] text-sm">Response Time</div>
        <div className="text-[#7C3AED] text-[28px] font-semibold mt-2">{timer}</div>
      </div>
    </div>
  )
}
