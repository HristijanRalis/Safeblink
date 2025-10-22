// USER DATA  AUTHENTICATION

export const SESSION_KEYS = {
  AUTHENTICATED_USER: "AUTHENTICATED_USER",
};

export const USER_INFO_MAP = {
  User123: {
    username: "Hristijan Ralevski",
    birthDay: 2000,
    email: "hristijan.ralevski@hotmail.com",
    sex: "Машки",
    image: "/starter-files/images/ralissSmea.jpg",
  },
  User456: {
    username: "Igor Ralevski",
    birthDay: 2000,
    email: "igor.ralevski@hotmail.com",
    sex: "Машки",
    image: "/starter-files/images/anonimus.jpg",
  },
  User789: {
    username: "Magdalena Ralevska",
    birthDay: 2000,
    email: "magdalena.ralevska@hotmail.com",
    sex: "Женски",
    image: "/starter-files/images/anonimus.jpg",
  },
};

// SET user into localStorage
export const setAuthenticatedUser = (username) => {
  const savedUser = localStorage.getItem(`user_data${username}`);

  const userInfo = savedUser ? JSON.parse(savedUser) : USER_INFO_MAP[username];

  localStorage.setItem(
    SESSION_KEYS.AUTHENTICATED_USER,
    JSON.stringify({ username, ...userInfo })
  );
};

// GET USER FROM localStorage
export const getAuthenticatedUser = () => {
  return JSON.parse(localStorage.getItem(SESSION_KEYS.AUTHENTICATED_USER));
};

// CHECK IS AUTHENTICATED
export const isAuthenticatedUser = () => {
  return Boolean(localStorage.getItem(SESSION_KEYS.AUTHENTICATED_USER));
};

// UPDATE DETAIL FOR USER
export const updateAuthenticatedUser = (updatedUserDetails) => {
  localStorage.setItem(
    SESSION_KEYS.AUTHENTICATED_USER,
    JSON.stringify(updatedUserDetails)
  );
};
