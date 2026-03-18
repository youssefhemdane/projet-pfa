const nomInput = document.getElementById("name");
const passInput = document.getElementById("pass");
const form = document.getElementById("loginForm");
const errorMessage = document.getElementById("errorMessage");

function estNomValide(nom) {
  return /^[a-zA-Z0-9_-]{3,35}$/.test(nom);
}

function estMotDePasseValide(password) {
  if (password.length < 8 || /\s/.test(password)) return false;
  return (
    /[a-z]/.test(password) &&
    /[A-Z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[!@#$%^&*(),.?":{}|<>_\-\\\/[\]=+]/.test(password)
  );
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.style.display = 'block';
}

function hideError() {
  errorMessage.textContent = '';
  errorMessage.style.display = 'none';
}

nomInput.addEventListener("input", () => {
  const val = nomInput.value.trim();
  nomInput.classList.toggle("valid", estNomValide(val));
  nomInput.classList.toggle("invalid", !estNomValide(val));
  hideError();
});

passInput.addEventListener("input", () => {
  const val = passInput.value.trim();
  passInput.classList.toggle("valid", estMotDePasseValide(val));
  passInput.classList.toggle("invalid", !estMotDePasseValide(val));
  hideError();
});

form.addEventListener("submit", function (e) {
  const username = nomInput.value.trim();
  const password = passInput.value.trim();

  if (!estNomValide(username)) {
    showError(i18next.t('alert_username'));
    nomInput.focus();
    e.preventDefault();
  } else if (!estMotDePasseValide(password)) {
    showError(i18next.t('alert_password'));
    passInput.focus();
    e.preventDefault();
  } else {
    hideError(); // Clear any previous error
  }
});

// Update error messages on language change
function validateOnLanguageChange() {
  const username = nomInput.value.trim();
  const password = passInput.value.trim();

  if (!estNomValide(username)) {
    showError(i18next.t('alert_username'));
  } else if (!estMotDePasseValide(password)) {
    showError(i18next.t('alert_password'));
  } else {
    hideError();
  }
}

// === Password Toggle ===
const togglePassword = document.getElementById("togglePassword");
if (togglePassword) {
  togglePassword.addEventListener("click", () => {
    const isVisible = passInput.type === "text";
    passInput.type = isVisible ? "password" : "text";
    togglePassword.classList.toggle("fa-eye");
    togglePassword.classList.toggle("fa-eye-slash");
  });
}
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.add('show');
  errorMessage.style.display = 'block';
}

function hideError() {
  errorMessage.classList.remove('show');
  errorMessage.style.display = 'none';
  errorMessage.textContent = '';
}