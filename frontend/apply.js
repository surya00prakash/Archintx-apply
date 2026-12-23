
const API_URL = "http://localhost:5000";

// Get the job ID from the URL
const urlParams = new URLSearchParams(window.location.search);
const jobId = urlParams.get("jobId");

// Store the job ID in the hidden form field
document.getElementById("jobId").value = jobId || "";

const applicationForm = document.getElementById("application-form");
const message = document.getElementById("application-message");

applicationForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const resumeText = document.getElementById("resumeText").value.trim();

    if (!jobId) {
        message.textContent = "Invalid job selection. Please return to the jobs page.";
        return;
    }

    if (!name || !email || !resumeText) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    const applicationData = {
        name,
        email,
        resumeText,
        jobId
    };

    try {
        message.textContent = "Submitting your application...";

        const response = await fetch(`${API_URL}/applications`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(applicationData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Application submission failed.");
        }

        // Save the returned result for the result page
        sessionStorage.setItem(
            "applicationResult",
            JSON.stringify(result)
        );

        window.location.href = "result.html";

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
});
