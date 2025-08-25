import { Card } from "@/components/common/card"
import { FormInput } from "@/components/common/form-input"
import { Button } from "@/components/ui/button"
import { useGraphQLMutation } from "@/lib/hooks/use-graphql"
import { CreateUserInput } from "@/types/graphql"
import { useState } from "react"

const CREATE_USER_MUTATION = `
  mutation CreateUser($name: String!, $email: String!) {
    createUser(name: $name, email: $email) {
      id
      name
      email
      createdAt
    }
  }
`

export function CreateUserDemo() {
  const [formData, setFormData] = useState<CreateUserInput>({
    name: "",
    email: ""
  })
  const [message, setMessage] = useState("")
  const { mutate: createUser, loading } = useGraphQLMutation()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage("")

    try {
      const result = await createUser(CREATE_USER_MUTATION, formData)
      if (result?.createUser) {
        setMessage(
          `User created: ${(result.createUser as { name: string }).name}`
        )
        setFormData({ name: "", email: "" })
        // Trigger a refresh of the users list
        window.dispatchEvent(new CustomEvent("refreshUsers"))
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Failed to create user"
      )
    }
  }

  const handleInputChange =
    (field: keyof CreateUserInput) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData(prev => ({ ...prev, [field]: e.target.value }))
    }

  return (
    <Card title="Create User Mutation">
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          label="Name"
          type="text"
          value={formData.name}
          onChange={handleInputChange("name")}
          required
        />
        <FormInput
          label="Email"
          type="email"
          value={formData.email}
          onChange={handleInputChange("email")}
          required
        />
        <Button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create User"}
        </Button>
        {message && <p className="mt-2 text-sm">{message}</p>}
      </form>
    </Card>
  )
}
