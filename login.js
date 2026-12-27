const WORKER_BASE_URL = "https://login-gate.swamhtettun33.workers.dev";

const tabLogin = document.getElementById("tabLogin");
const tabRegister = document.getElementById("tabRegister");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const accountInput = document.getElementById("accountInput");
const passwordInput = document.getElementById("passwordInput");
const loginBtn = document.getElementById("loginBtn");
const errorMsg = document.getElementById("errorMsg");

const regUsername = document.getElementById("regUsername");
const regDisplayName = document.getElementById("regDisplayName");
const regPassword = document.getElementById("regPassword");
const regPage = document.getElementById("regPage");
const registerBtn = document.getElementById("registerBtn");
const regMsg = document.getElementById("regMsg");

function switchTab(mode) {
  const isLogin = mode === "login";
  tabLogin.classList.toggle("active", isLogin);
  tabRegister.classList.toggle("active", !isLogin);
  loginForm.classList.toggle("hidden", !isLogin);
  registerForm.classList.toggle("hidden", isLogin);
  errorMsg.textContent = "";
  regMsg.textContent = "";
}

tabLogin.addEventListener("click", () => switchTab("login"));
tabRegister.addEventListener("click", () => switchTab("register"));

async function handleLogin() {
  const username = accountInput.value.trim().toLowerCase();
  const password = passwordInput.value;

  if (!username || !password) {
    errorMsg.textContent = "Username/Account နှင့် Password နှစ်ခုလုံး ထည့်ပါ။";
    return;
  }

  loginBtn.disabled = true;
  errorMsg.textContent = "";

  try {
    const res = await fetch(`${WORKER_BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json().catch(() => ({}));

    if (res.ok && data.ok && data.token) {
      sessionStorage.setItem("authToken", data.token);
      sessionStorage.setItem("loggedInUser", data.username);
      sessionStorage.setItem("displayName", data.displayName || data.username);
      sessionStorage.setItem("userPage", data.page || "user.html");
      window.location.href = data.page || "user.html";
    } else {
      errorMsg.textContent = data.error || "Username သို့မဟုတ် Password မှားယွင်းနေပါသည်။";
    }
  } catch {
    errorMsg.textContent = "Server နဲ့ ချိတ်ဆက်မရပါ။";
  } finally {
    loginBtn.disabled = false;
  }
}

async function handleRegister() {
  const username = regUsername.value.trim().toLowerCase();
  const displayName = regDisplayName.value.trim();
  const password = regPassword.value;
  const page = regPage.value;

  if (!username || !password) {
    regMsg.textContent = "Username နဲ့ Password ထည့်ပါ။";
    return;
  }

  registerBtn.disabled = true;
  regMsg.textContent = "";

  try {
    const res = await fetch(`${WORKER_BASE_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, displayName, password, page }),
    });
    const data = await res.json().catch(() => ({}));

    if (res.ok && data.ok) {
      regMsg.style.color = "#4ade80";
      regMsg.textContent = "အကောင့်ဖွင့်ပြီးပါပြီ။ Sign In tab မှ ဝင်ရောက်နိုင်ပါသည်။";
      accountInput.value = username;
      setTimeout(() => {
        regMsg.style.color = "";
        switchTab("login");
      }, 900);
    } else {
      regMsg.style.color = "";
      regMsg.textContent = data.error || "အကောင့်ဖွင့်မရပါ။";
    }
  } catch {
    regMsg.style.color = "";
    regMsg.textContent = "Server နဲ့ ချိတ်ဆက်မရပါ။";
  } finally {
    registerBtn.disabled = false;
  }
}

loginBtn.addEventListener("click", handleLogin);
passwordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleLogin();
});
registerBtn.addEventListener("click", handleRegister);
