import { diskusiiData, timeGenerateFunction } from "./discusionDB.js";
import { isAuthenticatedUser, getAuthenticatedUser } from "./sessionHelper.js";
let cardsPerPage = 8;
let currentIndex = 0;

const diskusiiContent = document.querySelector(".discussionCardsContainer");

const addDiscussionForm = document.getElementById("addDiscussionForm");

if (addDiscussionForm && !isAuthenticatedUser()) {
  addDiscussionForm.style.display = "none";
}

// FUNCTION FOR RENDERING CARDS
export const renderDiscussionCards = () => {
  const showMoreBtn = document.querySelector(".showMoreCards");
  let cards = "";

  const nextCards = diskusiiData.slice(
    currentIndex,
    currentIndex + cardsPerPage
  );

  nextCards.forEach((card) => {
    console.log("Rendering card:", card);
    cards += `
        <div class="discusionCard">
        <div class="cardDiscussionInner">
            <p class="discusionText">${card.descriptionCard}</p>
            
             <div class="userINformation">
                <div class="author">
                      <div class="disussionUser">
                        <img src="${
                          card.image || "/starter-files/images/anonimus.jpg"
                        }" alt="${card.authorCard}" />
                        <p>${card.authorCard}</p>
                     </div>
                 </div>
                 <div class="discusionDate">
                        <p>${card.date}</p>
                        <p>${card.time}</p>
                 </div>     
                 
               
             </div>
               <div class="userComment">
                    <textarea class="discussionComment" placeholder="Пиши коментар..."></textarea>
                 </div>

                 <div class="impressions">
                    <i class="fa-solid fa-plus"></i>
                    <p>5 Коментари</p>
                    <p>84 Реакции</p>

                 </div>
        </div>
        </div>
    `;
  });

  diskusiiContent.innerHTML += cards;
  backgroundCard();

  currentIndex += cardsPerPage;

  if (currentIndex >= diskusiiData.length) {
    showMoreBtn.style.display = "none";
  }
};

// FUNCTION FOR ADDING BACKGROUND TO CARDS
export const backgroundCard = () => {
  const cards = document.querySelectorAll(".discusionCard");

  cards.forEach((card, index) => {
    const cardInner = card.querySelector(".cardDiscussionInner");
    const i = index + 1;

    if (i % 2 === 0) {
      cardInner.style.backgroundColor = "#4b7cf366";
    }

    if (i % 2 !== 0) {
      cardInner.style.backgroundColor = "#8f39ec66";
    }

    if (i % 3 === 0) {
      cardInner.style.backgroundColor = "#83eab166";
    }
  });
};

// EVENT FOR TEXTAREA
export const initDiscussionForm = () => {
  const addDiscussionForm = document.getElementById("addDiscussionForm");
  const textarea = document.querySelector("#addDiscussion");

  if (!addDiscussionForm || !textarea) return;

  if (!isAuthenticatedUser()) {
    addDiscussionForm.style.display = "none";
  }

  if (addDiscussionForm.dataset.listenerAttached === "true") return;
  addDiscussionForm.dataset.listenerAttached = "true";

  if (textarea) {
    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        console.log("Pressed key:", e.key, "Shift:", e.shiftKey);

        if (!isAuthenticatedUser()) return;

        const text = textarea.value.trim();
        if (!text) return;

        const user = getAuthenticatedUser();
        const newCard = {
          id: Date.now(),
          descriptionCard: text,
          date: timeGenerateFunction(),
          time: new Date().toLocaleTimeString("mk-MK", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          authorCard: user?.username || "Anonymous",
          image: user?.image || "/starter-files/images/anonimus.jpg",
        };

        const updatedDiskusiiData = [newCard, ...diskusiiData];

        diskusiiData.length = 0;
        diskusiiData.push(...updatedDiskusiiData);

        localStorage.setItem("diskusiiData", JSON.stringify(diskusiiData));

        diskusiiContent.innerHTML = "";
        currentIndex = 0;
        renderDiscussionCards();

        textarea.value = "";
      }
    });
  } else {
    alert("Textarea doesn't Exist!");
  }
};

// Initialize the discussion form
initDiscussionForm();
