const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function seedFreshDatabase() {
  console.log('==================================================');
  console.log('SEEDING FRESH NEON POSTGRESQL DATABASE');
  console.log('==================================================\n');

  try {
    await prisma.$connect();
    console.log('✓ Connected to Neon PostgreSQL database!\n');

    // 1. Seed Super Admin
    console.log('1. Creating Super Admin User...');
    const adminEmail = 'admin@vloxia.in';
    const passwordHash = await bcrypt.hash('Admin@Vloxia2026', 10);
    
    await prisma.adminUser.upsert({
      where: { email: adminEmail },
      update: {
        passwordHash,
        name: 'VLOXIA Administrator',
        role: 'SUPER_ADMIN',
      },
      create: {
        email: adminEmail,
        name: 'VLOXIA Administrator',
        passwordHash,
        role: 'SUPER_ADMIN',
      },
    });
    console.log('   ✓ Super Admin ready: admin@vloxia.in / Admin@Vloxia2026');

    // 2. Seed Tier-1 OEM & Partner Logos
    console.log('\n2. Seeding Technology Partner Logos...');
    const PARTNER_LOGOS = [
      { name: 'Tata Power Solaroof', logoUrl: '/partners/tatapower.png', websiteUrl: 'https://www.tatapower.com', category: 'Tier-1 Rooftop Solar & EV', sortOrder: 1 },
      { name: 'Waaree Energies', logoUrl: '/partners/waaree.png', websiteUrl: 'https://www.waaree.com', category: "India's #1 Solar PV Modules", sortOrder: 2 },
      { name: 'Emmvee Solar', logoUrl: '/partners/emmvee.png', websiteUrl: 'https://www.emmvee.com', category: 'High-Efficiency PV Systems', sortOrder: 3 },
      { name: 'Rayzon Solar', logoUrl: '/partners/rayzon.png', websiteUrl: 'https://www.rayzonsolar.com', category: 'TOPCon & Mono PERC Panels', sortOrder: 4 },
      { name: 'Websol Energy System', logoUrl: '/partners/websol.png', websiteUrl: 'https://www.webelsolar.com', category: 'PV Crystalline Cells & Modules', sortOrder: 5 },
      { name: 'Havells Solar', logoUrl: '/partners/havells.svg', websiteUrl: 'https://www.havells.com', category: 'Inverters & HT Switchgear', sortOrder: 6 },
      { name: 'Delta Electronics', logoUrl: '/partners/delta.svg', websiteUrl: 'https://www.deltaelectronicsindia.com', category: 'EV Chargers & Power Electronics', sortOrder: 7 },
    ];

    for (const partner of PARTNER_LOGOS) {
      const existing = await prisma.clientLogo.findFirst({ where: { name: partner.name } });
      if (!existing) {
        await prisma.clientLogo.create({ data: partner });
      }
    }
    console.log(`   ✓ Seeded ${PARTNER_LOGOS.length} Tier-1 partner logos.`);

    // 3. Seed Shop Top Categories
    console.log('\n3. Seeding Product Categories...');
    const CATEGORIES = [
      { name: 'EV Fast Chargers', slug: 'ev-charging', imageUrl: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=600&q=80', description: 'AC Wallboxes & DC Ultra-fast commercial chargers', sortOrder: 1 },
      { name: 'Solar Panels', slug: 'power-solar', imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80', description: 'High-efficiency Tier-1 monocrystalline & TOPCon solar arrays', sortOrder: 2 },
      { name: 'Lithium Storage', slug: 'battery-storage', imageUrl: 'https://images.unsplash.com/photo-1558441719-8b489c63f7d1?auto=format&fit=crop&w=600&q=80', description: 'LiFePO4 modular energy storage with smart BMS', sortOrder: 3 },
      { name: 'Smart Inverters', slug: 'smart-inverters', imageUrl: 'https://images.unsplash.com/photo-1548611716-ad01fbf9df24?auto=format&fit=crop&w=600&q=80', description: 'Hybrid dual-MPPT inverters with zero transfer latency', sortOrder: 4 },
      { name: 'Accessories & Cables', slug: 'accessories', imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80', description: 'Type 2 heavy-duty guns, isolators & surge protection switchgear', sortOrder: 5 },
      { name: 'Commercial EPC', slug: 'commercial', imageUrl: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=600&q=80', description: 'Turnkey captive solar arrays and fleet depot electrification', sortOrder: 6 },
    ];

    for (const cat of CATEGORIES) {
      await prisma.category.upsert({
        where: { slug: cat.slug },
        update: cat,
        create: cat,
      });
    }
    console.log(`   ✓ Seeded ${CATEGORIES.length} store categories.`);

    // 4. Seed Shop Hero Editorial Banners
    console.log('\n4. Seeding Shop Banners...');
    const SHOP_BANNERS = [
      {
        title: 'Timeless Clean Energy,\nConscious Choices.',
        subtitle: 'Sustainably designed, high-efficiency solar, EV charging, and storage solutions built to stand the test of time.',
        ctaText: 'Explore the Collections',
        ctaLink: '#catalog-grid',
        badge: 'VLOXIA Hardware Marketplace',
        imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1600&q=80',
        sortOrder: 1,
      },
      {
        title: 'Next-Gen EV Fast Charging,\nEngineered for High Uptime.',
        subtitle: 'Commercial AC Wallboxes & DC Ultra-fast corridors with cloud CMS telemetry, RFID access, and dynamic load balancing.',
        ctaText: 'Explore Fast Chargers',
        ctaLink: '#catalog-grid',
        badge: 'Commercial & Fleet Charging',
        imageUrl: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1600&q=80',
        sortOrder: 2,
      },
      {
        title: 'Automotive-Grade Lithium Storage,\nZero-Maintenance Reliability.',
        subtitle: '6,000+ cycle LiFePO4 battery packs with intelligent BMS balancing and smart hybrid inverters.',
        ctaText: 'Explore Energy Storage',
        ctaLink: '#catalog-grid',
        badge: 'Tier-1 Lithium BESS',
        imageUrl: 'https://images.unsplash.com/photo-1558441719-8b489c63f7d1?auto=format&fit=crop&w=1600&q=80',
        sortOrder: 3,
      },
    ];

    for (const banner of SHOP_BANNERS) {
      const existing = await prisma.shopBanner.findFirst({ where: { title: banner.title } });
      if (!existing) {
        await prisma.shopBanner.create({ data: banner });
      }
    }
    console.log(`   ✓ Seeded ${SHOP_BANNERS.length} editorial banners.`);

    // 5. Seed Core Hardware Products
    console.log('\n5. Seeding Hardware Products Catalog...');
    const PRODUCTS = [
      {
        id: 'vloxia-dual-22kw-ac-charger',
        slug: 'vloxia-dual-22kw-ac-charger',
        name: 'VLOXIA Pro 22kW Dual-Gun Commercial AC Charger',
        tagline: 'OCPP 1.6J Cloud CMS | RFID Tap & Charge | Type 2 Guns',
        category: 'ev-charging',
        categoryLabel: 'EV Fast Chargers',
        price: 84999,
        originalPrice: 110000,
        rating: 4.9,
        reviewsCount: 38,
        inStock: true,
        stockQuantity: 15,
        warranty: '3 Years Comprehensive OEM Warranty',
        specsJson: JSON.stringify({ 'Rated Power': '22 kW (11kW x 2)', 'Input Voltage': '415V AC ± 10% 3-Phase', 'Connector': 'Dual Type-2 IEC 62196-2 Guns', 'Connectivity': '4G LTE / Wi-Fi / Ethernet', 'Protection': 'IP65 & IK10 Rugged Weatherproof' }),
        highlightsJson: JSON.stringify(['Simultaneous charging of 2 EVs with dynamic load management', 'Built-in MID certified energy meter for precise billing', 'RFID reader with contactless instant authorization', 'Universal compatibility with all Indian electric four-wheelers']),
        image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80',
        imagesJson: JSON.stringify(['https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80']),
        badge: 'Bestseller',
        isPublished: true,
        isFeatured: true,
      },
      {
        id: 'vloxia-60kw-dc-fast-charger',
        slug: 'vloxia-60kw-dc-fast-charger',
        name: 'VLOXIA Hyper 60kW DC Dual-Gun Fast Charger',
        tagline: 'Dual CCS2 Connectors | 200V-1000V Ultrawide | 96% Efficiency',
        category: 'ev-charging',
        categoryLabel: 'EV Fast Chargers',
        price: 785000,
        originalPrice: 920000,
        rating: 5.0,
        reviewsCount: 19,
        inStock: true,
        stockQuantity: 6,
        warranty: '5 Years Warranty with 24/7 SLA Support',
        specsJson: JSON.stringify({ 'Rated Power': '60 kW Constant Output', 'Output Voltage': '200V - 1000V DC Ultrawide', 'Connector': 'Dual CCS2 Heavy Duty Guns', 'Efficiency': '≥ 96% Peak Power Conversion', 'Display': '10.1-inch High-Brightness Touchscreen' }),
        highlightsJson: JSON.stringify(['Charges typical 40kWh EV from 20% to 80% in under 35 minutes', 'Integrated liquid/forced-air hybrid thermal cooling', 'Automated POS card swiper & QR code cloud payment gateway', 'CEA & AIS-138 compliant safety interlocks']),
        image: 'https://images.unsplash.com/photo-1558441719-8b489c63f7d1?auto=format&fit=crop&w=800&q=80',
        imagesJson: JSON.stringify(['https://images.unsplash.com/photo-1558441719-8b489c63f7d1?auto=format&fit=crop&w=800&q=80']),
        badge: 'Highway Special',
        isPublished: true,
        isFeatured: true,
      },
      {
        id: 'vloxia-10kwh-lifepo4-battery',
        slug: 'vloxia-10kwh-lifepo4-battery',
        name: 'VLOXIA PowerWall 10.24kWh Lithium LiFePO4 Energy Storage',
        tagline: '6000+ Cycles @ 90% DoD | 51.2V 200Ah | Smart Cloud BMS',
        category: 'battery-storage',
        categoryLabel: 'Lithium Storage',
        price: 215000,
        originalPrice: 260000,
        rating: 4.8,
        reviewsCount: 27,
        inStock: true,
        stockQuantity: 12,
        warranty: '10 Years Pro-Rata Manufacturer Warranty',
        specsJson: JSON.stringify({ 'Nominal Capacity': '10.24 kWh (51.2V 200Ah)', 'Battery Chemistry': 'Automotive Grade LiFePO4 Prismatic Cells', 'Cycle Life': '≥ 6,000 Cycles @ 0.5C 25°C', 'Max Discharge Current': '100A Continuous', 'Communication': 'CAN / RS485 / Bluetooth' }),
        highlightsJson: JSON.stringify(['Zero maintenance wall-mountable aesthetic aluminium enclosure', 'Smart BMS with cell-level active temperature balancing', 'Plug-and-play compatible with all leading hybrid inverters', 'Scalable up to 15 units in parallel (153.6 kWh total capacity)']),
        image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
        imagesJson: JSON.stringify(['https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80']),
        badge: '10 Yrs Warranty',
        isPublished: true,
        isFeatured: true,
      },
      {
        id: 'vloxia-550w-bifacial-solar-module',
        slug: 'vloxia-550w-bifacial-solar-module',
        name: 'VLOXIA Ultra 550W Bifacial TOPCon Mono Glass-Glass Solar Panel',
        tagline: 'Tier-1 Certified | 22.8% Module Efficiency | 30 Yrs Performance',
        category: 'power-solar',
        categoryLabel: 'Solar Panels',
        price: 13999,
        originalPrice: 175000,
        rating: 4.9,
        reviewsCount: 52,
        inStock: true,
        stockQuantity: 100,
        warranty: '12 Yrs Product + 30 Yrs Linear Output Warranty',
        specsJson: JSON.stringify({ 'Max Power (Pmax)': '550 Watts', 'Module Efficiency': '22.8%', 'Bifaciality Factor': '80% ± 5% Rear Gain', 'Dimensions': '2278 x 1134 x 35 mm', 'Front/Back Glass': '2.0mm Dual Heat Strengthened Glass' }),
        highlightsJson: JSON.stringify(['Generates up to 25% additional energy from ground albedo reflection', 'Anti-PID & zero light-induced degradation (LID)', 'Designed for heavy snow (5400 Pa) and high wind load (2400 Pa)', 'MNRE approved and certified for rooftop subsidy claims']),
        image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
        imagesJson: JSON.stringify(['https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80']),
        badge: 'TOPCon Tech',
        isPublished: true,
        isFeatured: true,
      },
    ];

    for (const prod of PRODUCTS) {
      await prisma.product.upsert({
        where: { slug: prod.slug },
        update: prod,
        create: prod,
      });
    }
    console.log(`   ✓ Seeded ${PRODUCTS.length} hardware products.`);

    console.log('\n==================================================');
    console.log('DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('==================================================');

  } catch (err) {
    console.error('Fatal Seeding Error:', err);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seedFreshDatabase();
