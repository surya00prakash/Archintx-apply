const Application = require("../models/Application");

const getApplications = async (req, res) => {
    try {
        const { job_id } = req.query;

        const filter = {};

        // Filter by job when a job ID is provided
        if (job_id) {
            filter.job = job_id;
        }

        const applications = await Application.find(filter)
            .select("-resumeText -__v")
            .populate("job", "title track requiredSkills")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: applications.length,
            applications
        });
    } catch (error) {
        console.error("Get applications error:", error.message);

        res.status(500).json({
            message: "Failed to retrieve applications"
        });
    }
};

module.exports = { getApplications };
