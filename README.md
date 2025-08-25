# GraphQL Next.js Demo

A Next.js application demonstrating GraphQL integration with Apollo Client and GraphQL Yoga, featuring interactive demos and a complete GraphQL API setup.

## Features

- **GraphQL API**: Server-side GraphQL endpoint using GraphQL Yoga
- **Apollo Client**: Client-side GraphQL integration with React hooks
- **Interactive Demos**: Live examples showcasing GraphQL operations
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Modern styling with utility-first CSS framework

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **GraphQL**: Apollo Client, GraphQL Yoga
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Package Manager**: Bun

## Getting Started

### Prerequisites

- Node.js 18+
- Bun package manager

### Installation

1. Clone the repository and install dependencies:

```bash
bun install
```

2. Start the development server:

```bash
bun run dev
```

3. Open [http://localhost:3000](http://localhost:3000) to view the application.

## Available Scripts

- `bun run dev` - Start development server with Turbopack
- `bun run build` - Build for production
- `bun run start` - Start production server
- `bun run check` - Run TypeScript and ESLint checks
- `bun run format` - Format code with Prettier

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/graphql/        # GraphQL API endpoint
│   ├── page.tsx           # Home page
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── common/           # Shared components
│   ├── demo/             # Demo-specific components
│   └── ui/               # UI components
├── lib/                  # Utility libraries
│   ├── api/              # API clients
│   ├── graphql/          # GraphQL schema & resolvers
│   └── hooks/            # Custom React hooks
└── types/                # TypeScript type definitions
```

## GraphQL API

The application includes a GraphQL API with the following features:

- **Endpoint**: `/api/graphql`
- **Schema**: Defined in `src/lib/graphql/schema.ts`
- **Resolvers**: Implemented in `src/lib/graphql/resolvers.ts`
- **Playground**: Available at `/api/graphql` in development

### Example Queries

```graphql
# Get all users
query GetUsers {
  users {
    id
    name
    email
  }
}

# Create a new user
mutation CreateUser($input: CreateUserInput!) {
  createUser(input: $input) {
    id
    name
    email
  }
}
```

## Demos

The application includes several interactive demos:

- **Users Demo**: CRUD operations for user management
- **Greetings Demo**: Simple GraphQL queries and mutations
- **GraphQL Playground**: Interactive GraphQL IDE
- **Create User Demo**: Form-based user creation

## Development

### Code Quality

This project uses:

- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** for type checking

Run `bun run check` before committing to ensure code quality.

### Contributing

1. Follow the existing code style and conventions
2. Run type checking and linting: `bun run check`
3. Format code: `bun run format`
4. Test your changes thoroughly

## Deployment

### Vercel

The easiest way to deploy is using Vercel:

1. Connect your repository to Vercel
2. Deploy with default settings
3. The GraphQL API will be available at your deployment URL

### Other Platforms

For other deployment platforms, ensure:

- Node.js 18+ runtime
- Proper build command: `bun run build`
- Start command: `bun run start`

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Apollo Client Documentation](https://www.apollographql.com/docs/)
- [GraphQL Yoga Documentation](https://the-guild.dev/graphql/yoga-server)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
