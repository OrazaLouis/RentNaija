import { saveArtisanProfile } from "./data/artisan-profiles.js";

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

document.addEventListener("submit", async (event) => {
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

    const accountType = form.elements.namedItem("role");
    if (accountType instanceof HTMLSelectElement && accountType.value === "artisan") {
      const formData = new FormData(form);
      const photo = formData.get("artisan_photo");
      const submitButton = form.querySelector('button[type="submit"]');
      if (submitButton instanceof HTMLButtonElement) {
        submitButton.disabled = true;
      }

      try {
        await saveArtisanProfile(
          {
            name: String(formData.get("fullname") || "").trim(),
            trade: String(formData.get("artisan_type") || ""),
            phone: String(formData.get("phone") || "").trim(),
            state: String(formData.get("residence_state") || ""),
            lga: String(formData.get("residence_lga") || ""),
            town: String(formData.get("town") || "").trim(),
            description: String(formData.get("artisan_about") || "").trim(),
          },
          photo instanceof File && photo.size > 0 ? photo : null
        );
        showFormMessage(
          form,
          "Your artisan profile is saved in this browser. It will appear under Browse by Trade."
        );
      } catch (error) {
        showFormMessage(
          form,
          error instanceof Error ? error.message : "Your artisan profile could not be saved.",
          true
        );
      } finally {
        if (submitButton instanceof HTMLButtonElement) {
          submitButton.disabled = false;
        }
      }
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

});
