import "server-only";

import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validations/login";

// Keep a bcrypt comparison on the failed path for unknown usernames too.
const fallbackHash = "$2b$10$/ovyXwXpr4AfYZTUDqvuUu5YayK8IDb5jbcEMhFHNle2dzat7bKQ2";

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: { signIn: "/" },
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const result = loginSchema.safeParse(credentials);
        if (!result.success) return null;

        const { username, password } = result.data;
        const user = await prisma.user.findUnique({
          where: { username },
          select: { id: true, username: true, role: true, passwordHash: true },
        });

        const validPassword = await bcrypt.compare(
          password,
          user?.passwordHash ?? fallbackHash,
        );

        if (!user || !validPassword) return null;

        return { id: user.id, name: user.username, role: user.role };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) token.role = user.role;
      return token;
    },
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      if (token.role === "ADMIN" || token.role === "CLIENT") {
        session.user.role = token.role;
      }
      return session;
    },
  },
});