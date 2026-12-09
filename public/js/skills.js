
/* =====================================
   ELVORA PUBLIC SKILLS
===================================== */

const skillsContainer = document.getElementById("skillsContainer");

// =====================================
// DISPLAY SKILLS
// =====================================

function displaySkills(skills) {
    skillsContainer.replaceChildren();

    if (skills.length === 0) {
        const message = document.createElement("p");
        message.className = "analytics-empty";
        message.textContent = "No skills have been added yet.";

        skillsContainer.appendChild(message);
        return;
    }

    skills.forEach(function (skill) {

        const card = document.createElement("article");
        card.className = "home-card skill-card";

        const category = document.createElement("span");
        category.textContent = skill.category;

        const name = document.createElement("h3");
        name.textContent = skill.name;

        const percentage = document.createElement("p");
        percentage.textContent = skill.proficiency + "%";

        const progressBackground = document.createElement("div");
        progressBackground.className = "skill-progress-background";

        const progressBar = document.createElement("div");
        progressBar.className = "skill-progress-bar";

        progressBar.style.width =
            skill.proficiency + "%";

        progressBackground.appendChild(progressBar);

        card.append(
            category,
            name,
            percentage,
            progressBackground
        );

        skillsContainer.appendChild(card);
    });
}

// =====================================
// LOAD SKILLS FROM DATABASE
// =====================================

async function loadPublicSkills() {

    try {
        const response = await fetch("/api/skills");

        if (!response.ok) {
            throw new Error("Unable to retrieve skills.");
        }

        const result = await response.json();

        const skills = Array.isArray(result)
            ? result
            : result.skills || [];

        displaySkills(skills);

    } catch (error) {

        console.error("Skills loading error:", error);

        skillsContainer.textContent =
            "Unable to load skills. Please try again later.";
    }
}

// =====================================
// INITIALIZE
// =====================================

loadPublicSkills();
