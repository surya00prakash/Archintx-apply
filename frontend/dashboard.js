
const API_URL = "http://localhost:5000";

// Retrieve staff token after login
const token = sessionStorage.getItem("staffToken");

// Check staff authentication
if (!token) {
    alert("Please login as staff first.");
    window.location.href = "staff-login.html";
}

// Logout functionality
document.getElementById("logout-btn").addEventListener("click", () => {
    sessionStorage.removeItem("staffToken");
    window.location.href = "staff-login.html";
});

// Create a new job
const jobForm = document.getElementById("job-form");

jobForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const jobMessage = document.getElementById("job-message");

    const jobData = {
        title: document.getElementById("title").value.trim(),
        track: document.getElementById("track").value.trim(),
        requiredSkills: document
            .getElementById("requiredSkills")
            .value.split(",")
            .map(skill => skill.trim())
            .filter(Boolean),
        description: document.getElementById("description").value.trim()
    };

    try {
        jobMessage.textContent = "Creating job...";

        const response = await fetch(`${API_URL}/jobs`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(jobData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Job creation failed");
        }

        jobMessage.textContent = "Job created successfully!";
        jobMessage.style.color = "green";

        jobForm.reset();

    } catch (error) {
        jobMessage.textContent = error.message;
        jobMessage.style.color = "red";
    }
});


// Load candidate applications
document
    .getElementById("load-applications-btn")
    .addEventListener("click", loadApplications);

async function loadApplications() {
    const container = document.getElementById("applications-container");

    try {
        container.textContent = "Loading applications...";

        const response = await fetch(`${API_URL}/admin/applications`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to load applications");
        }

        container.replaceChildren();

        if (data.applications.length === 0) {
            container.textContent = "No applications received yet.";
            return;
        }

        data.applications.forEach(application => {
            const card = document.createElement("div");
            card.className = "application-card";

            const name = document.createElement("h3");
            name.textContent = application.name;

            const email = document.createElement("p");
            email.textContent = `Email: ${application.email}`;

            const job = document.createElement("p");
            job.textContent = `Job: ${application.job?.title || "Unknown"}`;

            const score = document.createElement("p");
            score.textContent = `Match Score: ${application.matchScore}%`;

            const matched = document.createElement("p");
            matched.textContent =
                `Matched Skills: ${(application.matchedSkills || []).join(", ") || "None"}`;

            const missing = document.createElement("p");
            missing.textContent =
                `Missing Skills: ${(application.missingSkills || []).join(", ") || "None"}`;

            card.append(name, email, job, score, matched, missing);
            container.appendChild(card);
        });

    } catch (error) {
        container.textContent = error.message;
    }
}

