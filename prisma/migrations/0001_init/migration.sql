CREATE TYPE "InquiryStatus" AS ENUM ('NEW','CONTACTED','UNDER_DISCUSSION','QUOTATION_SENT','CONFIRMED','COMPLETED','CANCELLED');

CREATE TABLE "Inquiry" (
  "id" TEXT NOT NULL,
  "reference" TEXT NOT NULL,
  "dedupeKey" TEXT NOT NULL,
  "ipHash" TEXT NOT NULL,
  "status" "InquiryStatus" NOT NULL DEFAULT 'NEW',
  "fullName" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "whatsapp" TEXT NOT NULL,
  "city" TEXT NOT NULL,
  "country" TEXT NOT NULL,
  "eventType" TEXT NOT NULL,
  "eventDate" DATE NOT NULL,
  "altDate" DATE,
  "location" TEXT NOT NULL,
  "guests" INTEGER NOT NULL,
  "setting" TEXT NOT NULL,
  "duration" TEXT NOT NULL,
  "requirements" TEXT[],
  "otherNeeds" TEXT,
  "budget" TEXT,
  "description" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Inquiry_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "InquiryNote" (
  "id" TEXT NOT NULL,
  "inquiryId" TEXT NOT NULL,
  "body" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "InquiryNote_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Inquiry_reference_key" ON "Inquiry"("reference");
CREATE UNIQUE INDEX "Inquiry_dedupeKey_key" ON "Inquiry"("dedupeKey");
CREATE INDEX "Inquiry_status_createdAt_idx" ON "Inquiry"("status","createdAt");
CREATE INDEX "Inquiry_ipHash_createdAt_idx" ON "Inquiry"("ipHash","createdAt");
CREATE INDEX "InquiryNote_inquiryId_idx" ON "InquiryNote"("inquiryId");
ALTER TABLE "InquiryNote" ADD CONSTRAINT "InquiryNote_inquiryId_fkey" FOREIGN KEY ("inquiryId") REFERENCES "Inquiry"("id") ON DELETE CASCADE ON UPDATE CASCADE;
