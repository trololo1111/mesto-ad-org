let previousFocus;

function handleEscape(event) {
  if (event.key === "Escape") {
    closeModalWindow(document.querySelector(".popup_is-opened"));
  }
}

export function openModalWindow(popup) {
  previousFocus = document.activeElement;
  popup.classList.add("popup_is-opened");
  document.addEventListener("keydown", handleEscape);
  const target = popup.querySelector("input") || popup.querySelector(".popup__close");
  target.focus({ preventScroll: true });
}

export function closeModalWindow(popup) {
  popup.classList.remove("popup_is-opened");
  document.removeEventListener("keydown", handleEscape);
  previousFocus?.focus({ preventScroll: true });
}

export function setCloseModalWindowEventListeners(popup) {
  popup.addEventListener("click", (event) => {
    if (event.target === popup || event.target.closest(".popup__close")) {
      closeModalWindow(popup);
    }
  });
}
