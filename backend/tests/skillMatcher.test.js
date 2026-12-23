
const calculateSkillMatch = require("../utils/skillmatcher");

// Sample candidate resume
const resumeText = `
I have experience in HTML, CSS and JavaScript.
I have worked on frontend development projects.
`;

// Required job skills
const requiredSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js"
];

// Calculate the result
const result = calculateSkillMatch(resumeText, requiredSkills);

// Display the result
console.log("===== SKILL MATCHING RESULT =====");

console.log("Matched Skills:", result.matchedSkills);

console.log("Missing Skills:", result.missingSkills);

console.log("Match Score:", result.matchScore + "%");

// Verify expected result
if (
    result.matchScore === 60 &&
    result.matchedSkills.length === 3 &&
    result.missingSkills.length === 2
) {
    console.log("TEST PASSED!");
} else {
    console.log("TEST FAILED!");
}

