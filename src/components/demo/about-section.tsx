import { Card } from "@/components/common/card"

export function AboutSection() {
  return (
    <Card title="About This Demo">
      <div className="space-y-2 text-gray-700">
        <p>This demo showcases a complete GraphQL setup with Next.js:</p>
        <ul className="list-inside list-disc space-y-1">
          <li>
            <strong>Backend:</strong> GraphQL Yoga server with route handler
          </li>
          <li>
            <strong>Frontend:</strong> Custom fetch-based GraphQL client
          </li>
          <li>
            <strong>Features:</strong> Queries, mutations, real-time updates
          </li>
          <li>
            <strong>Schema:</strong> Users with CRUD operations
          </li>
        </ul>
      </div>
    </Card>
  )
}
