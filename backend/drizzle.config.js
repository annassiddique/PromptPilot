import "dotenv/config";

export default {
  schema: "./models/schema.js", // Path to your schema
  out: "./drizzle",                 // Output folder for generated types
  dbCredentials: {
    url: process.env.DATABASE_URL, // From .env
  },
  dialect: "postgresql",            // Required for Neon
};
