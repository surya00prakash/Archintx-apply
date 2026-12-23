
const Job = require("../models/job");

// GET /jobs - Get all open jobs
const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ isOpen: true })
            .select("-__v")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: jobs.length,
            jobs
        });

    } catch (error) {
        console.error("Get jobs error:", error.message);

        res.status(500).json({
            message: "Failed to retrieve jobs"
        });
    }
};

// POST /jobs - Create a job
const createJob = async (req, res) => {
    try {
        const { title, track, requiredSkills, description } = req.body;

        if (
            !title ||
            !track ||
            !Array.isArray(requiredSkills) ||
            requiredSkills.length === 0
        ) {
            return res.status(400).json({
                message: "Title, track and required skills are required"
            });
        }

        const job = await Job.create({
            title,
            track,
            requiredSkills,
            description
        });

        res.status(201).json({
            message: "Job created successfully",
            job
        });

    } catch (error) {
        console.error("Create job error:", error.message);

        res.status(500).json({
            message: "Failed to create job"
        });
    }
};

// Export controller functions
module.exports = {
    getJobs,
    createJob
};
