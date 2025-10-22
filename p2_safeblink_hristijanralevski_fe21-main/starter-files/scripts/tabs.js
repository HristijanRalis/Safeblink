// FUNCTION FOR "active" property in informirajSe section
// LOGIC

export function makeTabBold(selector, activeClass = "active") {
  const tabs = document.querySelectorAll(selector);

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.add(activeClass));

      tab.classList.remove(activeClass);
    });
  });
}
