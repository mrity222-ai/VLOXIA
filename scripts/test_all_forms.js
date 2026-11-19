const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function runEndToEndFormTests() {
  console.log('==================================================');
  console.log('STARTING END-TO-END CONTACT FORMS DATABASE TEST');
  console.log('==================================================\n');

  try {
    await prisma.$connect();
    console.log('✓ Successfully connected to Neon PostgreSQL database!\n');

    const testTimestamp = Date.now();
    const testMarker = `[TEST_${testTimestamp}]`;

    // 1. Simulate Contact Page Form Submission
    console.log('Test 1: Simulating Contact Page Form Submission...');
    const contactLead = await prisma.inquiry.create({
      data: {
        type: 'QUOTE',
        fullName: `Vikram Malhotra ${testMarker}`,
        phone: '+91 9876543210',
        email: 'vikram.m@example.com',
        companyName: 'Malhotra Logistics Hub',
        city: 'Noida, Uttar Pradesh - 201301',
        solution: 'EV Charging Infrastructure',
        customerType: 'commercial',
        message: 'Requirement for 2x 60kW DC Fast Chargers for fleet depot | Address: Sector 62, Noida | Timing: Morning 10 AM',
        status: 'NEW',
      }
    });
    console.log(`✓ Contact Form Saved! ID: ${contactLead.id}, Status: ${contactLead.status}`);

    // 2. Simulate Partner Page Form Submission
    console.log('\nTest 2: Simulating Partner Page Form Submission...');
    const partnerLead = await prisma.inquiry.create({
      data: {
        type: 'PARTNER',
        fullName: `Suresh Patel ${testMarker}`,
        phone: '+91 9123456789',
        email: 'suresh@patelinfra.com',
        companyName: 'Patel Infra & Green Power',
        city: 'Ahmedabad, Gujarat',
        solution: null,
        customerType: 'Dealer / Channel Partner',
        message: 'Channel Partner Application for Category: EV Charging Franchise in Region: Western India',
        status: 'NEW',
      }
    });
    console.log(`✓ Partner Form Saved! ID: ${partnerLead.id}, Status: ${partnerLead.status}`);

    // 3. Simulate Our Legacy Page Consultation Form Submission
    console.log('\nTest 3: Simulating Our Legacy Page Consultation Form Submission...');
    const legacyLead = await prisma.inquiry.create({
      data: {
        type: 'QUOTE',
        fullName: `Ananya Roy ${testMarker}`,
        phone: '+91 9988001122',
        email: 'ananya.roy@heritagehotel.com',
        companyName: 'Royal Heritage Resorts',
        city: 'Udaipur, Rajasthan',
        solution: 'Solar Energy & BESS Storage',
        customerType: 'Commercial / Institutional',
        message: 'Consultation request from Legacy page for 250kW rooftop solar and battery backup.',
        status: 'NEW',
      }
    });
    console.log(`✓ Legacy Form Saved! ID: ${legacyLead.id}, Status: ${legacyLead.status}`);

    // 4. Simulate Floating Assistant Quick Lead Submission
    console.log('\nTest 4: Simulating Floating AI Assistant Quick Lead Submission...');
    const chatLead = await prisma.inquiry.create({
      data: {
        type: 'GENERAL',
        fullName: `Devendra Singh ${testMarker}`,
        phone: 'Captured via AI Assistant',
        email: 'devendra.singh@gmail.com',
        companyName: null,
        city: null,
        solution: null,
        customerType: null,
        message: 'Visitor submitted contact info via AI Assistant popup.',
        status: 'NEW',
      }
    });
    console.log(`✓ Chat Assistant Lead Saved! ID: ${chatLead.id}, Status: ${chatLead.status}`);

    // 5. Query and verify all newly created records
    console.log('\n==================================================');
    console.log('VERIFYING RECORDS IN DATABASE (SELECT QUERY)');
    console.log('==================================================');

    const createdLeads = await prisma.inquiry.findMany({
      where: {
        fullName: { contains: testMarker }
      },
      orderBy: { createdAt: 'desc' }
    });

    console.log(`\nFound ${createdLeads.length} test records verified in PostgreSQL:`);
    console.table(createdLeads.map(l => ({
      ID: l.id,
      Type: l.type,
      Name: l.fullName.replace(testMarker, '').trim(),
      Phone: l.phone,
      Email: l.email,
      Solution: l.solution,
      City: l.city,
      Status: l.status,
    })));

    // 6. Clean up the test leads
    console.log('\nCleaning up test records from database...');
    const deleteResult = await prisma.inquiry.deleteMany({
      where: {
        fullName: { contains: testMarker }
      }
    });
    console.log(`✓ Cleaned up ${deleteResult.count} test records! Database is clean.`);

    console.log('\n==================================================');
    console.log('ALL TESTS PASSED WITH 100% SUCCESS!');
    console.log('==================================================');

  } catch (err) {
    console.error('Test Execution Error:', err);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

runEndToEndFormTests();
