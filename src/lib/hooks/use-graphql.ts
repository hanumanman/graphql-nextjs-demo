import { graphqlClient } from "@/lib/api/graphql-client"
import { GraphQLResponse } from "@/types/graphql"
import { useState, useEffect, useCallback } from "react"

interface UseGraphQLState<T> {
  data: T | null
  loading: boolean
  error: string | null
}

interface UseGraphQLOptions {
  skip?: boolean
}

export function useGraphQL<T = Record<string, unknown>>(
  query: string,
  variables?: Record<string, unknown>,
  options: UseGraphQLOptions = {}
) {
  const [state, setState] = useState<UseGraphQLState<T>>({
    data: null,
    loading: !options.skip,
    error: null
  })

  const execute = useCallback(async () => {
    if (options.skip) return

    setState(prev => ({ ...prev, loading: true, error: null }))

    try {
      const result: GraphQLResponse<T> = await graphqlClient.query(
        query,
        variables
      )
      setState({
        data: result.data || null,
        loading: false,
        error: null
      })
    } catch (error) {
      setState({
        data: null,
        loading: false,
        error: error instanceof Error ? error.message : "An error occurred"
      })
    }
  }, [query, variables, options.skip])

  useEffect(() => {
    execute()
  }, [execute])

  return {
    ...state,
    refetch: execute
  }
}

export function useGraphQLMutation<T = Record<string, unknown>>() {
  const [state, setState] = useState<UseGraphQLState<T>>({
    data: null,
    loading: false,
    error: null
  })

  const mutate = useCallback(
    async (mutation: string, variables?: Record<string, unknown>) => {
      setState(prev => ({ ...prev, loading: true, error: null }))

      try {
        const result: GraphQLResponse<T> = await graphqlClient.query(
          mutation,
          variables
        )
        setState({
          data: result.data || null,
          loading: false,
          error: null
        })
        return result.data
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "An error occurred"
        setState({
          data: null,
          loading: false,
          error: errorMessage
        })
        throw error
      }
    },
    []
  )

  return {
    ...state,
    mutate
  }
}
