const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testDb() {
  try {
    console.log('Testing Database connection...');
    await prisma.$connect();
    console.log('Successfully connected to Database!\n');

    // 1. Check all tables
    const tables = [
      { name: 'AdminUser', fn: () => prisma.adminUser.count() },
      { name: 'Inquiry', fn: () => prisma.inquiry.count() },
      { name: 'Order', fn: () => prisma.order.count() },
      { name: 'Product', fn: () => prisma.product.count() },
      { name: 'Service', fn: () => prisma.service.count() },
      { name: 'ClientLogo', fn: () => prisma.clientLogo.count() },
      { name: 'ShopBanner', fn: () => prisma.shopBanner.count() },
      { name: 'Category', fn: () => prisma.category.count() },
      { name: 'SystemSetting', fn: () => prisma.systemSetting.count() },
    ];

    console.log('=== TABLE EXISTENCE & RECORD COUNTS ===');
    for (const t of tables) {
      try {
        const count = await t.fn();
        console.log(`✓ Table [${t.name}]: EXISTS (Total Records: ${count})`);
      } catch (e) {
        console.error(`✗ Table [${t.name}]: FAILED / MISSING - ${e.message}`);
      }
    }

    // 2. Query columns of Inquiry table
    console.log('\n=== INQUIRY TABLE COLUMNS IN DATABASE ===');
    const inquiryCols = await prisma.$queryRaw`
      SELECT column_name, data_type, is_nullable, column_default
      FROM information_schema.columns
      WHERE table_name = 'Inquiry'
      ORDER BY ordinal_position;
    `;
    console.table(inquiryCols);

    // 3. Inspect latest 3 inquiries
    const recentInquiries = await prisma.inquiry.findMany({
      take: 3,
      orderBy: { createdAt: 'desc' }
    });
    console.log('\n=== LATEST INQUIRIES IN DATABASE ===');
    console.log(JSON.stringify(recentInquiries, null, 2));

  } catch (err) {
    console.error('Fatal Database Error:', err);
  } finally {
    await prisma.$disconnect();
  }
}

testDb();
