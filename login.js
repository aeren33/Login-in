const accountInput = document.getElementById("accountInput");
const passwordInput = document.getElementById("passwordInput");
const loginBtn = document.getElementById("loginBtn");
const errorMsg = document.getElementById("errorMsg");

let users = [];

fetch("./users.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error("users.json ဖတ်မရပါ");
    }
    return response.json();
  })
  .then((data) => {
    users = data;
  })
  .catch(() => {
    errorMsg.textContent = "User data ဖိုင်ကို ဖွင့်မရပါ (Live Server / Local Server နဲ့ ဖွင့်ပါ)။";
  });

function handleLogin() {
  const account = accountInput.value.trim();
  const password = passwordInput.value;

  if (!account || !password) {
    errorMsg.textContent = "Username/Account နှင့် Password နှစ်ခုလုံး ထည့်ပါ။";
    return;
  }

  const matchedUser = users.find(
    (user) => user.username === account && user.password === password
  );

  if (matchedUser) {
    sessionStorage.setItem("loggedInUser", matchedUser.username);
    window.location.href = matchedUser.page;
  } else {
    errorMsg.textContent = "Username သို့မဟုတ် Password မှားယွင်းနေပါသည်။";
  }
}

loginBtn.addEventListener("click", handleLogin);

passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleLogin();
  }
});
