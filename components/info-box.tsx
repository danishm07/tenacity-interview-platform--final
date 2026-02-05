import type { ReactNode } from "react"
import { Check } from "lucide-react"

interface InfoBoxProps {
  title?: string
  children: ReactNode
  items?: string[]
  variant?: "default" | "checkmarks"
}

export function InfoBox({ title, children, items, variant = "default" }: InfoBoxProps) {
  return (
    <div className="bg-[#F1F5F9] border-l-4 border-[#F59E0B] rounded-lg p-5 my-6">
      {title && <p className="font-semibold text-[#5B21B6] mb-3">{title}</p>}
      {children}
      {items && (
        <ul className="mt-3 space-y-2">
          {items.map((item, index) => (
            <li key={index} className="text-[#334155] text-sm flex items-start gap-3 pl-6 relative">
              {variant === "checkmarks" ? (
                <Check className="w-4 h-4 text-[#7C3AED] absolute left-0 top-0.5" />
              ) : (
                <span className="text-[#F59E0B] font-bold absolute left-0">→</span>
              )}
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
