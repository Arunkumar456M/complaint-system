// Button click → go to main app
function startApp() {
  window.location.href = "app.html"; // next page
}

// Particle background
particlesJS("particles-js", {
  particles: {
    number: { value: 60 },
    size: { value: 3 },
    color: { value: "#00ffae" },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#00ffae",
      opacity: 0.4
    },
    move: {
      speed: 2
    }
  }
});