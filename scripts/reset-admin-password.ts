import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import * as dotenv from "dotenv";
import { AdminConfig } from "../src/lib/models";

/**
 * Sets the admin password and signs out every open admin session.
 *
 *   npx tsx scripts/reset-admin-password.ts '<new password>'
 *
 * There is no default: the password must be passed in, at least 14 characters, with upper and lower
 * case letters, a number and a symbol. It is stored only as a bcrypt hash (cost 12) and never printed.
 */
dotenv.config({ path: ".env.local" });

function weakness(p: string) {
  if (p.length < 14) return "use at least 14 characters";
  if (!/[a-z]/.test(p) || !/[A-Z]/.test(p)) return "mix upper and lower case letters";
  if (!/\d/.test(p)) return "include a number";
  if (!/[^A-Za-z0-9]/.test(p)) return "include a symbol";
  if (/vivek|admin|password|2026|qwerty|1234/i.test(p)) return "avoid names, years and common words";
  return null;
}

async function main() {
  const password = process.argv[2] ?? "";
  const problem = weakness(password);
  if (problem) {
    console.error(`Password rejected: ${problem}.`);
    process.exit(1);
  }
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI missing from .env.local");
    process.exit(1);
  }

  await mongoose.connect(uri);
  const hash = await bcrypt.hash(password, 12);
  await AdminConfig.findOneAndUpdate({ key: "admin_password" }, { key: "admin_password", value: hash }, { upsert: true, new: true });
  const ended = await mongoose.connection.db!.collection("adminsessions").deleteMany({});
  console.log(`Admin password updated. ${ended.deletedCount} open session(s) signed out.`);
  await mongoose.disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
