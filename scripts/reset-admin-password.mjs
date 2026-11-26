import password from "@inquirer/password";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";
import { config } from "dotenv";

config({ quiet: true });

async function createAdmin() {
  const username = process.argv[2]?.trim();
  if (!username || username.length < 3 || process.argv.length !== 3) {
    console.error("Χρήση: npm run create-admin -- <username> (τουλάχιστον 3 χαρακτήρες)");
    process.exitCode = 1;
    return;
  }

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("Συμπλήρωσε το DATABASE_URL στο .env του project.");
    process.exitCode = 1;
    return;
  }

  const adminPassword = await password({
    message: "Κωδικός διαχειριστή",
    mask: true,
    validate(value) {
      if ([...value.trim()].length < 12) return "Χρησιμοποίησε τουλάχιστον 12 χαρακτήρες.";
      if (bcrypt.truncates(value)) return "Ο κωδικός μπορεί να έχει έως 72 bytes (UTF-8).";
      return true;
    },
  });

  await password({
    message: "Επιβεβαίωση κωδικού",
    mask: true,
    validate: (value) => value === adminPassword || "Οι κωδικοί δεν ταιριάζουν.",
  });

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString, connectionTimeoutMillis: 10_000 }),
  });

  try {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await prisma.user.update({
      where: {
        username,
      },
      data: {
        role: UserRole.ADMIN,
        passwordHash,
      },
    });

    console.log(`Ο ${username} έγινε ADMIN και ο κωδικός ενημερώθηκε.`);
  } finally {
    await prisma.$disconnect();
  }
}

try {
  await createAdmin();
} catch (error) {
  process.exitCode = 1;

  if (error?.name === "ExitPromptError") {
    console.error("Η δημιουργία διαχειριστή ακυρώθηκε.");
  } else if (error?.code === "P2025") {
    console.error("Δεν βρέθηκε διαχειριστής με αυτό το username.");
  } else {
    const code = /^P\d{4}$/.test(error?.code) ? ` (${error.code})` : "";
    console.error(`Απέτυχε η δημιουργία διαχειριστή${code}. Έλεγξε το DATABASE_URL και τα migrations της βάσης.`);
  }
}