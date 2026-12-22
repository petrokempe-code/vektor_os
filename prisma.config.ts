import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Prisma CLI operations (especially migrations) must bypass Neon's pooler.
    // Local development may use DATABASE_URL as a fallback.
    url:
      process.env.DIRECT_URL ??
      process.env.DATABASE_URL ??
      "postgresql://vektor:vektor@localhost:5432/vektor_os?schema=public",
  },
});
