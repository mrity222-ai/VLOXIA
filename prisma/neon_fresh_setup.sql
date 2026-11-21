-- =====================================================================
-- VLOXIA Complete Database Schema & Initial Seed Data for Neon PostgreSQL
-- Covers All 9 Tables with All 100+ Columns, Constraints & Defaults
-- =====================================================================

-- 1. Table: AdminUser
CREATE TABLE IF NOT EXISTS "AdminUser" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'ADMIN',
    "resetOtp" TEXT,
    "otpExpiresAt" TIMESTAMP(3),
    "resetToken" TEXT,
    "resetTokenExpiresAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AdminUser_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "AdminUser_email_key" ON "AdminUser"("email");

-- 2. Table: Inquiry (Contact Forms, Quotes, Partner Leads)
CREATE TABLE IF NOT EXISTS "Inquiry" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'GENERAL',
    "fullName" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "solution" TEXT,
    "customerType" TEXT,
    "city" TEXT,
    "companyName" TEXT,
    "message" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'NEW',
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Inquiry_pkey" PRIMARY KEY ("id")
);

-- 3. Table: Product (Hardware Marketplace)
CREATE TABLE IF NOT EXISTS "Product" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "tagline" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "categoryLabel" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "originalPrice" DOUBLE PRECISION,
    "rating" DOUBLE PRECISION NOT NULL DEFAULT 5.0,
    "reviewsCount" INTEGER NOT NULL DEFAULT 0,
    "inStock" BOOLEAN NOT NULL DEFAULT true,
    "stockQuantity" INTEGER NOT NULL DEFAULT 10,
    "warranty" TEXT NOT NULL,
    "specsJson" TEXT NOT NULL DEFAULT '{}',
    "highlightsJson" TEXT NOT NULL DEFAULT '[]',
    "image" TEXT NOT NULL,
    "imagesJson" TEXT NOT NULL DEFAULT '[]',
    "badge" TEXT,
    "isPublished" BOOLEAN NOT NULL DEFAULT true,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "Product_slug_key" ON "Product"("slug");

-- 4. Table: Order (Razorpay E-commerce Transactions)
CREATE TABLE IF NOT EXISTS "Order" (
    "id" TEXT NOT NULL,
    "orderNumber" TEXT NOT NULL,
    "razorpayOrderId" TEXT,
    "razorpayPaymentId" TEXT,
    "customerName" TEXT NOT NULL,
    "customerPhone" TEXT NOT NULL,
    "customerEmail" TEXT,
    "customerCity" TEXT,
    "totalAmount" DOUBLE PRECISION NOT NULL,
    "paymentStatus" TEXT NOT NULL DEFAULT 'PAID',
    "fulfillmentStatus" TEXT NOT NULL DEFAULT 'PROCESSING',
    "itemsSnapshotJson" TEXT NOT NULL DEFAULT '[]',
    "trackingNumber" TEXT,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Order_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "Order_orderNumber_key" ON "Order"("orderNumber");

-- 5. Table: Service (Solutions & Services CMS)
CREATE TABLE IF NOT EXISTS "Service" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "subtitle" TEXT,
    "description" TEXT NOT NULL,
    "pointsJson" TEXT NOT NULL DEFAULT '[]',
    "icon" TEXT,
    "bannerImage" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isVisible" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "Service_slug_key" ON "Service"("slug");

-- 6. Table: ClientLogo (Technology Partners & OEMs)
CREATE TABLE IF NOT EXISTS "ClientLogo" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "logoUrl" TEXT NOT NULL,
    "websiteUrl" TEXT,
    "category" TEXT NOT NULL DEFAULT 'TECHNOLOGY_PARTNER',
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ClientLogo_pkey" PRIMARY KEY ("id")
);

-- 7. Table: ShopBanner (Hero Editorial Banners)
CREATE TABLE IF NOT EXISTS "ShopBanner" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT,
    "ctaText" TEXT NOT NULL DEFAULT 'Explore the Collections',
    "ctaLink" TEXT NOT NULL DEFAULT '#catalog-grid',
    "badge" TEXT,
    "imageUrl" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ShopBanner_pkey" PRIMARY KEY ("id")
);

-- 8. Table: Category (Marketplace Categories)
CREATE TABLE IF NOT EXISTS "Category" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "description" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Category_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX IF NOT EXISTS "Category_slug_key" ON "Category"("slug");

-- 9. Table: SystemSetting (Global Configuration & API Keys)
CREATE TABLE IF NOT EXISTS "SystemSetting" (
    "id" TEXT NOT NULL DEFAULT 'global_config',
    "smtpHost" TEXT DEFAULT 'smtp.gmail.com',
    "smtpPort" INTEGER DEFAULT 587,
    "smtpUser" TEXT,
    "smtpPass" TEXT,
    "smtpFrom" TEXT,
    "razorpayKeyId" TEXT,
    "razorpayKeySecret" TEXT,
    "razorpayWebhookSecret" TEXT,
    "socialLinkedin" TEXT DEFAULT '',
    "socialInstagram" TEXT DEFAULT '',
    "socialFacebook" TEXT DEFAULT '',
    "socialYoutube" TEXT DEFAULT '',
    "socialTwitter" TEXT DEFAULT '',
    "socialWhatsapp" TEXT DEFAULT '',
    "enableWhatsAppWidget" BOOLEAN DEFAULT true,
    "enableAiBotWidget" BOOLEAN DEFAULT true,
    "whatsappGreeting" TEXT DEFAULT 'Hi VLOXIA Team, I would like to inquire about clean energy solutions.',
    "aiBotWelcomeMsg" TEXT DEFAULT 'Hello! I am VLOXIA''s AI Energy Assistant. How can I assist you with Solar, EV Charging, or Batteries today?',
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SystemSetting_pkey" PRIMARY KEY ("id")
);

-- =====================================================================
-- INITIAL SEED DATA
-- =====================================================================

-- Seed 1: Super Admin User (admin@vloxia.in / Admin@Vloxia2026)
INSERT INTO "AdminUser" ("id", "email", "name", "passwordHash", "role", "createdAt", "updatedAt")
VALUES (
    'admin_seed_001',
    'admin@vloxia.in',
    'VLOXIA Administrator',
    '$2a$10$wT3WfNqfG5lO55xLzY5JkeFf8c5mUvWq5XJ3rF9m.T.6Zk8rY7jWa', -- Admin@Vloxia2026
    'SUPER_ADMIN',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
ON CONFLICT ("email") DO NOTHING;

-- Seed 2: Tier-1 Technology Partners
INSERT INTO "ClientLogo" ("id", "name", "logoUrl", "websiteUrl", "category", "sortOrder", "isActive", "createdAt", "updatedAt")
VALUES
    ('logo_1', 'Tata Power Solaroof', '/partners/tatapower.png', 'https://www.tatapower.com', 'Tier-1 Rooftop Solar & EV', 1, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('logo_2', 'Waaree Energies', '/partners/waaree.png', 'https://www.waaree.com', 'India''s #1 Solar PV Modules', 2, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('logo_3', 'Emmvee Solar', '/partners/emmvee.png', 'https://www.emmvee.com', 'High-Efficiency PV Systems', 3, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('logo_4', 'Rayzon Solar', '/partners/rayzon.png', 'https://www.rayzonsolar.com', 'TOPCon & Mono PERC Panels', 4, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('logo_5', 'Websol Energy System', '/partners/websol.png', 'https://www.webelsolar.com', 'PV Crystalline Cells & Modules', 5, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('logo_6', 'Havells Solar', '/partners/havells.svg', 'https://www.havells.com', 'Inverters & HT Switchgear', 6, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('logo_7', 'Delta Electronics', '/partners/delta.svg', 'https://www.deltaelectronicsindia.com', 'EV Chargers & Power Electronics', 7, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT ("id") DO NOTHING;

-- Seed 3: Categories
INSERT INTO "Category" ("id", "name", "slug", "imageUrl", "description", "sortOrder", "isActive", "createdAt", "updatedAt")
VALUES
    ('cat_1', 'EV Fast Chargers', 'ev-charging', 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=600&q=80', 'AC Wallboxes & DC Ultra-fast commercial chargers', 1, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_2', 'Solar Panels', 'power-solar', 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80', 'High-efficiency Tier-1 monocrystalline & TOPCon solar arrays', 2, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_3', 'Lithium Storage', 'battery-storage', 'https://images.unsplash.com/photo-1558441719-8b489c63f7d1?auto=format&fit=crop&w=600&q=80', 'LiFePO4 modular energy storage with smart BMS', 3, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_4', 'Smart Inverters', 'smart-inverters', 'https://images.unsplash.com/photo-1548611716-ad01fbf9df24?auto=format&fit=crop&w=600&q=80', 'Hybrid dual-MPPT inverters with zero transfer latency', 4, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_5', 'Accessories & Cables', 'accessories', 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80', 'Type 2 heavy-duty guns, isolators & surge protection switchgear', 5, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('cat_6', 'Commercial EPC', 'commercial', 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=600&q=80', 'Turnkey captive solar arrays and fleet depot electrification', 6, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
ON CONFLICT ("id") DO NOTHING;
