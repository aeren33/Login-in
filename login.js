const WORKER_URL = "https://YOUR-WORKER-NAME.YOUR-SUBDOMAIN.workers.dev";

const PAGE_MAP = {
  swamhtettun: "swam.html",
  sansanmaw: "san.html",
  soewintun: "soe.html",
};

const accountInput = document.getElementById("accountInput");
const passwordInput = document.getElementById("passwordInput");
const loginBtn = document.getElementById("loginBtn");
const errorMsg = document.getElementById("errorMsg");

async function handleLogin() {
  const username = accountInput.value.trim();
  const password = passwordInput.value;

  if (!username || !password) {
    errorMsg.textContent = "Username/Account နှင့် Password နှစ်ခုလုံး ထည့်ပါ။";
    return;
  }

  loginBtn.disabled = true;
  errorMsg.textContent = "";

  try {
    const res = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json().catch(() => ({}));

    if (res.ok && data.ok && PAGE_MAP[username]) {
      sessionStorage.setItem("loggedInUser", username);
      window.location.href = PAGE_MAP[username];
    } else {
      errorMsg.textContent = "Username သို့မဟုတ် Password မှားယွင်းနေပါသည်။";
    }
  } catch {
    errorMsg.textContent = "Server နဲ့ ချိတ်ဆက်မရပါ။";
  } finally {
    loginBtn.disabled = false;
  }
}

loginBtn.addEventListener("click", handleLogin);
passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") handleLogin();
});
