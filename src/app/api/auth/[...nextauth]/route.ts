import NextAuth, { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: { email: { label: "Email", type: "email" }, password: { label: "Password", type: "password" } },
      async authorize(creds) {
        if (!creds?.email || !creds?.password) return null;

        const email = creds.email.trim().toLowerCase();    
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return null;

        const ok = await bcrypt.compare(creds.password, user.password);
        if (!ok) return null;

        return {
          id: user.id,
          email: user.email,
          role: String(user.role).toUpperCase(),   
          nom: user.nom,
        };
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = String((user as any).role).toUpperCase();
      if (!token.role && token.email) {
        const u = await prisma.user.findUnique({
          where: { email: String(token.email).toLowerCase() },
          select: { role: true },
        });
        if (u) token.role = String(u.role).toUpperCase();
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) (session.user as any).role = token.role;
      return session;
    },
  },
  pages: { signIn: "/connecter" },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
