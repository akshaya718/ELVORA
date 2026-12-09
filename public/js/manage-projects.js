
/* =====================================
   ELVORA PROJECT MANAGEMENT
===================================== */

// HTML elements
const projectForm = document.getElementById("projectForm");
const projectsList = document.getElementById("projectsList");
const formMessage = document.getElementById("formMessage");

const saveProjectButton = document.getElementById("saveProjectButton");
const cancelEditButton = document.getElementById("cancelEditButton");

const formHeading = document.getElementById("formHeading");
const totalProjects = document.getElementById("totalProjects");

// Currently edited project ID
let editingProjectId = null;


// =====================================
// SHOW MESSAGE
// =====================================

function showMessage(message, color) {

    formMessage.textContent = message;
    formMessage.style.color = color;

}


// =====================================
// GET FORM DATA
// =====================================

function getProjectData() {

    return {

        title: document.getElementById("title").value.trim(),

        description: document.getElementById("description").value.trim(),

        category: document.getElementById("category").value,

        technologies: document.getElementById("technologies").value.trim(),

        image: document.getElementById("image").value.trim(),

        github_url: document.getElementById("github_url").value.trim(),

        live_url: document.getElementById("live_url").value.trim(),

        featured: document.getElementById("featured").checked

    };

}


// =====================================
// LOAD ALL PROJECTS
// =====================================

async function loadProjects() {

    projectsList.replaceChildren();

    const loadingMessage = document.createElement("p");
    loadingMessage.className = "loading-message";
    loadingMessage.textContent = "Loading projects...";

    projectsList.appendChild(loadingMessage);

    try {

        const response = await fetch("/api/projects", {
            credentials: "same-origin"
        });

        if (response.status === 401) {
            window.location.href = "/admin/login.html";
            return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Unable to load projects.");
        }

        // Update project count
        totalProjects.textContent =
            result.projects.length +
            (result.projects.length === 1 ? " Project" : " Projects");

        projectsList.replaceChildren();

        if (result.projects.length === 0) {

            const emptyMessage = document.createElement("p");

            emptyMessage.className = "empty-message";
            emptyMessage.textContent =
                "No projects added yet. Add your first project above.";

            projectsList.appendChild(emptyMessage);

            return;

        }

        // Display every project
        result.projects.forEach(function (project) {

            displayProject(project);

        });

    } catch (error) {

        console.error("Loading projects error:", error);

        projectsList.replaceChildren();

        const errorMessage = document.createElement("p");
        errorMessage.className = "empty-message";
        errorMessage.textContent = error.message;

        projectsList.appendChild(errorMessage);

    }

}


// =====================================
// CREATE SAFE PROJECT LINKS
// =====================================

function addProjectLink(container, url, label) {

    if (!url) {
        return;
    }

    try {

        const parsedUrl = new URL(url);

        if (
            parsedUrl.protocol !== "https:" &&
            parsedUrl.protocol !== "http:"
        ) {
            return;
        }

        const link = document.createElement("a");

        link.href = parsedUrl.href;
        link.textContent = label;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        container.appendChild(link);

    } catch (error) {

        // Ignore invalid URLs

    }

}


// =====================================
// DISPLAY PROJECT
// =====================================

function displayProject(project) {

    const card = document.createElement("article");
    card.className = "project-card";

    // Category
    const category = document.createElement("span");
    category.className = "project-category";
    category.textContent = project.category || "Other";

    card.appendChild(category);

    // Project title
    const title = document.createElement("h3");
    title.textContent = project.title;

    card.appendChild(title);

    // Description
    const description = document.createElement("p");
    description.className = "project-description";
    description.textContent = project.description;

    card.appendChild(description);

    // Technologies
    if (project.technologies) {

        const technologies = document.createElement("p");

        technologies.className = "project-technologies";

        technologies.textContent =
            "Technologies: " + project.technologies;

        card.appendChild(technologies);

    }

    // Project links
    const links = document.createElement("div");
    links.className = "project-links";

    addProjectLink(links, project.github_url, "GitHub");
    addProjectLink(links, project.live_url, "Live Project");

    if (links.children.length > 0) {
        card.appendChild(links);
    }

    // Featured status
    if (project.featured === 1) {

        const featured = document.createElement("p");

        featured.className = "project-featured";
        featured.textContent = "★ Featured Project";

        card.appendChild(featured);

    }

    // Action buttons
    const actions = document.createElement("div");
    actions.className = "project-actions";

    const editButton = document.createElement("button");

    editButton.type = "button";
    editButton.className = "edit-button";
    editButton.textContent = "Edit";

    editButton.addEventListener("click", function () {

        editProject(project);

    });

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {

        deleteProject(project.id);

    });

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    card.appendChild(actions);

    projectsList.appendChild(card);

}


// =====================================
// ADD OR UPDATE PROJECT
// =====================================

projectForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const projectData = getProjectData();

    if (!projectData.title || !projectData.description) {

        showMessage(
            "Project title and description are required.",
            "#c0392b"
        );

        return;

    }

    const isEditing = editingProjectId !== null;

    const apiUrl = isEditing
        ? "/api/projects/" + editingProjectId
        : "/api/projects";

    const method = isEditing ? "PUT" : "POST";

    saveProjectButton.disabled = true;

    saveProjectButton.textContent = isEditing
        ? "Updating..."
        : "Saving...";

    try {

        const response = await fetch(apiUrl, {

            method: method,

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "same-origin",

            body: JSON.stringify(projectData)

        });

        if (response.status === 401) {

            window.location.href = "/admin/login.html";
            return;

        }

        const result = await response.json();

        if (!response.ok || !result.success) {

            throw new Error(result.message || "Unable to save project.");

        }

        showMessage(result.message, "#27834a");

        resetProjectForm();

        await loadProjects();

    } catch (error) {

        console.error("Saving project error:", error);

        showMessage(error.message, "#c0392b");

    } finally {

        saveProjectButton.disabled = false;

        saveProjectButton.textContent =
            editingProjectId !== null
                ? "Update Project"
                : "Save Project";

    }

});


// =====================================
// EDIT PROJECT
// =====================================

function editProject(project) {

    editingProjectId = project.id;

    document.getElementById("title").value =
        project.title || "";

    document.getElementById("description").value =
        project.description || "";

    document.getElementById("category").value =
        project.category || "Other";

    document.getElementById("technologies").value =
        project.technologies || "";

    document.getElementById("image").value =
        project.image || "";

    document.getElementById("github_url").value =
        project.github_url || "";

    document.getElementById("live_url").value =
        project.live_url || "";

    document.getElementById("featured").checked =
        project.featured === 1;

    formHeading.textContent = "Edit Project";

    saveProjectButton.textContent = "Update Project";

    cancelEditButton.hidden = false;

    showMessage("Editing project: " + project.title, "#92764e");

    // Move page to form
    projectForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// =====================================
// RESET FORM
// =====================================

function resetProjectForm() {

    projectForm.reset();

    editingProjectId = null;

    formHeading.textContent = "Add New Project";

    saveProjectButton.textContent = "Save Project";

    cancelEditButton.hidden = true;

}


// Cancel editing
cancelEditButton.addEventListener("click", function () {

    resetProjectForm();

    showMessage("Editing cancelled.", "#92764e");

});


// =====================================
// DELETE PROJECT
// =====================================

async function deleteProject(projectId) {

    const confirmed = confirm(
        "Are you sure you want to delete this project?"
    );

    if (!confirmed) {
        return;
    }

    try {

        const response = await fetch(
            "/api/projects/" + projectId,
            {
                method: "DELETE",
                credentials: "same-origin"
            }
        );

        if (response.status === 401) {

            window.location.href = "/admin/login.html";
            return;

        }

        const result = await response.json();

        if (!response.ok || !result.success) {

            throw new Error(result.message || "Unable to delete project.");

        }

        // If deleted project was being edited, clear the form
        if (editingProjectId === projectId) {
            resetProjectForm();
        }

        alert(result.message);

        await loadProjects();

    } catch (error) {

        console.error("Delete project error:", error);

        alert(error.message);

    }

}


// =====================================
// INITIALIZE PAGE
// =====================================

loadProjects();
