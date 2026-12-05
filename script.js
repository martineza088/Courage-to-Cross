const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
}

const bridgeTable = document.querySelector("#bridge-table");

if (bridgeTable) {
  const sortButtons = bridgeTable.querySelectorAll(".sort-button");
  sortButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const column = button.dataset.sort === "state" ? 1 : 0;
      const header = button.closest("th");
      const descending = header.getAttribute("aria-sort") === "ascending";
      const direction = descending ? -1 : 1;
      const rows = Array.from(bridgeTable.tBodies[0].rows);

      rows.sort((a, b) => {
        const first = a.cells[column].textContent.trim().toLocaleLowerCase();
        const second = b.cells[column].textContent.trim().toLocaleLowerCase();
        return first.localeCompare(second) * direction;
      });

      rows.forEach((row) => bridgeTable.tBodies[0].appendChild(row));
      sortButtons.forEach((otherButton) => {
        const otherHeader = otherButton.closest("th");
        otherHeader.setAttribute("aria-sort", otherButton === button ? (descending ? "descending" : "ascending") : "none");
        otherButton.querySelector("span").textContent = otherButton === button ? (descending ? "↓" : "↑") : "↕";
      });
    });
  });
}
