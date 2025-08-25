import { GraphQLResponse } from "@/types/graphql"

export class GraphQLClient {
  private endpoint: string

  constructor(endpoint: string = "/api/graphql") {
    this.endpoint = endpoint
  }

  async query<T = Record<string, unknown>>(
    query: string,
    variables?: Record<string, unknown>
  ): Promise<GraphQLResponse<T>> {
    try {
      const response = await fetch(this.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          query,
          variables
        })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result: GraphQLResponse<T> = await response.json()

      if (result.errors && result.errors.length > 0) {
        throw new Error(result.errors[0].message)
      }

      return result
    } catch (error) {
      throw error
    }
  }
}

export const graphqlClient = new GraphQLClient()
