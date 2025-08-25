import { Card } from "./card"

interface LoadingProps {
  message?: string
  className?: string
}

export function Loading({ message = "Loading...", className }: LoadingProps) {
  return (
    <Card className={className}>
      <p>{message}</p>
    </Card>
  )
}
