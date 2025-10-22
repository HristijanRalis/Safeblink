import { timeGenerateFunction } from "./discusionDB.js";
import { isAuthenticatedUser, getAuthenticatedUser } from "./sessionHelper.js";

// DATA OF COMMENTS
export const commentsDB = [
  {
    id: "1",
    authorComment: "Hristijan Ralevski",
    dateComment: timeGenerateFunction(),
    commentDesc:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",
    image: "/starter-files/images/ralis.JPG",
  },
  {
    id: "2",
    authorComment: "Hristijana Ralevski",
    dateComment: timeGenerateFunction(),
    commentDesc:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",
    image: "/starter-files/images/hristijana.jpg",
  },
  {
    id: "3",
    authorComment: "Martin Sefanovski",
    dateComment: timeGenerateFunction(),
    commentDesc:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",
    image: "/starter-files/images/ralis.JPG",
  },
  {
    id: "4",
    authorComment: "Magdalena Deus",
    dateComment: timeGenerateFunction(),
    commentDesc:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",
    image: "/starter-files/images/magdalena.jpg",
  },
  {
    id: "5",
    authorComment: "Hristijan Ilievski",
    dateComment: timeGenerateFunction(),
    commentDesc:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",
    image: "/starter-files/images/ralis.JPG",
  },
  {
    id: "6",
    authorComment: "Boris Stisniovski",
    dateComment: timeGenerateFunction(),
    commentDesc:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",
    image: "/starter-files/images/ralis.JPG",
  },
  {
    id: "7",
    authorComment: "Magdalena Deus",
    dateComment: timeGenerateFunction(),
    commentDesc:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",
    image: "/starter-files/images/magdalena.jpg",
  },
  {
    id: "8",
    authorComment: "Ivona Ralevska",
    dateComment: timeGenerateFunction(),
    commentDesc:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",
    image: "/starter-files/images/ivona.jpg",
  },
  {
    id: "9",
    authorComment: "NIkola Sotirovski",
    dateComment: timeGenerateFunction(),
    commentDesc:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",
    image: "/starter-files/images/ralis.JPG",
  },
  {
    id: "10",
    authorComment: "Hristijana Ralevski",
    dateComment: timeGenerateFunction(),
    commentDesc:
      "Лорем ипсум е едноставен модел на текст кој се користел во печатарската индустрија. Лорем ипсум бил индустриски стандард кој се користел како модел уште пред 1500 години, кога непознат печатар зел кутија со букви и ги сложил на таков начин за да направи примерок на книга. ",
    image: "/starter-files/images/hristijana.jpg",
  },
];

// FUNCTION FOR RENDERING COMMENTS
export function renderComments() {
  const filmImpressions = document.querySelector(".filmImpressions");
  const datePublish = document.querySelector(".datePublish");
  filmImpressions.innerHTML = "";

  datePublish.textContent = `Објавено на ${timeGenerateFunction()}`;

  const commentBox = document.createElement("div");
  commentBox.className = "filmInner";
  commentBox.innerHTML = `
    <form id="commentForm">
      <textarea
        name="filmArea"
        id="filmArea"
        placeholder="Остави коментар..."
        required
      ></textarea>
    </form>
  `;

  filmImpressions.appendChild(commentBox);

  const textarea = document.querySelector("#filmArea");

  if (isAuthenticatedUser()) {
    const currentUser = getAuthenticatedUser();

    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        const newCommentText = textarea.value.trim();
        if (!newCommentText) return;

        const newComment = {
          id: Date.now().toString(),
          authorComment: currentUser.username,
          dateComment: timeGenerateFunction(),
          commentDesc: newCommentText,
          image: currentUser.image || "/starter-files/images/anonimus.jpg",
        };

        commentsDB.unshift(newComment);
        textarea.value = "";
        renderComments();
      }
    });
  } else {
    textarea.addEventListener("focus", () => {
      location.hash = "#loginPage";
      console.log("clicked area");
    });

    textarea.addEventListener("click", () => {
      location.hash = "#loginPage";
      console.log("clicked area");
    });

    textarea.setAttribute("readonly", true);
    textarea.placeholder = "Најави се за да коментираш...";
    textarea.style.cursor = "pointer";
  }

  // Render all comments
  commentsDB.forEach((comment) => {
    const commentHTML = `
      <div class="filmComments">
        <div class="filmInnerComment">
          <div class="authorComment">
            <p>${comment.commentDesc}</p>
          </div>
          <div id="author">
            <div class="authorImg">
              <img src="${comment.image}" alt="${comment.authorComment}">
              <p>${comment.authorComment}</p>
            </div>
            <div class="commentDate">
              <p>${comment.dateComment}</p>
            </div>
          </div>
        </div>
      </div>
    `;
    filmImpressions.innerHTML += commentHTML;
  });
}

renderComments();
