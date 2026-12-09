
/* =====================================
   ELVORA PROJECT DETAILS
===================================== */

const projectDetailsContainer =
    document.getElementById("projectDetails");

// Get project ID from the URL
const urlParameters = new URLSearchParams(window.location.search);
const projectId = urlParameters.get("id");

// Create safe external links
function createProjectLink(url, label) {

    if (!url) {
        return null;
    }

    try {
        const parsedURL = new URL(url);

        if (
            parsedURL.protocol !== "https:" &&
            parsedURL.protocol !== "http:"
        ) {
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

// Display project information
function displayProjectDetails(project) {

    projectDetailsContainer.replaceChildren();

    const title = document.createElement("h2");
    title.textContent = project.title;

    const category = document.createElement("p");
    category.textContent = project.category || "Project";

    const description = document.createElement("p");
    description.textContent = project.description;

    const technologies = document.createElement("p");
    technologies.textContent =
        "Technologies: " + (project.technologies || "Not specified");

    projectDetailsContainer.append(
        title,
        category,
        description,
        technologies
    );

    const githubLink = createProjectLink(
        project.github_url,
        "View GitHub Repository →"
    );

    const liveLink = createProjectLink(
        project.live_url,
        "View Live Project →"
    );

    if (githubLink) {
        projectDetailsContainer.appendChild(githubLink);
    }

    if (liveLink) {
        projectDetailsContainer.appendChild(liveLink);
    }
}

// Load selected project
async function loadProjectDetails() {

    if (!projectId || !/^[1-9]\d*$/.test(projectId)) {
        projectDetailsContainer.textContent =
            "Invalid project ID.";
        return;
    }

    try {

        const response = await fetch("/api/projects");

        if (!response.ok) {
            throw new Error("Unable to load projects.");
        }

        const result = await response.json();

        const projects = Array.isArray(result)
            ? result
            : result.projects || [];

        const selectedProject = projects.find(function (project) {
            return String(project.id) === projectId;
        });

        if (!selectedProject) {
            projectDetailsContainer.textContent =
                "Project not found.";
            return;
        }

        displayProjectDetails(selectedProject);

    } catch (error) {

        console.error("Project details error:", error);

        projectDetailsContainer.textContent =
            "Unable to load project details. Please try again later.";
    }
}

// Initialize
loadProjectDetails();
