
const result = JSON.parse(sessionStorage.getItem("applicationResult"));

const scoreElement = document.getElementById("match-score");
const scoreCircle = document.getElementById("score-circle");
const descriptionElement = document.getElementById("score-description");

const matchedContainer = document.getElementById("matched-skills");
const missingContainer = document.getElementById("missing-skills");

function displaySkills(container, skills, emptyMessage, className) {
    container.innerHTML = "";

    if (!Array.isArray(skills) || skills.length === 0) {
        const message = document.createElement("p");
        message.textContent = emptyMessage;
        container.appendChild(message);
        return;
    }

    skills.forEach((skill) => {
        const tag = document.createElement("span");
        tag.className = `skill-tag ${className}`;
        tag.textContent = skill;
        container.appendChild(tag);
    });
}

if (!result) {
    scoreElement.textContent = "--%";
    descriptionElement.textContent =
        "No application result found. Please submit an application first.";

    displaySkills(
        matchedContainer,
        [],
        "No result available.",
        "matched-tag"
    );

    displaySkills(
        missingContainer,
        [],
        "No result available.",
        "missing-tag"
    );
} else {
    const score = Number(result.matchScore);

    if (!Number.isFinite(score) || score < 0 || score > 100) {
        scoreElement.textContent = "--%";
        descriptionElement.textContent = "The returned match score is invalid.";
    } else {
        scoreElement.textContent = `${score}%`;

        scoreCircle.style.setProperty(
            "--score-angle",
            `${score * 3.6}deg`
        );

        if (score >= 80) {
            descriptionElement.textContent =
                "Excellent! Your skills strongly match this job's requirements.";
        } else if (score >= 50) {
            descriptionElement.textContent =
                "Good progress! You already have several relevant skills.";
        } else {
            descriptionElement.textContent =
                "A great starting point! Focus on developing the missing skills.";
        }
    }

    displaySkills(
        matchedContainer,
        result.matchedSkills,
        "No matched skills found.",
        "matched-tag"
    );

    displaySkills(
        missingContainer,
        result.missingSkills,
        "You have matched all the required skills!",
        "missing-tag"
    );
}
