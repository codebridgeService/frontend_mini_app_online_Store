import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        try {
          const email = credentials.email.trim()
          const password = credentials.password.trim()

          const res = await fetch(`${API_BASE_URL}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          })

          if (!res.ok) {
            const errText = await res.text().catch(() => "")
            console.error(`[NextAuth] Login failed for ${email}: ${res.status}`, errText)
            return null
          }

          const data = await res.json()
          if (!data.success || !data.user) {
            console.error(`[NextAuth] Login unsuccessful data for ${email}:`, data)
            return null
          }

          return {
            ...data.user,
            id: data.user.id,
            token: data.token,
          } as any
        } catch (error) {
          console.error("Auth authorize error:", error)
          return null
        }
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role
        token.id = user.id
        token.accessToken = (user as any).token
      }
      return token
    },
    session({ session, token }) {
      if (session.user) {
        ;(session.user as any).role = token.role as string
        ;(session.user as any).id = token.id as string
        ;(session as any).accessToken = token.accessToken as string
      }
      return session
    },
  },
}
