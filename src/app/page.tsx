"use client"

import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

// GraphQL query function
async function graphqlQuery(
  query: string,
  variables?: Record<string, unknown>
) {
  const response = await fetch("/api/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      query,
      variables
    })
  })
  return response.json()
}

// Components
function GreetingsDemo() {
  const [greetings, setGreetings] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>("")

  useEffect(() => {
    const fetchGreetings = async () => {
      try {
        const result = await graphqlQuery(`
          query GetGreetings {
            greetings
          }
        `)
        if (result.errors) {
          setError(result.errors[0].message)
        } else {
          setGreetings(result.data.greetings)
        }
      } catch (_err) {
        setError("Failed to fetch greetings")
      } finally {
        setLoading(false)
      }
    }
    fetchGreetings()
  }, [])

  if (loading)
    return (
      <div className="rounded-lg bg-white p-6 shadow-md">
        <p>Loading greetings...</p>
      </div>
    )
  if (error)
    return (
      <div className="rounded-lg bg-white p-6 shadow-md">
        <p className="text-red-500">Error: {error}</p>
      </div>
    )

  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-bold">Greetings Query</h2>
      <p className="text-gray-700">{greetings}</p>
    </div>
  )
}

interface User {
  id: string
  name: string
  email: string
  createdAt: string
}

function UsersDemo() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>("")

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const result = await graphqlQuery(`
        query GetUsers {
          users {
            id
            name
            email
            createdAt
          }
        }
      `)
      if (result.errors) {
        setError(result.errors[0].message)
      } else {
        setUsers(result.data.users)
      }
    } catch (_err) {
      setError("Failed to fetch users")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const result = await graphqlQuery(
        `
        mutation DeleteUser($id: ID!) {
          deleteUser(id: $id)
        }
      `,
        { id }
      )
      if (result.errors) {
        setError(result.errors[0].message)
      } else {
        // Refresh users after deletion
        fetchUsers()
      }
    } catch (_err) {
      setError("Failed to delete user")
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  if (loading)
    return (
      <div className="rounded-lg bg-white p-6 shadow-md">
        <p>Loading users...</p>
      </div>
    )
  if (error)
    return (
      <div className="rounded-lg bg-white p-6 shadow-md">
        <p className="text-red-500">Error: {error}</p>
      </div>
    )

  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-bold">Users Query</h2>
      <Button onClick={fetchUsers} className="mb-4">
        Refresh Users
      </Button>
      <div className="space-y-2">
        {users.map((user: User) => (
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
            >
              Delete
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}

function CreateUserDemo() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")

    try {
      const result = await graphqlQuery(
        `
        mutation CreateUser($name: String!, $email: String!) {
          createUser(name: $name, email: $email) {
            id
            name
            email
            createdAt
          }
        }
      `,
        { name, email }
      )

      if (result.errors) {
        setMessage(`Error: ${result.errors[0].message}`)
      } else {
        setMessage(`User created: ${result.data.createUser.name}`)
        setName("")
        setEmail("")
        // Trigger a refresh of the users list by dispatching a custom event
        window.dispatchEvent(new CustomEvent("refreshUsers"))
      }
    } catch (_err) {
      setMessage("Failed to create user")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-bold">Create User Mutation</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Name</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full rounded border border-gray-300 p-2"
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full rounded border border-gray-300 p-2"
            required
          />
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create User"}
        </Button>
        {message && <p className="mt-2 text-sm">{message}</p>}
      </form>
    </div>
  )
}

function GraphQLPlayground() {
  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-bold">GraphQL Playground</h2>
      <p className="mb-4 text-gray-700">
        Visit the GraphQL Playground to explore the API interactively:
      </p>

      <Button asChild>
        <a href="/api/graphql" target="_blank" rel="noopener noreferrer">
          Open GraphQL Playground
        </a>
      </Button>
    </div>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-center text-3xl font-bold">
          GraphQL Demo with Next.js
        </h1>

        <div className="grid gap-6 md:grid-cols-2">
          <GreetingsDemo />
          <GraphQLPlayground />
        </div>

        <div className="mt-8">
          <CreateUserDemo />
        </div>

        <div className="mt-8">
          <UsersDemo />
        </div>

        <div className="mt-8 rounded-lg bg-white p-6 shadow-md">
          <h2 className="mb-4 text-xl font-bold">About This Demo</h2>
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
        </div>
      </div>
    </div>
  )
}

