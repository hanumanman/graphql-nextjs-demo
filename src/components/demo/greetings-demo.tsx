import { Card } from "@/components/common/card"
import { Error } from "@/components/common/error"
import { Loading } from "@/components/common/loading"
import { useGraphQL } from "@/lib/hooks/use-graphql"

const GREETINGS_QUERY = `
  query GetGreetings {
    greetings
  }
`

export function GreetingsDemo() {
  const { data, loading, error } = useGraphQL<{ greetings: string }>(
    GREETINGS_QUERY
  )

  if (loading) return <Loading message="Loading greetings..." />
  if (error) return <Error message={error} />

  return (
    <Card title="Greetings Query">
      <p className="text-gray-700">{data?.greetings}</p>
    </Card>
  )
}
