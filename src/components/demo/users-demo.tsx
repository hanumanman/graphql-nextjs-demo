import { Card } from "@/components/common/card"
import { Error } from "@/components/common/error"
import { Loading } from "@/components/common/loading"
import { Button } from "@/components/ui/button"
import { useGraphQL, useGraphQLMutation } from "@/lib/hooks/use-graphql"
import { User } from "@/types/graphql"
import { useEffect } from "react"

const USERS_QUERY = `
  query GetUsers {
    users {
      id
      name
      email
      createdAt
    }
  }
`

const DELETE_USER_MUTATION = `
  mutation DeleteUser($id: ID!) {
    deleteUser(id: $id)
  }
`

export function UsersDemo() {
  const { data, loading, error, refetch } = useGraphQL<{ users: User[] }>(
    USERS_QUERY
  )
  const { mutate: deleteUser, loading: deleteLoading } = useGraphQLMutation()

  // Listen for refreshUsers event dispatched after user creation
  useEffect(() => {
    const handleRefreshUsers = () => {
      refetch()
    }

    window.addEventListener("refreshUsers", handleRefreshUsers)

    return () => {
      window.removeEventListener("refreshUsers", handleRefreshUsers)
    }
  }, [refetch])

  const handleDelete = async (id: string) => {
    try {
      await deleteUser(DELETE_USER_MUTATION, { id })
      refetch()
    } catch (error) {
      console.error("Failed to delete user:", error)
    }
  }

  if (loading) return <Loading message="Loading users..." />
  if (error) return <Error message={error} />

  return (
    <Card title="Users Query">
      <Button onClick={refetch} className="mb-4" disabled={loading}>
        Refresh Users
      </Button>
      <div className="space-y-2">
        {data?.users.map((user: User) => (
          <div
            key={user.id}
            className="flex items-center justify-between rounded bg-gray-50 p-3"
          >
            <div>
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
              <p className="text-xs text-gray-500">
                Created: {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
            <Button
              onClick={() => handleDelete(user.id)}
              variant="destructive"
              size="sm"
              disabled={deleteLoading}
            >
              Delete
            </Button>
          </div>
        ))}
      </div>
    </Card>
  )
}
