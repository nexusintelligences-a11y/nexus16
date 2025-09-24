import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from "@shared/schema";

// Use Replit PostgreSQL database environment variables (working) instead of broken Supabase
const connectionConfig = {
  host: process.env.PGHOST,
  port: parseInt(process.env.PGPORT || '5432'),
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
  ssl: false // Replit internal database doesn't need SSL
};

if (!connectionConfig.host || !connectionConfig.user || !connectionConfig.database) {
  throw new Error(
    "Replit PostgreSQL database not configured. Check PGHOST, PGUSER, PGPASSWORD, PGPORT, PGDATABASE environment variables.",
  );
}

export const pool = new Pool(connectionConfig);

export const db = drizzle({ client: pool, schema });