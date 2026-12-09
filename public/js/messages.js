
/* =====================================
   ELVORA CONTACT MESSAGES MANAGEMENT
===================================== */

const messagesList = document.getElementById("messagesList");

const totalMessages = document.getElementById("totalMessages");
const unreadMessages = document.getElementById("unreadMessages");
const readMessages = document.getElementById("readMessages");

// Check admin login
async function checkAdminLogin() {
    try {
        const response = await fetch("/api/auth/check", {
            credentials: "same-origin"
        });

        if (!response.ok) {
            window.location.href = "/admin/login.html";
            return false;
        }

        return true;

    } catch (error) {
        console.error("Authentication error:", error);
        messagesList.textContent = "Unable to connect to the server.";
        return false;
    }
}

// Load all contact messages
async function loadMessages() {
    try {
        const response = await fetch("/api/contact", {
            credentials: "same-origin"
        });

        if (response.status === 401) {
            window.location.href = "/admin/login.html";
            return;
        }

        const result = await response.json();

        if (!response.ok || !result.success) {
            messagesList.textContent =
                result.message || "Unable to load messages.";
            return;
        }

        displayMessages(result.messages || []);

    } catch (error) {
        console.error("Load messages error:", error);
        messagesList.textContent = "Unable to load messages.";
    }
}

// Display messages
function displayMessages(messages) {
    messagesList.replaceChildren();

    totalMessages.textContent = messages.length;

    let unreadCount = 0;
    let readCount = 0;

    messages.forEach(function (message) {

        if (Number(message.is_read) === 1) {
            readCount++;
        } else {
            unreadCount++;
        }

        const card = document.createElement("article");
        card.className = "message-card";

        if (Number(message.is_read) === 0) {
            card.classList.add("unread");
        }

        const top = document.createElement("div");
        top.className = "message-top";

        const sender = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = message.name || "Unknown sender";

        const email = document.createElement("p");
        email.className = "message-email";
        email.textContent = message.email || "";

        sender.append(name, email);

        const status = document.createElement("span");
        status.className = "message-status";
        status.textContent =
            Number(message.is_read) === 1 ? "Read" : "Unread";

        top.append(sender, status);

        const subject = document.createElement("p");
        subject.className = "message-subject";
        subject.textContent = message.subject || "No subject";

        const content = document.createElement("p");
        content.className = "message-content";
        content.textContent = message.message || "";

        const date = document.createElement("p");
        date.className = "message-date";
        date.textContent = message.created_at
            ? "Received: " + message.created_at
            : "";

        const actions = document.createElement("div");
        actions.className = "message-actions";

        const readButton = document.createElement("button");
        readButton.type = "button";
        readButton.textContent =
            Number(message.is_read) === 1
                ? "Mark as Unread"
                : "Mark as Read";

        readButton.addEventListener("click", function () {
            toggleMessageStatus(
                message.id,
                Number(message.is_read) === 1 ? 0 : 1
            );
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {
            deleteMessage(message.id);
        });

        actions.append(readButton, deleteButton);

        card.append(top, subject, content, date, actions);

        messagesList.appendChild(card);
    });

    unreadMessages.textContent = unreadCount;
    readMessages.textContent = readCount;

    if (messages.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-message";
        empty.textContent = "No contact messages received yet.";
        messagesList.appendChild(empty);
    }
}

// Mark a message as read or unread
async function toggleMessageStatus(id, isRead) {
    try {
        const response = await fetch(
            "/api/contact/" + encodeURIComponent(id) + "/read",
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "same-origin",
                body: JSON.stringify({ is_read: isRead })
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            alert(result.message || "Unable to update message.");
            return;
        }

        loadMessages();

    } catch (error) {
        console.error("Update message error:", error);
        alert("Unable to update message.");
    }
}

// Delete a message
async function deleteMessage(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this message?"
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(
            "/api/contact/" + encodeURIComponent(id),
            {
                method: "DELETE",
                credentials: "same-origin"
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            alert(result.message || "Unable to delete message.");
            return;
        }

        loadMessages();

    } catch (error) {
        console.error("Delete message error:", error);
        alert("Unable to delete message.");
    }
}

// Start page
async function initializeMessagesPage() {
    const loggedIn = await checkAdminLogin();

    if (loggedIn) {
        loadMessages();
    }
}

initializeMessagesPage();
