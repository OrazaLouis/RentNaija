function showFormMessage(form, message, isError = false) {
  const output = form.querySelector(
    "#message, #loginMessage, #propertyMessage"
  );

  if (!output) {
    return;
  }

  output.textContent = message;
  output.classList.toggle("is-error", isError);
}

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const button = event.target.closest(".toggle-password");
  if (!button) {
    return;
  }

  const inputId = button.dataset.target;
  const input = inputId
    ? document.getElementById(inputId)
    : button.closest(".password-wrapper")?.querySelector("input");

  if (!(input instanceof HTMLInputElement)) {
    return;
  }

  const isVisible = input.type === "password";
  input.type = isVisible ? "text" : "password";
  button.textContent = isVisible ? "Hide" : "Show";
  button.setAttribute("aria-pressed", String(isVisible));
});

document.addEventListener("submit", (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) {
    return;
  }

  if (form.id === "registerForm") {
    event.preventDefault();

    const password = form.elements.namedItem("password");
    const confirmPassword = form.elements.namedItem("confirmPassword");

    if (
      password instanceof HTMLInputElement &&
      confirmPassword instanceof HTMLInputElement &&
      password.value !== confirmPassword.value
    ) {
      showFormMessage(form, "Your passwords do not match.", true);
      confirmPassword.focus();
      return;
    }

    showFormMessage(
      form,
      "Account creation is not connected to a server yet."
    );
    return;
  }

  if (form.id === "loginForm") {
    event.preventDefault();
    showFormMessage(form, "Login is not connected to a server yet.");
    return;
  }

  if (form.id === "postPropertyForm") {
    event.preventDefault();
    const inspectionMethod = new FormData(form).get("inspection_method");
    const methodLabel = inspectionMethod === "physical"
      ? "physical"
      : inspectionMethod === "virtual"
        ? "virtual"
        : "selected";
    showFormMessage(
      form,
      `Your ${methodLabel} inspection request was not sent. Property posting is not connected to a server yet.`
    );
  }
});
