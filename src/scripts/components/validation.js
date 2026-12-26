function showInputError(input, message, config) {
  const error = document.getElementById(input.getAttribute("aria-describedby"));
  input.classList.add(config.inputErrorClass);
  input.setAttribute("aria-invalid", "true");
  error.textContent = message;
  error.classList.add(config.errorClass);
}

function hideInputError(input, config) {
  const error = document.getElementById(input.getAttribute("aria-describedby"));
  input.classList.remove(config.inputErrorClass);
  input.removeAttribute("aria-invalid");
  error.textContent = "";
  error.classList.remove(config.errorClass);
}

function isInputValid(input) {
  return input.validity.valid ||
    (input.validity.patternMismatch && input.value === input.defaultValue);
}

function checkInputValidity(input, config) {
  if (isInputValid(input)) {
    hideInputError(input, config);
  } else {
    const message = input.validity.patternMismatch
      ? input.dataset.errorMessage
      : input.validationMessage;
    showInputError(input, message, config);
  }
}

function hasInvalidInput(inputs) {
  return inputs.some((input) => !isInputValid(input));
}

function disableSubmitButton(button, config) {
  button.disabled = true;
  button.classList.add(config.inactiveButtonClass);
}

function enableSubmitButton(button, config) {
  button.disabled = false;
  button.classList.remove(config.inactiveButtonClass);
}

function toggleButtonState(inputs, button, config) {
  if (hasInvalidInput(inputs)) {
    disableSubmitButton(button, config);
  } else {
    enableSubmitButton(button, config);
  }
}

function setEventListeners(form, config) {
  const inputs = Array.from(form.querySelectorAll(config.inputSelector));
  const button = form.querySelector(config.submitButtonSelector);

  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      checkInputValidity(input, config);
      toggleButtonState(inputs, button, config);
    });
  });
}

export function clearValidation(form, config) {
  form.querySelectorAll(config.inputSelector).forEach((input) => {
    hideInputError(input, config);
  });
  disableSubmitButton(form.querySelector(config.submitButtonSelector), config);
}

export function enableValidation(config) {
  document.querySelectorAll(config.formSelector).forEach((form) => {
    setEventListeners(form, config);
  });
}
