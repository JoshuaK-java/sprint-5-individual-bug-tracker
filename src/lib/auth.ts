import { AuthOptions, DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    user: {
      sub?: string;
      role?: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    role?: string;
  }
}

export const authOptions: AuthOptions = {
  providers: [
    {
      id: "auth2",
      name: "Auth²",
      type: "oauth",
      wellKnown:
        "https://tcss-460-iam.onrender.com/.well-known/openid-configuration",
      clientId: process.env.AUTH2_CLIENT_ID!,
      clientSecret: process.env.AUTH2_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: "openid profile email",
          audience: process.env.AUTH2_AUDIENCE!,
        },
      },
      idToken: true,
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name ?? profile.email?.split("@")[0] ?? "User",
          email: profile.email ?? `${profile.sub}@placeholder.local`,
        };
      },
    },
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account) {
        token.accessToken = account.access_token;
        token.role =
          ((profile as Record<string, unknown>)?.role as string) ?? "User";
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.user.sub = token.sub;
      session.user.role = token.role;
      return session;
    },
  },
  pages: {
    signIn: "/auth/signin",
  },
};
