import { defineConfig } from "drizzle-kit";

// Use Replit PostgreSQL database (working) instead of broken Supabase
const databaseUrl = `postgresql://${process.env.PGUSER}:${process.env.PGPASSWORD}@${process.env.PGHOST}:${process.env.PGPORT}/${process.env.PGDATABASE}`;

if (!databaseUrl || !process.env.PGHOST) {
  throw new Error("Replit PostgreSQL database not configured properly. Check PGHOST, PGUSER, PGPASSWORD, PGPORT, PGDATABASE environment variables.");
}

export default defineConfig({
  out: "./migrations",
  schema: "./shared/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
});
