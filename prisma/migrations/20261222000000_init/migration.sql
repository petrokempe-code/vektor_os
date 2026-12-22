-- Initial VEKTOR OS portfolio schema.
CREATE TYPE "ProductStatus" AS ENUM ('active', 'planned', 'paused');
CREATE TYPE "TaskStatus" AS ENUM ('todo', 'doing', 'done');

CREATE TABLE "Product" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "description" TEXT NOT NULL DEFAULT '',
  "status" "ProductStatus" NOT NULL DEFAULT 'planned',
  "monthlyRevenueCents" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "BacklogTask" (
  "id" TEXT NOT NULL,
  "productId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL DEFAULT '',
  "impact" INTEGER NOT NULL,
  "confidence" INTEGER NOT NULL,
  "effort" DOUBLE PRECISION NOT NULL,
  "score" DOUBLE PRECISION NOT NULL,
  "status" "TaskStatus" NOT NULL DEFAULT 'todo',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "BacklogTask_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "RoadmapMilestone" (
  "id" TEXT NOT NULL,
  "productId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL DEFAULT '',
  "dueDate" TIMESTAMP(3),
  "completedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "RoadmapMilestone_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "Product_status_idx" ON "Product"("status");
CREATE INDEX "BacklogTask_productId_status_idx" ON "BacklogTask"("productId", "status");
CREATE INDEX "BacklogTask_score_idx" ON "BacklogTask"("score");
CREATE INDEX "RoadmapMilestone_productId_dueDate_idx" ON "RoadmapMilestone"("productId", "dueDate");

ALTER TABLE "BacklogTask"
  ADD CONSTRAINT "BacklogTask_productId_fkey"
  FOREIGN KEY ("productId") REFERENCES "Product"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "RoadmapMilestone"
  ADD CONSTRAINT "RoadmapMilestone_productId_fkey"
  FOREIGN KEY ("productId") REFERENCES "Product"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;
