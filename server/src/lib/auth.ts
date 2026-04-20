import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "@prisma/client";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "./prisma";

const getAuthConfig = () => ({
  baseURL: "http://localhost:4000",
  trustedOrigins: ["http://localhost:3000"],
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  user: {
    modelName: "user", 
    fields: {
      id: "user_id",
      name: "username",
    }
  },
  session: {
    modelName: "session",
  },
  account: {
    modelName: "account",
  },
  verification: {
    modelName: "verification",
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    autoSignIn: true,
    minPasswordLength: 8,
    passwordValidator: {
      passwordMinLength: 8,
      passwordMaxLength: 30,
      validate: (password: string) => {
        const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;
        if (!specialCharRegex.test(password)) {
          return "Password must contain at least one special character";
        }
        return null;
      }
    }
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  plugins: [nextCookies()],
  
});

console.log(process.env.GOOGLE_CLIENT_ID)

export const auth = betterAuth(getAuthConfig());