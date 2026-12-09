
// =====================================
// ELVORA SKILLS MANAGEMENT
// =====================================

const skillForm = document.getElementById("skillForm");

const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");
const proficiencyInput = document.getElementById("proficiency");

const skillsList = document.getElementById("skillsList");
const totalSkills = document.getElementById("totalSkills");

const formHeading = document.getElementById("formHeading");
const formMessage = document.getElementById("formMessage");

const saveSkillButton = document.getElementById("saveSkillButton");
const cancelEditButton = document.getElementById("cancelEditButton");

let editingSkillId = null;


// Get form data
function getSkillData() {
    return {
        name: nameInput.value.trim(),
        category: categoryInput.value,
        proficiency: Number(proficiencyInput.value)
    };
}


// Reset form
function resetSkillForm() {
    skillForm.reset();

    proficiencyInput.value = 50;

    editingSkillId = null;

    formHeading.textContent = "Add New Skill";
    saveSkillButton.textContent = "Save Skill";

    cancelEditButton.hidden = true;
    formMessage.textContent = "";
}


// Create a safe external link is not needed for skills,
// so all skill details are displayed as text.


// Load all skills
async function loadSkills() {
    skillsList.textContent = "Loading skills...";

    try {
        const response = await fetch("/api/skills", {
            method: "GET",
            credentials: "same-origin"
        });

        if (response.status === 401) {
            window.location.href = "/admin/login.html";
            return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Unable to load skills.");
        }

        totalSkills.textContent =
            result.skills.length + " Skills";

        skillsList.replaceChildren();

        if (result.skills.length === 0) {
            const emptyMessage = document.createElement("p");

            emptyMessage.className = "empty-message";
            emptyMessage.textContent =
                "No skills added yet. Add your first skill!";

            skillsList.appendChild(emptyMessage);
            return;
        }

        result.skills.forEach(function (skill) {
            displaySkill(skill);
        });

    } catch (error) {
        console.error("Load skills error:", error);
        skillsList.textContent = "Unable to load skills. Please refresh.";
    }
}


// Display a skill card
function displaySkill(skill) {
    const card = document.createElement("div");
    card.className = "skill-card";

    const top = document.createElement("div");
    top.className = "skill-card-top";

    const details = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = skill.name;

    const category = document.createElement("p");
    category.className = "skill-category";
    category.textContent = skill.category;

    details.appendChild(title);
    details.appendChild(category);

    const percentage = document.createElement("span");
    percentage.className = "skill-percentage";
    percentage.textContent = skill.proficiency + "%";

    top.appendChild(details);
    top.appendChild(percentage);

    const progress = document.createElement("div");
    progress.className = "skill-progress";

    const fill = document.createElement("div");
    fill.className = "skill-progress-fill";

    fill.style.width = skill.proficiency + "%";

    progress.appendChild(fill);

    const actions = document.createElement("div");
    actions.className = "skill-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "edit-skill";
    editButton.textContent = "Edit";

    editButton.addEventListener("click", function () {
        editSkill(skill);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-skill";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
        deleteSkill(skill.id);
    });

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    card.appendChild(top);
    card.appendChild(progress);
    card.appendChild(actions);

    skillsList.appendChild(card);
}


// Add or update a skill
skillForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const skillData = getSkillData();

    if (
        !skillData.name ||
        !skillData.category ||
        !Number.isInteger(skillData.proficiency) ||
        skillData.proficiency < 0 ||
        skillData.proficiency > 100
    ) {
        formMessage.style.color = "#c0392b";
        formMessage.textContent = "Please enter valid skill details.";
        return;
    }

    saveSkillButton.disabled = true;
    saveSkillButton.textContent = "Saving...";

    try {
        let url = "/api/skills";
        let method = "POST";

        if (editingSkillId !== null) {
            url = "/api/skills/" + editingSkillId;
            method = "PUT";
        }

        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify(skillData)
        });

        if (response.status === 401) {
            window.location.href = "/admin/login.html";
            return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Unable to save skill.");
        }

        formMessage.style.color = "#27834a";
        formMessage.textContent = result.message;

        resetSkillForm();
        await loadSkills();

    } catch (error) {
        console.error("Save skill error:", error);

        formMessage.style.color = "#c0392b";
        formMessage.textContent = error.message;

    } finally {
        saveSkillButton.disabled = false;

        if (editingSkillId === null) {
            saveSkillButton.textContent = "Save Skill";
        } else {
            saveSkillButton.textContent = "Update Skill";
        }
    }
});


// Edit a skill
function editSkill(skill) {
    editingSkillId = skill.id;

    nameInput.value = skill.name;
    categoryInput.value = skill.category;
    proficiencyInput.value = skill.proficiency;

    formHeading.textContent = "Update Skill";
    saveSkillButton.textContent = "Update Skill";

    cancelEditButton.hidden = false;

    formMessage.textContent = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Delete a skill
async function deleteSkill(skillId) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this skill?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch("/api/skills/" + skillId, {
            method: "DELETE",
            credentials: "same-origin"
        });

        if (response.status === 401) {
            window.location.href = "/admin/login.html";
            return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Unable to delete skill.");
        }

        alert("Skill deleted successfully!");

        await loadSkills();

    } catch (error) {
        console.error("Delete skill error:", error);
        alert(error.message);
    }
}


// Cancel editing
cancelEditButton.addEventListener("click", function () {
    resetSkillForm();
});


// Start the page
loadSkills();
