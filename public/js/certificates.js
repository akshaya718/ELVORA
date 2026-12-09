
/* =====================================
   ELVORA PUBLIC CERTIFICATES
===================================== */

const certificatesContainer =
    document.getElementById("certificatesContainer");

// =====================================
// CREATE SAFE CERTIFICATE LINK
// =====================================

function createCertificateLink(url) {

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
        link.textContent = "View Certificate →";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        return link;

    } catch (error) {
        return null;
    }
}

// =====================================
// DISPLAY CERTIFICATES
// =====================================

function displayCertificates(certificates) {

    certificatesContainer.replaceChildren();

    if (certificates.length === 0) {

        const message = document.createElement("p");

        message.className = "analytics-empty";
        message.textContent = "No certificates available yet.";

        certificatesContainer.appendChild(message);
        return;
    }

    certificates.forEach(function (certificate) {

        const card = document.createElement("article");
        card.className = "home-card certificate-card";

        const number = document.createElement("span");
        number.textContent = "CERTIFICATE";

        const title = document.createElement("h3");
        title.textContent = certificate.title;

        const organization = document.createElement("p");
        organization.textContent =
            certificate.organization || "Organization not specified";

        const date = document.createElement("p");
        date.textContent =
            certificate.issue_date || "Issue date not specified";

        card.append(
            number,
            title,
            organization,
            date
        );

        const certificateLink =
            createCertificateLink(certificate.certificate_url);

        if (certificateLink) {
            card.appendChild(certificateLink);
        }

        certificatesContainer.appendChild(card);
    });
}

// =====================================
// LOAD CERTIFICATES FROM DATABASE
// =====================================

async function loadPublicCertificates() {

    try {

        const response = await fetch("/api/certificates");

        if (!response.ok) {
            throw new Error("Unable to retrieve certificates.");
        }

        const result = await response.json();

        const certificates = Array.isArray(result)
            ? result
            : result.certificates || [];

        displayCertificates(certificates);

    } catch (error) {

        console.error("Certificates loading error:", error);

        certificatesContainer.textContent =
            "Unable to load certificates. Please try again later.";
    }
}

// =====================================
// INITIALIZE
// =====================================

loadPublicCertificates();
