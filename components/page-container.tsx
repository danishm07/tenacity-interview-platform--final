import type { ReactNode } from "react"

interface PageContainerProps {
  children: ReactNode
}

export function PageContainer({ children }: PageContainerProps) {
  return (
    <div className="min-h-screen p-5 flex items-center justify-center">
      <div className="w-full max-w-4xl">
        <div className="bg-white rounded-2xl shadow-2xl p-12 md:p-6 animate-fade-in">{children}</div>
      </div>
    </div>
  )
}
