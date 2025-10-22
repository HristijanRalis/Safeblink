// PAGE FOR KONTAKT

// === DATA ===
const nevladiniData = [
  {
    id: "1",
    description:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години",
  },
  {
    id: "2",
    description:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години",
  },
  {
    id: "3",
    description:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години",
  },
  {
    id: "4",
    description:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години",
  },
];

// === SELECTOR ===
const nevladiniContainer = document.querySelector(".nevladini-container");

// === RENDER SINGLE CARD ===
const renderSingleNevladina = function (data) {
  const nevladiniCard = document.createElement("div");
  nevladiniCard.className = "nevladini-card";

  const descriptionBlock = document.createElement("div");
  descriptionBlock.className = "nevladina-description";
  descriptionBlock.innerHTML = `
      <h4>NGO ${data.id}</h4>
      <p>${data.description}</p>
    `;

  const btnContainer = document.createElement("div");
  btnContainer.className = "btn-container";

  const btnKontakt = document.createElement("button");
  btnKontakt.className = "btn-kontakt";
  btnKontakt.textContent = "Линк";

  btnContainer.appendChild(btnKontakt);
  nevladiniCard.append(descriptionBlock, btnContainer);

  nevladiniContainer.appendChild(nevladiniCard);
};

// === RENDER ALL ===
export const renderNevladini = function () {
  nevladiniData.forEach((data) => renderSingleNevladina(data));
};

// === CALL FUNCTION ===
renderNevladini();
