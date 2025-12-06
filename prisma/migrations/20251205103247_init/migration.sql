-- CreateEnum
CREATE TYPE "LoanType" AS ENUM ('PERSONAL', 'EDUCATION', 'VEHICLE', 'HOME', 'CREDIT_LINE', 'DEBT_CONSOLIDATION');

-- CreateEnum
CREATE TYPE "ChatRole" AS ENUM ('user', 'assistant');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "displayName" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "loan_products" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "bank" TEXT NOT NULL,
    "type" "LoanType" NOT NULL,
    "rateAPR" DOUBLE PRECISION NOT NULL,
    "minIncome" DOUBLE PRECISION NOT NULL,
    "minCreditScore" INTEGER NOT NULL,
    "tenureMinMonths" INTEGER NOT NULL DEFAULT 6,
    "tenureMaxMonths" INTEGER NOT NULL DEFAULT 60,
    "processingFeePct" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "prepaymentAllowed" BOOLEAN NOT NULL DEFAULT true,
    "disbursalSpeed" TEXT NOT NULL DEFAULT 'standard',
    "docsLevel" TEXT NOT NULL DEFAULT 'standard',
    "summary" TEXT,
    "features" JSONB DEFAULT '[]',
    "faq" JSONB DEFAULT '[]',
    "terms" JSONB DEFAULT '{}',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "loan_products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "chat_messages" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "role" "ChatRole" NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "chat_messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "chat_messages_userId_idx" ON "chat_messages"("userId");

-- CreateIndex
CREATE INDEX "chat_messages_productId_idx" ON "chat_messages"("productId");

-- AddForeignKey
ALTER TABLE "chat_messages" ADD CONSTRAINT "chat_messages_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "chat_messages" ADD CONSTRAINT "chat_messages_productId_fkey" FOREIGN KEY ("productId") REFERENCES "loan_products"("id") ON DELETE CASCADE ON UPDATE CASCADE;
