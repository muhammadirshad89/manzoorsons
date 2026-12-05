-- Additive only: creates new tables, changes and removes nothing existing.
CREATE TABLE "AdminUser" (
  "id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AdminUser_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Session" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "LoginAttempt" (
  "id" TEXT NOT NULL,
  "key" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "LoginAttempt_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "GalleryItem" (
  "id" TEXT NOT NULL,
  "url" TEXT NOT NULL,
  "storageId" TEXT,
  "alt" TEXT NOT NULL,
  "caption" TEXT,
  "category" TEXT NOT NULL,
  "projectSlug" TEXT,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "published" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "GalleryItem_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "AdminUser_email_key" ON "AdminUser"("email");
CREATE INDEX "Session_userId_idx" ON "Session"("userId");
CREATE INDEX "LoginAttempt_key_createdAt_idx" ON "LoginAttempt"("key","createdAt");
CREATE UNIQUE INDEX "GalleryItem_url_key" ON "GalleryItem"("url");
CREATE INDEX "GalleryItem_published_sortOrder_idx" ON "GalleryItem"("published","sortOrder");
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "AdminUser"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- The existing bundled photographs, in their current display order.
INSERT INTO "GalleryItem" ("id","url","alt","category","projectSlug","sortOrder","updatedAt") VALUES
('seed-mehndi-orange-marquee','/images/mehndi-orange-marquee.webp','Mehndi marquee with orange canopy, truss and lounge seating','Mehndi','orange-marquee-mehndi',10,CURRENT_TIMESTAMP),
('seed-mehndi-swing-stage','/images/mehndi-swing-stage.webp','Aisle leading to a flower-decorated swing on a Mehndi stage','Mehndi','orange-marquee-mehndi',20,CURRENT_TIMESTAMP),
('seed-mehndi-blue-chandelier','/images/mehndi-blue-chandelier.webp','Tiered blue chandelier among hanging fairy lights','Mehndi','orange-marquee-mehndi',30,CURRENT_TIMESTAMP),
('seed-mehndi-dance-floor','/images/mehndi-dance-floor.webp','Dance floor surrounded by colourful drapes, lanterns and cushions','Mehndi','multicolour-dance-floor',40,CURRENT_TIMESTAMP),
('seed-marquee-light-chandeliers','/images/marquee-light-chandeliers.webp','White draped marquee with lit walkway leading to a wedding stage','Marquee','light-chandelier-marquee',50,CURRENT_TIMESTAMP),
('seed-marquee-lounge-floral-rings','/images/marquee-lounge-floral-rings.webp','Large marquee with hanging floral rings and cream sofas','Marquee','floral-ring-marquee',60,CURRENT_TIMESTAMP),
('seed-buffet-chafing-line','/images/buffet-chafing-line.webp','Buffet line with golden chafing dishes under draped bays','Marquee','floral-ring-marquee',70,CURRENT_TIMESTAMP),
('seed-themed-entrance-corridor','/images/themed-entrance-corridor.webp','Draped entrance corridor with attendants in royal costume','Marquee','floral-ring-marquee',80,CURRENT_TIMESTAMP),
('seed-green-wall-wedding-stage','/images/green-wall-wedding-stage.webp','Wedding stage with green wall, gold frames and chandeliers','Wedding','garden-wall-stage',90,CURRENT_TIMESTAMP),
('seed-silver-table-setting','/images/silver-table-setting.webp','Silver-framed dining table with floral centrepieces','Wedding','garden-wall-stage',100,CURRENT_TIMESTAMP),
('seed-garden-blossom-aisle','/images/garden-blossom-aisle.webp','Garden aisle lined with flower boxes and blossom trees','Wedding','pastel-garden-reception',110,CURRENT_TIMESTAMP),
('seed-garden-blue-drape-truss','/images/garden-blue-drape-truss.webp','Lawn dining under pale blue drapes at sunset','Wedding','pastel-garden-reception',120,CURRENT_TIMESTAMP),
('seed-floral-canopy-night-dining','/images/floral-canopy-night-dining.webp','Night dinner under a canopy of hanging white flowers','Dining','open-air-canopies',130,CURRENT_TIMESTAMP),
('seed-gold-chair-canopy-dusk','/images/gold-chair-canopy-dusk.webp','Gold chairs and white tables beside a lit canopy at dusk','Dining','open-air-canopies',140,CURRENT_TIMESTAMP),
('seed-banquet-gold-chargers','/images/banquet-gold-chargers.webp','Banquet table with gold chargers and candelabra','Dining','table-styling',150,CURRENT_TIMESTAMP),
('seed-long-table-floral-runner','/images/long-table-floral-runner.webp','Long table with a floral runner and pink napkins','Dining','table-styling',160,CURRENT_TIMESTAMP),
('seed-outdoor-cane-chair-setting','/images/outdoor-cane-chair-setting.webp','Gold cane-back chairs on carpets in an outdoor setting','Dining','table-styling',170,CURRENT_TIMESTAMP),
('seed-convocation-2017-stage','/images/convocation-2017-stage.webp','Convocation 2017 stage inside a large tent','Corporate','convocation-2017',180,CURRENT_TIMESTAMP),
('seed-convocation-2017-planting','/images/convocation-2017-planting.webp','Stage podium with tiered plants along the front','Corporate','convocation-2017',190,CURRENT_TIMESTAMP)
ON CONFLICT ("url") DO NOTHING;
