import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

const products = [
  { id: "product-manager", name: "Product Manager AI", status: "active", description: "Produktvision, Anforderungen, Roadmaps und Priorisierung." },
  { id: "market-intelligence", name: "Market Intelligence", status: "planned", description: "Markt-, Wettbewerbs- und Chancenanalysen." },
  { id: "business-builder", name: "Business Builder", status: "planned", description: "Geschäftsmodelle, Validierung und Umsetzung." },
  { id: "marketing-engine", name: "Marketing Engine", status: "planned", description: "Kampagnen, Inhalte, Vertrieb und Automatisierung." },
  { id: "finance-analytics", name: "Finance & Analytics", status: "planned", description: "Umsatz, Kosten, Liquidität und Kennzahlen." },
];

try {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL fehlt. Seed wurde nicht ausgeführt.");
  }
  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.id },
      update: { name: product.name, description: product.description },
      create: product,
    });
  }
  console.log(`Seeded ${products.length} VEKTOR OS products.`);
} finally {
  await prisma.$disconnect();
}
