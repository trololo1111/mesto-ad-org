const cardTemplate = document.querySelector("#card-template").content.querySelector(".card");

export function likeCard(button) {
  const active = button.classList.toggle("card__like-button_is-active");
  button.setAttribute("aria-pressed", String(active));
}

export function deleteCard(card) {
  card.remove();
}

export function createCardElement(data, { onPreviewPicture, onLikeIcon, onDeleteCard }) {
  const card = cardTemplate.cloneNode(true);
  const likeButton = card.querySelector(".card__like-button");
  const deleteButton = card.querySelector(".card__control-button_type_delete");
  const image = card.querySelector(".card__image");

  image.src = data.link;
  image.alt = data.name;
  card.querySelector(".card__title").textContent = data.name;
  likeButton.addEventListener("click", () => onLikeIcon(likeButton));
  deleteButton.addEventListener("click", () => onDeleteCard(card));
  image.addEventListener("click", () => onPreviewPicture(data));
  image.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onPreviewPicture(data);
    }
  });

  return card;
}
