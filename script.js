const themeToggle = document.getElementById("themeToggle");
const currentYear = document.getElementById("currentYear");
const body = document.body;

function setTheme(theme) {
  const isDark = theme === "dark";
  body.classList.toggle("dark-mode", isDark);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
  localStorage.setItem("emu-commando-theme", theme);
}

const savedTheme = localStorage.getItem("emu-commando-theme");
const preferredDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (preferredDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const nextTheme = body.classList.contains("dark-mode") ? "light" : "dark";
  setTheme(nextTheme);
});

currentYear.textContent = new Date().getFullYear();

/*java*/
// The Yaris Cross drives along the bottom and can be dragged with a mouse or finger.
const yarisCar = document.getElementById("yarisCar");
const carLane = document.getElementById("carLane");

if (yarisCar && carLane) {
  let carX = 0;
  let direction = 1;
  let isDragging = false;
  let dragOffsetX = 0;
  let previousTime = 0;
  const carSpeed = 75; // pixels per second
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function getMaxCarX() {
    return Math.max(0, carLane.clientWidth - yarisCar.getBoundingClientRect().width);
  }

  function placeCar() {
    carX = Math.min(Math.max(0, carX), getMaxCarX());
    yarisCar.style.left = `${carX}px`;
  }

  function drive(timestamp) {
    if (!previousTime) previousTime = timestamp;
    const elapsed = Math.min((timestamp - previousTime) / 1000, 0.05);
    previousTime = timestamp;

    if (!isDragging && !reducedMotion) {
      const maxX = getMaxCarX();
      carX += direction * carSpeed * elapsed;

      if (carX >= maxX) {
        carX = maxX;
        direction = -1;
      } else if (carX <= 0) {
        carX = 0;
        direction = 1;
      }
      placeCar();
    }

    window.requestAnimationFrame(drive);
  }

  yarisCar.addEventListener("pointerdown", (event) => {
    isDragging = true;
    dragOffsetX = event.clientX - yarisCar.getBoundingClientRect().left;
    yarisCar.setPointerCapture(event.pointerId);
    yarisCar.style.cursor = "grabbing";
    event.preventDefault();
  });

  yarisCar.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    const laneLeft = carLane.getBoundingClientRect().left;
    carX = event.clientX - laneLeft - dragOffsetX;
    placeCar();
  });

  function releaseCar() {
    if (!isDragging) return;
    isDragging = false;
    yarisCar.style.cursor = "grab";
    // Drive toward the opposite edge after the user lets go.
    direction = carX > getMaxCarX() / 2 ? 1 : -1;
  }

  yarisCar.addEventListener("pointerup", releaseCar);
  yarisCar.addEventListener("pointercancel", releaseCar);
  yarisCar.addEventListener("lostpointercapture", releaseCar);

  yarisCar.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    carX += event.key === "ArrowRight" ? 24 : -24;
    placeCar();
  });

  window.addEventListener("resize", placeCar);
  placeCar();
  window.requestAnimationFrame(drive);
}
