import pool from "./db";
import { betterAuth } from "better-auth";

export const auth = betterAuth({
 database: pool,
 emailAndPassword: {
  enabled: true,
  disableSignUp: true,
}
});