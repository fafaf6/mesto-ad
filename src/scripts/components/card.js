import {
  deleteCardRequest,
  likeCardRequest,
  unlikeCardRequest,
} from "./api.js";

const likeActiveClass = "card__like-button_is-active";

export const likeCard = (likeButton, likeCountElement, cardId) => {
  const sendRequest = likeButton.classList.contains(likeActiveClass)
    ? unlikeCardRequest
    : likeCardRequest;

  sendRequest(cardId)
    .then((cardData) => {
      likeButton.classList.toggle(likeActiveClass);
      likeCountElement.textContent = cardData.likes.length;
    })
    .catch(console.error);
};

export const deleteCard = (cardElement, cardId) => {
  deleteCardRequest(cardId)
    .then(() => cardElement.remove())
    .catch(console.error);
};

const getTemplate = () => {
  return document
    .getElementById("card-template")
    .content.querySelector(".card")
    .cloneNode(true);
};

export const createCardElement = (
  data,
  { userId, onPreviewPicture, onLikeIcon, onDeleteCard }
) => {
  const cardElement = getTemplate();
  const likeButton = cardElement.querySelector(".card__like-button");
  const likeCountElement = cardElement.querySelector(".card__like-count");
  const deleteButton = cardElement.querySelector(
    ".card__control-button_type_delete"
  );
  const cardImage = cardElement.querySelector(".card__image");

  cardImage.src = data.link;
  cardImage.alt = data.name;
  cardElement.querySelector(".card__title").textContent = data.name;
  likeCountElement.textContent = data.likes.length;

  if (data.likes.some((user) => user._id === userId)) {
    likeButton.classList.add(likeActiveClass);
  }

  if (data.owner._id === userId) {
    deleteButton.addEventListener("click", () =>
      onDeleteCard(cardElement, data._id)
    );
  } else {
    deleteButton.remove();
  }

  likeButton.addEventListener("click", () =>
    onLikeIcon(likeButton, likeCountElement, data._id)
  );

  cardImage.addEventListener("click", () =>
    onPreviewPicture({ name: data.name, link: data.link })
  );

  return cardElement;
};
