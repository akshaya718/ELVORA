
// =====================================
// ELVORA CERTIFICATE MANAGEMENT
// =====================================

const certificateForm = document.getElementById("certificateForm");

const titleInput = document.getElementById("title");
const organizationInput = document.getElementById("organization");
const issueDateInput = document.getElementById("issue_date");
const certificateUrlInput = document.getElementById("certificate_url");

const certificatesList = document.getElementById("certificatesList");
const totalCertificates = document.getElementById("totalCertificates");

const formHeading = document.getElementById("formHeading");
const formMessage = document.getElementById("formMessage");

const saveCertificateButton = document.getElementById("saveCertificateButton");
const cancelEditButton = document.getElementById("cancelEditButton");

let editingCertificateId = null;


// Get form data
function getCertificateData() {
    return {
        title: titleInput.value.trim(),
        organization: organizationInput.value.trim(),
        issue_date: issueDateInput.value,
        certificate_url: certificateUrlInput.value.trim()
    };
}


// Reset form
function resetCertificateForm() {
    certificateForm.reset();

    editingCertificateId = null;

    formHeading.textContent = "Add New Certificate";
    saveCertificateButton.textContent = "Save Certificate";

    cancelEditButton.hidden = true;
    formMessage.textContent = "";
}


// Create a safe external link
function addCertificateLink(container, url) {
    if (!url) {
        return;
    }

    try {
        const parsedUrl = new URL(url);

        if (
            parsedUrl.protocol !== "http:" &&
            parsedUrl.protocol !== "https:"
        ) {
            return;
        }

        const link = document.createElement("a");

        link.href = parsedUrl.href;
        link.textContent = "View Certificate";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "certificate-link";

        container.appendChild(link);

    } catch (error) {
        console.error("Invalid certificate URL:", error);
    }
}


// Load all certificates
async function loadCertificates() {
    certificatesList.textContent = "Loading certificates...";

    try {
        const response = await fetch("/api/certificates", {
            method: "GET",
            credentials: "same-origin"
        });

        if (response.status === 401) {
            window.location.href = "/admin/login.html";
            return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Unable to load certificates."
            );
        }

        totalCertificates.textContent =
            result.certificates.length + " Certificates";

        certificatesList.replaceChildren();

        if (result.certificates.length === 0) {
            const emptyMessage = document.createElement("p");

            emptyMessage.className = "empty-message";
            emptyMessage.textContent =
                "No certificates added yet. Add your first certificate!";

            certificatesList.appendChild(emptyMessage);
            return;
        }

        result.certificates.forEach(function (certificate) {
            displayCertificate(certificate);
        });

    } catch (error) {
        console.error("Load certificates error:", error);

        certificatesList.textContent =
            "Unable to load certificates. Please refresh.";
    }
}


// Display a certificate card
function displayCertificate(certificate) {
    const card = document.createElement("div");
    card.className = "certificate-card";

    const title = document.createElement("h3");
    title.textContent = certificate.title;

    const organization = document.createElement("p");
    organization.className = "certificate-organization";

    organization.textContent =
        certificate.organization || "Organization not specified";

    const date = document.createElement("p");
    date.className = "certificate-date";

    date.textContent = certificate.issue_date
        ? "Issued on: " + certificate.issue_date
        : "Issue date not specified";

    card.appendChild(title);
    card.appendChild(organization);
    card.appendChild(date);

    addCertificateLink(card, certificate.certificate_url);

    const actions = document.createElement("div");
    actions.className = "certificate-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "edit-certificate";
    editButton.textContent = "Edit";

    editButton.addEventListener("click", function () {
        editCertificate(certificate);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-certificate";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
        deleteCertificate(certificate.id);
    });

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    card.appendChild(actions);

    certificatesList.appendChild(card);
}


// Add or update a certificate
certificateForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const certificateData = getCertificateData();

    if (!certificateData.title) {
        formMessage.style.color = "#c0392b";
        formMessage.textContent = "Certificate title is required.";
        return;
    }

    saveCertificateButton.disabled = true;
    saveCertificateButton.textContent = "Saving...";

    try {
        let url = "/api/certificates";
        let method = "POST";

        if (editingCertificateId !== null) {
            url = "/api/certificates/" + editingCertificateId;
            method = "PUT";
        }

        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "same-origin",
            body: JSON.stringify(certificateData)
        });

        if (response.status === 401) {
            window.location.href = "/admin/login.html";
            return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Unable to save certificate."
            );
        }

        formMessage.style.color = "#27834a";
        formMessage.textContent = result.message;

        resetCertificateForm();

        await loadCertificates();

    } catch (error) {
        console.error("Save certificate error:", error);

        formMessage.style.color = "#c0392b";
        formMessage.textContent = error.message;

    } finally {
        saveCertificateButton.disabled = false;

        if (editingCertificateId === null) {
            saveCertificateButton.textContent = "Save Certificate";
        } else {
            saveCertificateButton.textContent = "Update Certificate";
        }
    }
});


// Edit a certificate
function editCertificate(certificate) {
    editingCertificateId = certificate.id;

    titleInput.value = certificate.title;
    organizationInput.value = certificate.organization || "";
    issueDateInput.value = certificate.issue_date || "";
    certificateUrlInput.value = certificate.certificate_url || "";

    formHeading.textContent = "Update Certificate";
    saveCertificateButton.textContent = "Update Certificate";

    cancelEditButton.hidden = false;

    formMessage.textContent = "";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Delete a certificate
async function deleteCertificate(certificateId) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this certificate?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(
            "/api/certificates/" + certificateId,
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
            throw new Error(
                result.message || "Unable to delete certificate."
            );
        }

        alert("Certificate deleted successfully!");

        await loadCertificates();

    } catch (error) {
        console.error("Delete certificate error:", error);
        alert(error.message);
    }
}


// Cancel editing
cancelEditButton.addEventListener("click", function () {
    resetCertificateForm();
});


// Start the page
loadCertificates();
