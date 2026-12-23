const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const Job = require("./models/job");
const Staff = require("./models/staff");

const jobs = [
    {
        title: "Frontend Developer",
        track: "Web Development",
        requiredSkills: ["HTML", "CSS", "JavaScript", "React"],
        description: "Build responsive and user-friendly web interfaces."
    },
    {
        title: "Backend Developer",
        track: "Web Development",
        requiredSkills: ["Node.js", "Express", "MongoDB", "JavaScript"],
        description: "Develop server-side applications and APIs."
    },
    {
        title: "Python Developer",
        track: "Programming",
        requiredSkills: ["Python", "SQL", "Git", "Flask"],
        description: "Develop applications using Python."
    },
    {
        title: "Data Analyst",
        track: "Data Analytics",
        requiredSkills: ["Python", "Pandas", "SQL", "Excel"],
        description: "Analyse data and generate useful insights."
    },
    {
        title: "Machine Learning Intern",
        track: "Artificial Intelligence",
        requiredSkills: ["Python", "Machine Learning", "NumPy", "Pandas"],
        description: "Build and evaluate machine learning models."
    }
];

async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected!");

        // Add jobs without duplicating existing job titles
        for (const jobData of jobs) {
            await Job.findOneAndUpdate(
                { title: jobData.title },
                { $set: jobData },
                { upsert: true, new: true, runValidators: true }
            );
        }

        console.log("Five sample jobs added or updated!");

        // Create staff account if it does not already exist
        const email = process.env.STAFF_EMAIL;
        const password = process.env.STAFF_PASSWORD;
        const name = process.env.STAFF_NAME || "Admin";

        if (!email || !password) {
            throw new Error("STAFF_EMAIL and STAFF_PASSWORD are required in .env");
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const existingStaff = await Staff.findOneAndUpdate(
            { email: email.toLowerCase() },
            {
                $set: {
                    name,
                    email: email.toLowerCase(),
                    password: hashedPassword,
                    role: "staff"
                }
            },
            { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
        );

        if (existingStaff) {
            console.log("Staff account created or synchronized successfully!");
        } else {
            throw new Error("Could not create or update staff account");
        }

        console.log("Database seeding completed!");
    } catch (error) {
        console.error("Seeding failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seedDatabase();