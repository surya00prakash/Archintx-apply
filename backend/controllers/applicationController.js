
const Application = require("../models/Application");
const Job = require("../models/job");
const calculateSkillMatch = require("../utils/skillmatcher");

// Submit a job application
const submitApplication = async (req, res) => {
    try {
        const { name, email, resumeText, jobId } = req.body;

        // Validate input
        if (!name || !email || !resumeText || !jobId) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Find the selected job
        const job = await Job.findOne({
            _id: jobId,
            isOpen: true
        });

        if (!job) {
            return res.status(404).json({
                message: "Job not found or closed"
            });
        }

        // Calculate skill matching on the backend
        const matchResult = calculateSkillMatch(
            resumeText,
            job.requiredSkills
        );

        // Save application in MongoDB
        const application = await Application.create({
            name,
            email,
            resumeText,
            job: job._id,
            matchedSkills: matchResult.matchedSkills,
            missingSkills: matchResult.missingSkills,
            matchScore: matchResult.matchScore
        });

        // Return matching result
        return res.status(201).json({
            message: "Application submitted successfully",
            applicationId: application._id,
            jobTitle: job.title,
            matchedSkills: matchResult.matchedSkills,
            missingSkills: matchResult.missingSkills,
            matchScore: matchResult.matchScore
        });

    } catch (error) {
        console.error("Application error:", error.message);

        return res.status(500).json({
            message: "Failed to submit application"
        });
    }
};

module.exports = { submitApplication };

