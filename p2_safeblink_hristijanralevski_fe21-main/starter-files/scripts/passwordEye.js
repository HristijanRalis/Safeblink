// PASSWORD VISIBILITY LOGIC
export function passEye() {
  const eye = document.getElementById("eye");
  const password = document.getElementById("password");

  eye.addEventListener("click", () => {
    const type =
      password.getAttribute("type") === "password" ? "text" : "password";
    password.setAttribute("type", type);
    eye.classList.toggle("fa-eye");
    eye.classList.toggle("fa-eye-slash");
  });
}
