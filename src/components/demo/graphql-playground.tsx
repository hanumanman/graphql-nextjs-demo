import { Card } from "@/components/common/card"
import { Button } from "@/components/ui/button"

export function GraphQLPlayground() {
  return (
    <Card title="GraphQL Playground">
      <p className="mb-4 text-gray-700">
        Visit the GraphQL Playground to explore the API interactively:
      </p>

      <Button asChild>
        <a href="/api/graphql" target="_blank" rel="noopener noreferrer">
          Open GraphQL Playground
        </a>
      </Button>
    </Card>
  )
}
