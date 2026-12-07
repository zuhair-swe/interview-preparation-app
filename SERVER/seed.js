// Seed script - puts questions into the database and creates the first admin
// Run once: npm run seed  (from the SERVER folder)
// Run it again only if you want to delete all questions and start fresh.

require("dotenv").config();
const mongoose = require("mongoose");
const Question = require("./models/Question");
const User = require("./models/User");
const questions = require("./questions-seed-data");

async function seed() {
  if (!process.env.MONGO_URI) {
    console.log("MONGO_URI is not set in .env - cannot seed");
    return;
  }

  // Connect to the database
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");

  // Delete old questions first, so running twice does not create duplicates
  await Question.deleteMany({});
  console.log("Old questions deleted");

  // Insert the new questions
  await Question.insertMany(questions);
  console.log(questions.length + " questions added");

  // Create the first admin, if the details are in .env
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    const found = await User.findOne({ email: adminEmail });
    if (found) {
      console.log("Admin already exists: " + adminEmail);
    } else {
      // The password is hashed automatically by the User model
      await User.create({
        name: "Zuhair Hussain",
        email: adminEmail,
        password: adminPassword,
        role: "admin",
      });
      console.log("Admin user created: " + adminEmail);
    }
  } else {
    console.log("ADMIN_EMAIL / ADMIN_PASSWORD not set - no admin created");
  }

  // Close the connection and exit
  await mongoose.connection.close();
  console.log("Done");
}

// If anything goes wrong, show the error
seed().catch(function (err) {
  console.log("Seed failed: " + err.message);
  process.exit(1);
});
