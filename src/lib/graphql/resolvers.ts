import { User } from "@/types/graphql"

// Mock data - in a real app, this would come from a database
const mockUsers: User[] = [
  {
    id: "1",
    name: "Alice",
    email: "alice@example.com",
    createdAt: new Date().toISOString()
  },
  {
    id: "2",
    name: "Bob",
    email: "bob@example.com",
    createdAt: new Date().toISOString()
  },
  {
    id: "3",
    name: "Charlie",
    email: "charlie@example.com",
    createdAt: new Date().toISOString()
  }
]

export const resolvers = {
  Query: {
    greetings: () => "This is the `greetings` field of the root `Query` type",
    users: () => mockUsers,
    user: (_: unknown, { id }: { id: string }) => {
      return mockUsers.find(user => user.id === id)
    }
  },
  Mutation: {
    createUser: (
      _: unknown,
      { name, email }: { name: string; email: string }
    ): User => {
      const newUser: User = {
        id: Math.random().toString(36).substring(2, 11),
        name,
        email,
        createdAt: new Date().toISOString()
      }
      // In a real app, you'd save to database
      mockUsers.push(newUser)
      return newUser
    },
    updateUser: (
      _: unknown,
      { id, name, email }: { id: string; name?: string; email?: string }
    ): User | null => {
      const userIndex = mockUsers.findIndex(user => user.id === id)
      if (userIndex === -1) return null

      // In a real app, you'd update the database
      const updatedUser = {
        ...mockUsers[userIndex],
        name: name || mockUsers[userIndex].name,
        email: email || mockUsers[userIndex].email
      }

      mockUsers[userIndex] = updatedUser
      return updatedUser
    },
    deleteUser: (_: unknown, { id }: { id: string }): boolean => {
      const userIndex = mockUsers.findIndex(user => user.id === id)
      if (userIndex === -1) return false

      // In a real app, you'd delete from the database
      mockUsers.splice(userIndex, 1)
      return true
    }
  }
}
