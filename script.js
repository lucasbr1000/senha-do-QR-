let users = JSON.parse(localStorage.getItem("users") || "{}");

function addDigit(d) {
  document.getElementById("password").value += d;
}

function clearPassword() {
  document.getElementById("password").value = "";
}

function checkPassword() {
  const password = document.getElementById("password").value;
  if (users[password]) {
    const img = document.getElementById("user-image");
    img.src = users[password];
    document.getElementById("login-container").style.display = "none";
    document.getElementById("image-display").style.display = "flex";

    setTimeout(() => {
      document.getElementById("image-display").style.display = "none";
      document.getElementById("login-container").style.display = "flex";
      clearPassword();
    }, 3000);
  } else {
    alert("Senha incorreta!");
    clearPassword();
  }
}

function showRegister() {
  document.getElementById("login-container").style.display = "none";
  document.getElementById("register-container").style.display = "flex";
}

function showLogin() {
  document.getElementById("register-container").style.display = "none";
  document.getElementById("login-container").style.display = "flex";
}

function registerUser() {
  const password = document.getElementById("new-password").value;
  const file = document.getElementById("new-image").files[0];

  if (!password || !file) {
    alert("Preencha todos os campos!");
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    users[password] = e.target.result;
    localStorage.setItem("users", JSON.stringify(users));
    alert("Usuário cadastrado!");
    document.getElementById("new-password").value = "";
    document.getElementById("new-image").value = "";
    showLogin();
  };
  reader.readAsDataURL(file);
}
