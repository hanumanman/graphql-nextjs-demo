import { Card } from "./card"

interface ErrorProps {
  message: string
  className?: string
}

export function Error({ message, className }: ErrorProps) {
  return (
    <Card className={className}>
      <p className="text-red-500">Error: {message}</p>
    </Card>
  )
}
