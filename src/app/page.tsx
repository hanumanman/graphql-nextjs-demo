"use client"

import { AboutSection } from "@/components/demo/about-section"
import { CreateUserDemo } from "@/components/demo/create-user-demo"
import { GraphQLPlayground } from "@/components/demo/graphql-playground"
import { GreetingsDemo } from "@/components/demo/greetings-demo"
import { UsersDemo } from "@/components/demo/users-demo"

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

        <div className="mt-8">
          <AboutSection />
        </div>
      </div>
    </div>
  )
}
