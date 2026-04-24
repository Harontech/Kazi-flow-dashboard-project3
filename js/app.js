(function () {
  const body = document.body;
  const sidebar = document.querySelector("[data-sidebar]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const menuClose = document.querySelector("[data-menu-close]");

  function setMenuState(isOpen) {
    if (!sidebar) {
      return;
    }

    body.classList.toggle("menu-open", isOpen);
  }

  if (menuToggle && menuClose && sidebar) {
    menuToggle.addEventListener("click", function () {
      setMenuState(true);
    });

    menuClose.addEventListener("click", function () {
      setMenuState(false);
    });

    document.addEventListener("click", function (event) {
      if (window.innerWidth > 1180 || !body.classList.contains("menu-open")) {
        return;
      }

      if (
        sidebar.contains(event.target) ||
        menuToggle.contains(event.target)
      ) {
        return;
      }

      setMenuState(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && body.classList.contains("menu-open")) {
        setMenuState(false);
        menuToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1180) {
        setMenuState(false);
      }
    });
  }

  const rangeButtons = document.querySelectorAll("[data-range-button]");
  const rangeValues = document.querySelectorAll("[data-range-value]");
  const rangeNotes = document.querySelectorAll("[data-range-note]");

  function setRange(mode) {
    rangeButtons.forEach(function (button) {
      button.classList.toggle("is-active", button.getAttribute("data-range-button") === mode);
    });

    rangeValues.forEach(function (item) {
      item.textContent = item.getAttribute("data-" + mode);
    });

    rangeNotes.forEach(function (item) {
      item.textContent = item.getAttribute("data-" + mode);
    });
  }

  rangeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setRange(button.getAttribute("data-range-button"));
    });
  });

  if (rangeButtons.length) {
    setRange("today");
  }

  const boardButtons = document.querySelectorAll("[data-board-button]");
  const boardPanels = document.querySelectorAll("[data-board-panel]");

  function setBoardPanel(target) {
    boardButtons.forEach(function (button) {
      const isActive = button.getAttribute("data-board-button") === target;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
    });

    boardPanels.forEach(function (panel) {
      const isActive = panel.getAttribute("data-board-panel") === target;
      panel.hidden = !isActive;
      panel.classList.toggle("is-active", isActive);
    });
  }

  boardButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setBoardPanel(button.getAttribute("data-board-button"));
    });
  });

  if (boardButtons.length) {
    setBoardPanel("delivery");
  }
})();
