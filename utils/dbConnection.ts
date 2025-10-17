// utils/dbConnection.ts
import { Client } from "pg";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../.env") }); // Load environment variables from .env

export async function getDBConnection() {
  if (!process.env.DB_PASSWORD) {
    throw new Error("❌ DB_PASSWORD is missing in .env file");
  }

  const config: any = {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  };

  // Only add SSL if enabled
  if (process.env.DB_SSLMODE && process.env.DB_SSLMODE !== "disable") {
    config.ssl = { rejectUnauthorized: false };
  }

  const client = new Client(config);
  await client.connect();
  console.log("✅ Database connected successfully");
  return client;

  
}
