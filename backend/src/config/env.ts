import dotenv from "dotenv";

dotenv.config();

type NodeEnvironment = "development" | "production" | "test";

function getRequiredEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function getNodeEnvironment(value: string | undefined): NodeEnvironment {
  if (value === "production" || value === "test") {
    return value;
  }

  return "development";
}

export const env = {
  PORT: Number(process.env.PORT || 5000),
  NODE_ENV: getNodeEnvironment(process.env.NODE_ENV),
  CLIENT_URL: getRequiredEnv("CLIENT_URL"),
  MONGODB_URI: getRequiredEnv("MONGODB_URI"),
  ACCESS_TOKEN_SECRET: getRequiredEnv("ACCESS_TOKEN_SECRET"),
  ACCESS_TOKEN_EXPIRES_IN: getRequiredEnv("ACCESS_TOKEN_EXPIRES_IN"),
  CLOUDINARY_CLOUD_NAME: getRequiredEnv("CLOUDINARY_CLOUD_NAME"),
  CLOUDINARY_API_KEY: getRequiredEnv("CLOUDINARY_API_KEY"),
  CLOUDINARY_API_SECRET: getRequiredEnv("CLOUDINARY_API_SECRET"),
  GEMINI_API_KEY: getRequiredEnv("GEMINI_API_KEY"),
} as const;
