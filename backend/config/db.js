// db/index.js or wherever you configure DB
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import * as schema from "../models/schema.js"; // adjust to actual schema path

// Create Neon HTTP client
const sql = neon(process.env.DATABASE_URL);

// Create Drizzle instance with Neon
const db = drizzle(sql, { schema });

export { db, sql };
