
/* =====================================
   ELVORA PUBLIC PROJECTS
===================================== */

const projectsContainer = document.getElementById("projectsContainer");
const filterButtons = document.querySelectorAll(".filter-button");

let allProjects = [];

// =====================================
// CREATE SAFE EXTERNAL LINK
// =====================================

function createProjectLink(url, label) {
    if (!url) {
        return null;
    }

    try {
        const parsedURL = new URL(url);

        if (parsedURL.protocol !== "https:" && parsedURL.protocol !== "http:") {
            return null;
        }

        const link = document.createElement("a");
        link.href = parsedURL.href;
        link.textContent = label;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        return link;

    } catch (error) {
        return null;
    }
}

// =====================================
// DISPLAY PROJECTS
// =====================================

function displayProjects(projects) {
    projectsContainer.replaceChildren();

    if (projects.length === 0) {
        const message = document.createElement("p");
        message.className = "analytics-empty";
        message.textContent = "No projects available in this category yet.";

        projectsContainer.appendChild(message);
        return;
    }

    projects.forEach(function (project) {
        const card = document.createElement("article");
        card.className = "home-card project-card";

        const category = document.createElement("span");
        category.textContent = project.category || "Project";

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const technologies = document.createElement("p");
        technologies.textContent =
            "Technologies: " + (project.technologies || "Not specified");

        const links = document.createElement("div");
        links.className = "project-links";

        const detailsLink = document.createElement("a");
        detailsLink.href =
            "/project-details.html?id=" + encodeURIComponent(project.id);
        detailsLink.textContent = "View Details →";

        links.appendChild(detailsLink);

        const githubLink = createProjectLink(
            project.github_url,
            "GitHub"
        );

        const liveLink = createProjectLink(
            project.live_url,
            "Live Demo"
        );

        if (githubLink) {
            links.appendChild(githubLink);
        }

        if (liveLink) {
            links.appendChild(liveLink);
        }

        card.append(
            category,
            title,
            description,
            technologies,
            links
        );

        if (project.featured === 1) {
            const featured = document.createElement("span");
            featured.textContent = "Featured Project";
            card.appendChild(featured);
        }

        projectsContainer.appendChild(card);
    });
}

// =====================================
// LOAD PROJECTS FROM DATABASE
// =====================================

async function loadPublicProjects() {
    try {
        const response = await fetch("/api/projects");

        if (!response.ok) {
            throw new Error("Unable to retrieve projects.");
        }

        const result = await response.json();

        allProjects = Array.isArray(result)
            ? result
            : result.projects || [];

        displayProjects(allProjects);

    } catch (error) {
        console.error("Projects loading error:", error);

        projectsContainer.textContent =
            "Unable to load projects. Please try again later.";
    }
}

// =====================================
// PROJECT CATEGORY FILTERS
// =====================================

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.category;

        if (selectedCategory === "all") {
            displayProjects(allProjects);
        } else {
            const filteredProjects = allProjects.filter(function (project) {
                return project.category === selectedCategory;
            });

            displayProjects(filteredProjects);
        }
    });
});

// =====================================
// INITIALIZE
// =====================================

loadPublicProjects();
