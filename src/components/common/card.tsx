import { ReactNode } from "react"

interface CardProps {
  title?: string
  children: ReactNode
  className?: string
}

export function Card({ title, children, className = "" }: CardProps) {
  return (
    <div className={`rounded-lg bg-white p-6 shadow-md ${className}`}>
      {title && <h2 className="mb-4 text-xl font-bold">{title}</h2>}
      {children}
    </div>
  )
}
