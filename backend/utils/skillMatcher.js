
function calculateSkillMatch(resumeText, requiredSkills) {

    const resume = resumeText.toLowerCase();

    const matchedSkills = [];
    const missingSkills = [];

    requiredSkills.forEach((skill) => {

        const normalizedSkill = skill.toLowerCase().trim();

        // Escape special characters before building regex
        const escapedSkill = normalizedSkill.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );

        // Match the complete skill phrase, not partial words
        const skillRegex = new RegExp(
            `(^|[^a-z0-9+#.])${escapedSkill}(?=$|[^a-z0-9+#.])`,
            "i"
        );

        if (skillRegex.test(resume)) {
            matchedSkills.push(skill);
        } else {
            missingSkills.push(skill);
        }
    });

    const matchScore = requiredSkills.length === 0
        ? 0
        : Math.round(
            (matchedSkills.length / requiredSkills.length) * 100
        );

    return {
        matchedSkills,
        missingSkills,
        matchScore
    };
}

module.exports = calculateSkillMatch;

