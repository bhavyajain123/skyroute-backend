import "dotenv/config";
import mongoose from "mongoose";

import { connectDB } from "../config/db.js";
import { ensureFlightSchedule } from "../flights/flight-schedule.service.js";

// The server also does this by itself when it starts.
try {
  await connectDB();
  const added = await ensureFlightSchedule();
  console.log(`SkyRoute seeding completed: ${added} flights added.`);
} catch (error) {
  console.error("Database seeding failed:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
