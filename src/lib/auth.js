import pool from "./db";
import { betterAuth } from "better-auth";

export const auth = betterAuth({
  database: pool,
  emailAndPassword: { enabled: true, disableSignUp: false },
  rateLimit: {
    enabled: true,
    window: 60,   // general limit: 60 seconds
    max: 100,     // 100 requests in that time
    customRules: {
      "/sign-in/email": { window: 60, max: 3 }, // login: 3 tries per minute
    },
  },
});