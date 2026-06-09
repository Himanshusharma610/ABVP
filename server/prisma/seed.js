const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create default admin account
  const hashedPassword = await bcrypt.hash("AUMPGWALIOR@2026", 12);

  const admin = await prisma.admin.upsert({
    where: { username: "AUMPGWALIOR" },
    update: {
      password: hashedPassword,
    },
    create: {
      username: "AUMPGWALIOR",
      password: hashedPassword,
      name: "System Administrator",
    },
  });

  console.log(`✅ Admin created/updated: ${admin.username} (password: AUMPGWALIOR@2026)`);

  // Create some sample complaints for demo
  const sampleComplaints = [
    {
      ticketId: "GRV-DEMO01",
      title: "Wi-Fi not working in Hostel Block B",
      description:
        "The Wi-Fi has been down in Hostel Block B for the past 3 days. Students are unable to attend online classes and complete assignments. Multiple complaints to the hostel warden have gone unanswered.",
      category: "HOSTEL",
      status: "PENDING",
      isAnonymous: false,
      studentId: "STU2024001",
    },
    {
      ticketId: "GRV-DEMO02",
      title: "Broken benches in Lecture Hall 5",
      description:
        "Several benches in Lecture Hall 5 are broken and pose safety risks. At least 10 seats are unusable. This has been an issue since last semester.",
      category: "INFRASTRUCTURE",
      status: "UNDER_REVIEW",
      isAnonymous: false,
      studentId: "STU2024015",
      adminRemark: "Maintenance team has been notified. Inspection scheduled.",
    },
    {
      ticketId: "GRV-DEMO03",
      title: "Unfair grading in Mathematics course",
      description:
        "The grading criteria for the mid-semester exam was not transparent. Many students received unexpectedly low marks without proper explanation.",
      category: "ACADEMICS",
      status: "RESOLVED",
      isAnonymous: true,
      studentId: null,
      adminRemark:
        "The matter has been discussed with the department head. A re-evaluation will be conducted and updated marks will be published.",
    },
    {
      ticketId: "GRV-DEMO04",
      title: "Ragging incident near sports complex",
      description:
        "Senior students were seen intimidating freshers near the sports complex area during evening hours. This needs immediate attention.",
      category: "RAGGING",
      status: "UNDER_REVIEW",
      isAnonymous: true,
      studentId: null,
      adminRemark: "Anti-ragging committee has been alerted. Investigation in progress.",
    },
  ];

  for (const complaint of sampleComplaints) {
    await prisma.complaint.upsert({
      where: { ticketId: complaint.ticketId },
      update: {},
      create: complaint,
    });
  }

  console.log(`✅ ${sampleComplaints.length} sample complaints created`);
  console.log("\n🎉 Seeding complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
