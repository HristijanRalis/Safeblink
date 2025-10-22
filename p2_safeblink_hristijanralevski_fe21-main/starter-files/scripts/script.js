// IMPORTING FUNCTIONS

import { toggleMenu } from "./hamburger.js"; // IMPORT FUNCTION FOR HAMBURGER
import { renderNevladini } from "./nevladiniOrganizaciiDB.js"; // IMPORT FUNCTION FOR RENDER KONTAKT PAGE
import { makeTabBold } from "./tabs.js"; // IMPORT FUNCTION FOR BOLD TABS
import { infoCards, renderInfoCard } from "./informirajSeDB.js"; //INPORT FUNCTION FOR INFORMIRAJSE PAGE
import {
  setAuthenticatedUser,
  isAuthenticatedUser,
  SESSION_KEYS,
} from "./sessionHelper.js"; // IMPORT FUNCTION FOR USER AUTHENTICATION

import { renderSwiper } from "./swiper.js"; //IMPORT FUNCTION FOR SWIPER
makeTabBold(".tab");

import { passEye } from "./passwordEye.js"; // IMPORT FUNCTION FOR PASSWORD VISIBLE
import { populateDetailUSerDetails } from "./profilePage.js"; // iMPORT FUNCTION FOR UPDATED DETAILS
import { renderDiscussionCards, initDiscussionForm } from "./discusionPage.js";
import { renderComments } from "./filmCommentsDB.js";
// SPA LOGIC
// ======================================
const SUPPORTED_ROUTES_MAP = new Set([
  "informirajSe",
  "kontakt",
  "diskusii",
  "userProfil",
  "loginPage",
]);

// FOR SUPPORTED ROUTES
const isSupported = (route) => SUPPORTED_ROUTES_MAP.has(route);
const getHashRoute = () => location.hash.slice(1);

// HIDE SECTIONS
const hideSection = () => {
  document.querySelectorAll("section").forEach((section) => {
    section.style.display = "none";
  });
};

// HANDLE AUTHENTICATION
const handleAuthenticatedUserContent = () => {
  const isAuthenticated = isAuthenticatedUser();

  document
    .querySelector('a[href="#userProfil"]')
    ?.classList.toggle("hide", !isAuthenticated);
  document
    .getElementById("loginOut")
    ?.classList.toggle("hide", !isAuthenticated);
  document.querySelector(".logIn")?.classList.toggle("hide", isAuthenticated);
};

// RENDER ELEMENTS
const renderElements = () => {
  const hashRoute = getHashRoute();
  const element = document.getElementById(hashRoute);

  if (element && isSupported(hashRoute)) {
    element.style.display = "block";
  } else {
    document.getElementById("index").style.display = "block";
  }
};

// LOG OUT LOGIC
const logOutUser = () => {
  localStorage.removeItem("AUTHENTICATED_USER");
  handleAuthenticatedUserContent();

  renderInfoCard(infoCards, ".infoCardsContainer");

  document.querySelectorAll(".filter").forEach((btn) => {
    btn.classList.remove("inactiveFilter");
  });

  location.hash = "loginPage";
};

// LOAD ALL PAGE
//===========================================
window.addEventListener("load", () => {
  hideSection();
  renderElements();
  handleAuthenticatedUserContent();
  renderSwiper();
  passEye();

  const form = document.getElementById("formInputs");

  // FORM
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // inputs
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const passValid = document.querySelector(".inputWrapperPass");
    const userValid = document.querySelector(".inputWrapperUser");

    // values
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    let isValid = true;

    if (!username) {
      userValid.classList.add("incorrectCredentials");
      userValid.classList.remove("correctCredentials");
      isValid = false;
    } else {
      userValid.classList.remove("incorrectCredentials");
      userValid.classList.add("correctCredentials");
    }
    if (!password) {
      passValid.classList.add("incorrectCredentials");
      passValid.classList.remove("correctCredentials");
      isValid = false;
    } else {
      passValid.classList.remove("incorrectCredentials");
      passValid.classList.add("correctCredentials");
    }

    if (!isValid) return;
    console.log("Form is valid and can be submitted");
    const userCredential = { username, password };

    fetch("http://localhost:5000/api/authentication", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userCredential),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Authentication failed");
        }

        setAuthenticatedUser(username);
        handleAuthenticatedUserContent();
        populateDetailUSerDetails();

        // MODAL FUNCTIONALITY FOR USER AUTHENTICATED
        const modal = document.getElementById("modalLogIn");
        modal.classList.remove("hide");

        form.reset();

        usernameInput.classList.remove(
          "correctCredentials",
          "incorrectCredentials"
        );
        passwordInput.classList.remove(
          "correctCredentials",
          "incorrectCredentials"
        );
      })
      .catch(() => alert("Incorrect Credential"));
  });
});
//===========================================

// LOAD ON HASH CHANGE
//===========================================
window.addEventListener("hashchange", () => {
  hideSection();
  renderElements();

  const hash = location.hash;
  if (location.hash === "#userProfil") {
    populateDetailUSerDetails();
  }

  if (location.hash === "#diskusii") {
    renderDiscussionCards();
    initDiscussionForm();
  }
});
//===========================================

// DOM CONTENT LOAD

//===========================================
document.addEventListener("DOMContentLoaded", () => {
  renderDiscussionCards();
  renderInfoCard(infoCards, ".infoCardsContainer");
  initDiscussionForm();

  const filterBtns = document.querySelectorAll(".filter");
  const getCurrentUsername = () => {
    const user = localStorage.getItem("AUTHENTICATED_USER");
    return user ? user : null;
  };

  const saveSelectedFilters = (selectedCategories) => {
    const username = getCurrentUsername();
    if (username) {
      localStorage.setItem(
        `filters_${username}`,
        JSON.stringify(selectedCategories)
      );
    }
  };

  const getSavedSelectedFilters = () => {
    const username = getCurrentUsername();
    if (!username) return [];
    const saved = localStorage.getItem(`filters_${username}`);
    return saved ? JSON.parse(saved) : [];
  };

  const makeFilter = (selectedCategories) => {
    filterBtns.forEach((btn) => {
      const btnCategory = btn.dataset.category;
      if (selectedCategories.includes(btnCategory)) {
        btn.classList.add("inactiveFilter");
      } else {
        btn.classList.remove("inactiveFilter");
      }
    });

    const filteredCards = selectedCategories.length
      ? infoCards.filter((card) => selectedCategories.includes(card.category))
      : infoCards;

    renderInfoCard(filteredCards, ".infoCardsContainer");
  };

  const applySavedFilter = () => {
    const savedSelectedFilters = getSavedSelectedFilters();
    makeFilter(savedSelectedFilters);
  };

  // FILTER LOGIC
  filterBtns.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.category;
      const savedSelectedFilters = getSavedSelectedFilters();

      let updatedFilters;
      if (savedSelectedFilters.includes(category)) {
        updatedFilters = savedSelectedFilters.filter((cat) => cat !== category);
      } else {
        updatedFilters = [...savedSelectedFilters, category];
      }

      if (updatedFilters.length === 0) {
        renderInfoCard(infoCards, ".infoCardsContainer");
      }

      saveSelectedFilters(updatedFilters);
      makeFilter(updatedFilters);
    });
    const savedSelectedFilters = getSavedSelectedFilters();
    makeFilter(savedSelectedFilters);
  });

  // MODAL FOR USER AUTHENTICATION
  const modalLink = document.querySelector("#modalLogIn a");
  const modal = document.querySelector("#modalLogIn");

  if (modalLink && modal) {
    modalLink.addEventListener("click", (e) => {
      e.preventDefault();
      modal.classList.add("hide");
      location.hash = "informirajSe";
      handleAuthenticatedUserContent();
      applySavedFilter();
    });
  }

  const logoutBtn = document.getElementById("loginOut");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      logOutUser();
      const form = document.getElementById("formInputs");
      if (form) form.reset();
    });
  }

  // USER IMAGE
  const renderUserImage = () => {
    const userImage = document.querySelector(".userImage");
    const userLogImg = document.querySelector(".userLogImage");
    const userData = localStorage.getItem("AUTHENTICATED_USER");

    if (!userImage) return;

    userImage.innerHTML = "";

    if (userData) {
      const user = JSON.parse(userData);

      if (user.image) {
        const img = document.createElement("img");
        const imgLogin = document.createElement("img");
        img.src = user.image;
        img.alt = "User Image";
        img.className = "userImage-img";

        imgLogin.src = user.image;
        imgLogin.alt = "User Image";
        imgLogin.className = "imgLog";

        userImage.appendChild(img);
        userLogImg.append(imgLogin);
        userLogImg.classList.remove("hide");
      } else {
        userImage.textContent = "Корисникот нема прикачено слика!";
        userImage.classList.remove("hide");
      }
    } else {
      userImage.textContent = "Корисникот не е најавен!";
      userImage.classList.add("hide");
    }
  };

  // SHOW MORE BUTTON
  const showMoreBtn = document.querySelector(".showMoreCards");
  showMoreBtn.addEventListener("click", renderDiscussionCards);

  renderUserImage();
});
//===========================================
