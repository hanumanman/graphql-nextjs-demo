export interface User {
  id: string
  name: string
  email: string
  createdAt: string
}

export interface CreateUserInput extends Record<string, unknown> {
  name: string
  email: string
}

export interface UpdateUserInput {
  id: string
  name?: string
  email?: string
}

export interface GraphQLError {
  message: string
  locations?: Array<{
    line: number
    column: number
  }>
  path?: string[]
}

export interface GraphQLResponse<T> {
  data?: T
  errors?: GraphQLError[]
}
