const toggleBtn = document.getElementById("toggle-form");
const title = document.getElementById("form-title");
const subtitle = document.getElementById("form-subtitle");
const nameField = document.getElementById("name");
const button = document.querySelector(".auth-btn");

let isLogin = true;

toggleBtn.addEventListener("click", () => {
  isLogin = !isLogin;

  if (isLogin) {
    title.textContent = "Welcome Back";
    subtitle.textContent = "Sign in to continue shopping";
    nameField.style.display = "none";
    button.textContent = "Sign In";
    toggleBtn.textContent = "Create one";
  } else {
    title.textContent = "Create Account";
    subtitle.textContent = "Register to start shopping";
    nameField.style.display = "block";
    button.textContent = "Register";
    toggleBtn.textContent = "Sign in";
  }
});

// hide name on first load
nameField.style.display = "none";
