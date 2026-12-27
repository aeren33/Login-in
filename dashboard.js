const WORKER_BASE_URL = "https://login-gate.swamhtettun33.workers.dev";

const token = sessionStorage.getItem("authToken");
const username = sessionStorage.getItem("loggedInUser");
const displayName = sessionStorage.getItem("displayName") || username;
const page = sessionStorage.getItem("userPage") || "user.html";

if (!token || !username) {
  window.location.href = "index.html";
}

const titleEl = document.getElementById("dashTitle");
const badgeEl = document.getElementById("dashBadge");
const pageEl = document.getElementById("dashPage");
const updDisplayName = document.getElementById("updDisplayName");
const updPassword = document.getElementById("updPassword");
const updMsg = document.getElementById("updMsg");
const updateForm = document.getElementById("updateForm");

if (titleEl) titleEl.textContent = `မင်္ဂလာပါ, ${displayName}`;
if (badgeEl) badgeEl.textContent = `@${username}`;
if (pageEl) pageEl.textContent = page;
if (updDisplayName) updDisplayName.value = displayName || "";

function logout() {
  sessionStorage.clear();
  window.location.href = "index.html";
}

if (updateForm) {
  updateForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    updMsg.style.color = "";
    updMsg.textContent = "";

    const payload = { displayName: updDisplayName.value.trim() };
    if (updPassword.value) payload.newPassword = updPassword.value;

    try {
      const res = await fetch(`${WORKER_BASE_URL}/users/me`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        sessionStorage.setItem("displayName", data.displayName);
        if (titleEl) titleEl.textContent = `မင်္ဂလာပါ, ${data.displayName}`;
        updPassword.value = "";
        updMsg.style.color = "#4ade80";
        updMsg.textContent = "သိမ်းဆည်းပြီးပါပြီ။";
      } else {
        updMsg.textContent = data.error || "Update မအောင်မြင်ပါ။";
      }
    } catch {
      updMsg.textContent = "Server နဲ့ ချိတ်ဆက်မရပါ။";
    }
  });
}
