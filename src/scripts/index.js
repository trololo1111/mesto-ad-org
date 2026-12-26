import { initialCards } from "./cards.js";
import { createCardElement, deleteCard, likeCard } from "./components/card.js";
import {
  openModalWindow,
  closeModalWindow,
  setCloseModalWindowEventListeners,
} from "./components/modal.js";
import { clearValidation, enableValidation } from "./components/validation.js";

const validationConfig = {
  formSelector: ".popup__form",
  inputSelector: ".popup__input",
  submitButtonSelector: ".popup__button",
  inactiveButtonClass: "popup__button_disabled",
  inputErrorClass: "popup__input_type_error",
  errorClass: "popup__error_visible",
};

const placesList = document.querySelector(".places__list");
const profileTitle = document.querySelector(".profile__title");
const profileDescription = document.querySelector(".profile__description");
const profileAvatar = document.querySelector(".profile__image");
const editButton = document.querySelector(".profile__edit-button");
const addButton = document.querySelector(".profile__add-button");
const profileForm = document.forms["edit-profile"];
const cardForm = document.forms["new-place"];
const avatarForm = document.forms["edit-avatar"];
const nameInput = profileForm.elements["user-name"];
const descriptionInput = profileForm.elements["user-description"];
const imagePopup = document.querySelector(".popup_type_image");
const imageElement = imagePopup.querySelector(".popup__image");
const imageCaption = imagePopup.querySelector(".popup__caption");
const cardHandlers = {
  onPreviewPicture: showPicture,
  onLikeIcon: likeCard,
  onDeleteCard: deleteCard,
};

function showPicture({ name, link }) {
  imageElement.src = link;
  imageElement.alt = name;
  imageCaption.textContent = name;
  openModalWindow(imagePopup);
}

function openForm(form) {
  form.reset();
  clearValidation(form, validationConfig);
  openModalWindow(form.closest(".popup"));
}

function editProfile() {
  nameInput.defaultValue = profileTitle.textContent;
  descriptionInput.defaultValue = profileDescription.textContent;
  openForm(profileForm);
}

function saveProfile() {
  profileTitle.textContent = nameInput.value;
  profileDescription.textContent = descriptionInput.value;
}

function updateAvatar() {
  const link = avatarForm.elements["user-avatar"].value;
  profileAvatar.style.backgroundImage = `url("${new URL(link).href}")`;
}

function addCard() {
  const card = {
    name: cardForm.elements["place-name"].value,
    link: cardForm.elements["place-link"].value,
  };
  placesList.prepend(createCardElement(card, cardHandlers));
}

function bindSubmit(form, saveChanges) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (form.querySelector(validationConfig.submitButtonSelector).disabled) return;
    saveChanges();
    closeModalWindow(form.closest(".popup"));
    form.reset();
  });
}

enableValidation(validationConfig);
document.querySelectorAll(".popup").forEach(setCloseModalWindowEventListeners);
editButton.addEventListener("click", editProfile);
addButton.addEventListener("click", () => openForm(cardForm));
profileAvatar.addEventListener("click", () => openForm(avatarForm));
bindSubmit(profileForm, saveProfile);
bindSubmit(cardForm, addCard);
bindSubmit(avatarForm, updateAvatar);

initialCards.forEach((card) => {
  placesList.append(createCardElement(card, cardHandlers));
});
