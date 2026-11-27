import type { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
      adminId?: string;
    } & DefaultSession["user"];
  }

  interface User {
    role?: string;
    adminId?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    uid?: string;
    role?: string;
    adminId?: string;
  }
}
