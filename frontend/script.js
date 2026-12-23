
const API_URL = "http://localhost:5000";

// Fetch jobs from the backend
async function loadJobs() {
    const jobsContainer = document.getElementById("jobs-container");

    try {
        const response = await fetch(`${API_URL}/jobs`);

        if (!response.ok) {
            throw new Error("Failed to fetch jobs");
        }

        const data = await response.json();

        jobsContainer.innerHTML = "";

        if (data.jobs.length === 0) {
            jobsContainer.textContent = "No jobs are currently available.";
            return;
        }

        data.jobs.forEach((job) => {
            const card = document.createElement("div");
            card.className = "job-card";

            const title = document.createElement("h3");
            title.textContent = job.title;

            const track = document.createElement("p");
            track.textContent = `Track: ${job.track}`;

            const description = document.createElement("p");
            description.textContent = job.description || "No description available.";

            const skills = document.createElement("p");
            skills.textContent = `Required Skills: ${job.requiredSkills.join(", ")}`;

            const button = document.createElement("button");
            button.textContent = "Apply Now";

            button.addEventListener("click", () => {
                window.location.href =
                    `apply.html?jobId=${encodeURIComponent(job._id)}`;
            });

            card.append(title, track, description, skills, button);
            jobsContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Jobs loading error:", error);
        jobsContainer.textContent =
            "Unable to load jobs. Please try again later.";
    }
}

// Load jobs when the page opens
loadJobs();
