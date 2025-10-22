import { renderComments } from "./filmCommentsDB.js";

const MOST_WATCHED_CATEGORY = "most-watched";
const ACTUAL_CATEGORY = "actual";
const TEXT_CATEGORY = "text";

// ARRAY FOR DIFERENT CARDS
export const infoCards = [
  {
    id: "1",
    desc: "Kingdom of Heaven is a 2005 epic historical drama film directed and produced by Ridley Scott and written by William Monahan. It features an ensemble cast including Orlando Bloom, Eva Green, Jeremy Irons, David Thewlis, Brendan Gleeson, Marton Csokas, and Liam Neeson.",
    header: "Kingdom Of Heaven",
    img: "/starter-files/images/infoImages/img1.jpg",
    category: MOST_WATCHED_CATEGORY,
    video: "https://youtu.be/60h6lpnSgck?si=NMBBqOOhwG5Gzhc0",
  },
  {
    id: "2",
    desc: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.",
    header: "Lord Of The Rings",
    img: "/starter-files/images/infoImages/img2.jpg",
    category: ACTUAL_CATEGORY,
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
  },
  {
    id: "3",
    desc: "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард...",
    header: "The Hobbit",
    img: "/starter-files/images/infoImages/img3.jpg",
    category: MOST_WATCHED_CATEGORY,
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
  },
  {
    id: "4",
    desc: "Schindler's List is a 1993 American epic historical drama film directed and produced by Steven Spielberg and written by Steven Zaillian. It is based on the historical novel Schindler's Ark (1982) by Thomas Keneally. ",
    header: "Schindler List",
    img: "/starter-files/images/infoImages/img4.jpg",
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
    category: TEXT_CATEGORY,
  },
  {
    id: "5",
    desc: "A boy steered towards a path of petty crime, David's trajectory takes an unexpected turn through a bond with the unassuming priest Paul. Initially at odds, David finds himself needing Paul's help to correct his path in life.",
    header: "90 Timers",
    img: "/starter-files/images/infoImages/img5.jpg",
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
    category: MOST_WATCHED_CATEGORY,
  },
  {
    id: "6",
    desc: "The Godfather is a 1972 American epic gangster film[2] directed by Francis Ford Coppola, who co-wrote the screenplay with Mario Puzo, based on Puzo's best-selling 1969 novel.",
    header: "The Godfather",
    img: "/starter-files/images/infoImages/img6.jpg",
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
    category: TEXT_CATEGORY,
  },
  {
    id: "7",
    desc: "Scarface is a 1983 American crime drama film directed by Brian De Palma, written by Oliver Stone and starring Al Pacino.[6] It is a remake of the 1932 film,[7][8][9] in turn based on the novel first published in 1930 by Armitage Trail.",
    header: "Scarface",
    img: "/starter-files/images/infoImages/img7.jpg",
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
    category: TEXT_CATEGORY,
  },
  {
    id: "8",
    desc: "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард...",
    header: "The Avengers",
    img: "/starter-files/images/infoImages/img8.jpg",
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
    category: ACTUAL_CATEGORY,
  },
  {
    id: "9",
    desc: "Mission: Impossible is an American series of action spy films, based on the 1966 TV series created by Bruce Geller. The series is mainly produced by Tom Cruise, who plays Ethan Hunt, an agent of the Impossible Mission Force (IMF).",
    header: "Mission Impossible",
    img: "/starter-files/images/infoImages/img9.jpg",
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
    category: TEXT_CATEGORY,
  },
  {
    id: "10",
    desc: "Stargate SG-1 is a military science fiction television series created by Brad Wright and Jonathan Glassner. The series resumes the story of the 1994 Stargate film, where a military team led by Colonel Jack O'Neill and supported by the archeologist Daniel Jackson use an ancient alien artifact called the Stargate",
    header: "The Star Gate",
    img: "/starter-files/images/infoImages/img10.jpg",
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
    category: ACTUAL_CATEGORY,
  },
  {
    id: "11",
    desc: "Schindler's List is a 1993 American epic historical drama film directed and produced by Steven Spielberg and written by Steven Zaillian. It is based on the historical novel Schindler's Ark (1982) by Thomas Keneally.",
    header: "The Schindler List",
    img: "/starter-files/images/infoImages/img11.jpg",
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
    category: MOST_WATCHED_CATEGORY,
  },
  {
    id: "12",
    desc: "Home Alone is a 1990 American Christmas comedy film directed by Chris Columbus, and written and produced by John Hughes. The first film in the Home Alone franchise, the film stars Macaulay Culkin as Kevin McCallister,",
    header: "Home Alone",
    img: "/starter-files/images/infoImages/img12.jpg",
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
    category: MOST_WATCHED_CATEGORY,
  },
  {
    id: "13",
    desc: "Goodfellas (stylized as GoodFellas) is a 1990 American biographical gangster film[5] directed by Martin Scorsese, written by Nicholas Pileggi and Scorsese, and produced by Irwin Winkler. It is a film adaptation of Pileggi's 1985 nonfiction book Wiseguy",
    header: "Goodfelas",
    img: "/starter-files/images/infoImages/img13.jpg",
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
    category: ACTUAL_CATEGORY,
  },
  {
    id: "14",
    desc: "The jury in a New York City murder trial is frustrated by a single member whose skeptical caution forces them to more carefully consider the evidence before jumping to a hasty verdict.",
    header: "12 Angry Men",
    img: "/starter-files/images/infoImages/img14.jpg",
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
    category: ACTUAL_CATEGORY,
  },
  {
    id: "15",
    desc: "The Shawshank Redemption is a 1994 American prison drama film written and directed by Frank Darabont, based on the 1982 Stephen King novella Rita Hayworth and Shawshank Redemption. ",
    header: "The Shawshank Redemption",
    img: "/starter-files/images/infoImages/img15.jpg",
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
    category: ACTUAL_CATEGORY,
  },
  {
    id: "16",
    desc: "Forrest Gump is a 1994 American comedy-drama film directed by Robert Zemeckis. An adaptation of the 1986 novel by Winston Groom, the screenplay of the film is written by Eric Roth.",
    header: "Forrest Gump",
    img: "/starter-files/images/infoImages/img16.jpg",
    video: "https://youtu.be/KartNo8EDWY?si=-_Ro9HsXiYM5ILCo",
    category: MOST_WATCHED_CATEGORY,
  },
];

// ====== LOGIC FOR CREATING CARDS IN informirajSe section
export function renderInfoCard(cardsArr, containerSelector) {
  const informirajSeContainer = document.querySelector(containerSelector);

  if (!informirajSeContainer || !Array.isArray(cardsArr)) return;

  informirajSeContainer.innerHTML = "";

  for (let i = 0; i < cardsArr.length; i += 4) {
    const cardGroup = cardsArr.slice(i, i + 4);

    // Create a container for 4 cards
    const groupDiv = document.createElement("div");
    groupDiv.classList.add("cardFlexContainer");

    cardGroup.forEach((card) => {
      const cardHTML = `
          <article class="card" style="background-image: url('${card.img}'); background-size: cover; background-position: top; background-repeat: no-repeat;" data-id="${card.id}" data-category="${card.category}">
            <div class="cardInfo" >
              <div class="cardInfoInner" >
              <div class="play">
              <i class="fa-3x fa-solid fa-play"></i>
              </div>

              <div class="cardDescription">
                 <h3 class="card-header">${card.header}</h3>
                 <p class="card-desc">${card.desc}</p>
                 <p class='datum'>Објавено на 6/05/25</p>
                </div>
              
              </div>
            </div>
          </article>
        `;
      groupDiv.insertAdjacentHTML("beforeend", cardHTML);
    });

    informirajSeContainer.appendChild(groupDiv);
    groupDiv.querySelectorAll(".card").forEach((article) => {
      const cardId = article.getAttribute("data-id");
      const card = cardsArr.find((c) => c.id === cardId);
      if (card) {
        article.addEventListener("click", () => {
          console.log("clicked card");
          displayVideo(card);
        });
      }
    });
  }
}

// MODAL FOR VIDEO CONTENT
function displayVideo(card) {
  const videoSection = document.getElementById("videoSection");
  const filmName = document.querySelector(".filmName");
  const filmDescription = document.querySelector(".filmDescription");
  const videoPlayer = document.querySelector(".videoPlayer");

  videoPlayer.innerHTML = "";

  const iframe = document.createElement("iframe");

  iframe.src = convertToEmbedUrl(card.video);
  iframe.width = "800";
  iframe.height = "800";
  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
  iframe.allowFullscreen = true;

  videoPlayer.append(iframe);

  filmName.textContent = card.header;
  filmDescription.textContent = card.desc;
  renderComments();
  videoSection.classList.remove("hide");
}

// Event for hiding videoSection with Escape keydown
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    hideVideoSection();
  }
});

// CLICK ON videoSection
const videoSection = document.getElementById("videoSection");
videoSection.addEventListener("click", (e) => {
  if (e.target === videoSection) {
    hideVideoSection();
  }
});

// HIDE FUNCTION
function hideVideoSection() {
  const videoSection = document.getElementById("videoSection");
  const videoPlayer = document.querySelector(".videoPlayer");
  videoSection.classList.add("hide");
  videoPlayer.innerHTML = "";
}

// CONVERT YOUTUBE URL TO EMBED URL
function convertToEmbedUrl(url) {
  let videoId = null;

  if (url.includes("youtu.be")) {
    videoId = url.split("youtu.be/")[1].split("?")[0];
  } else if (url.includes("youtube.com")) {
    const urlObj = new URL(url);
    videoId = urlObj.searchParams.get("v");
  }

  if (!videoId) {
    console.warn("Invalid YouTube URL:", url);
    return url; // fallback to original URL
  }

  return `https://www.youtube.com/embed/${videoId}`;
}
