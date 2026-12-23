
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        track: {
            type: String,
            required: true,
            trim: true
        },

        requiredSkills: {
            type: [String],
            required: true
        },

        description: {
            type: String,
            default: ""
        },

        isOpen: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.models.Job || mongoose.model("Job", jobSchema);
