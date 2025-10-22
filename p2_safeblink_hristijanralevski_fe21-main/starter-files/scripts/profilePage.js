// PROFILE PAGE FOR USER DETAILS+
import {
  getAuthenticatedUser,
  updateAuthenticatedUser,
} from "./sessionHelper.js";

// FUNCTION FOR UPDATE USER DETAILS FOR EMAIL & BIRTHDAY
export const populateDetailUSerDetails = () => {
  const user = getAuthenticatedUser();
  if (!user) {
    alert("Корисникот нее најавен! ");
    return;
  }

  const { username, email, password, birthDay, sex } = user;
  if (!username && !email && !password && !birthDay && !sex) {
    alert("No user authenticated.");
    return;
  }

  // FILL PLACEHOLDERS WITH USER DETAILS
  const userName = document.getElementById("userName");
  const userEmail = document.getElementById("userEmail");
  const userPass = document.getElementById("userPass");
  const userBday = document.getElementById("userBday");
  const userSex = document.getElementById("userSex");

  userName.value = username;
  userEmail.value = email;
  userPass.value = password;
  userBday.value = birthDay;
  userSex.value = sex;

  // CHANGE LOGIC
  const inputsContainer = document.querySelectorAll(".changeDetailUser");
  inputsContainer.forEach((container) => {
    const input = container.querySelector("input");
    const changeBtn = container.querySelector(".changeBtn");

    container.addEventListener("mouseover", () => {
      changeBtn.classList.remove("hide");
      console.log(changeBtn);
    });

    document.addEventListener("mouseout", (e) => {
      if (!container.contains(e.target)) {
        changeBtn.classList.add("hide");
      }
    });
  });

  const saveEmail = document.getElementById("saveEmail");
  saveEmail.addEventListener("click", () => {
    const emailValue = userEmail.value;

    if (!emailValue) {
      alert("Треба да внесеш Емаил адреса!");
      return;
    }

    // Get user email
    const userDetail = getAuthenticatedUser();
    userDetail.email = emailValue;

    // Save the updated details to localStorage
    updateAuthenticatedUser(userDetail);
  });
  const saveBirth = document.getElementById("saveBirth");
  saveBirth.addEventListener("click", () => {
    const birthValue = userBday.value;

    if (!birthValue) {
      alert("Мора да внесете година на раѓање!");
      return;
    }

    // Get birthday from user
    const userDetail = getAuthenticatedUser();
    userDetail.birthDay = birthValue;

    updateAuthenticatedUser(userDetail);
  });
};
populateDetailUSerDetails();
