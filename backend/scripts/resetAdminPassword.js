import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const run = async () => {
  const email = (process.env.ADMIN_EMAIL || "").toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD || "";
  const name = (process.env.ADMIN_NAME || "Administrator").trim();

  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing from the environment.");
  }

  if (!email || !password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set.");
  }

  if (password.length < 8) {
    throw new Error("ADMIN_PASSWORD must be at least 8 characters long.");
  }

  await mongoose.connect(process.env.MONGO_URI);

  const hashedPassword = await bcrypt.hash(password, 10);
  const existing = await User.findOne({ email });

  if (existing) {
    existing.password = hashedPassword;
    if (name) existing.name = name;
    await existing.save();
    console.log("Admin password updated.");
  } else {
    await User.create({ name, email, password: hashedPassword });
    console.log("Admin user created.");
  }

  await mongoose.disconnect();
};

run().catch(async (error) => {
  console.error("Failed to reset admin:", error.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
