import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Prisma CLI operations (especially migrations) must bypass Neon's pooler.
    // Fail closed when no database URL is configured.
    url:
      process.env.DIRECT_URL ??
      process.env.DATABASE_URL ??
      "postgresql://unconfigured.invalid:5432/vektor_os?schema=public",
  },
});
