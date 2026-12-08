const cursorBlob = document.getElementById("cursor-blob");

let targetX = window.innerWidth * 0.3;
let targetY = window.innerHeight * 0.3;
let currentX = targetX;
let currentY = targetY;

window.addEventListener("mousemove", (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animateBlob() {
  // Smooth easing so the blob glides behind the cursor
  currentX += (targetX - currentX) * 0.08;
  currentY += (targetY - currentY) * 0.08;

  if (cursorBlob) {
    cursorBlob.style.left = `${currentX}px`;
    cursorBlob.style.top = `${currentY}px`;
  }

  requestAnimationFrame(animateBlob);
}

animateBlob();

// --- Glitch Transition on Page Navigation ---
const glitchOverlay = document.getElementById("glitch-transition");

document.querySelectorAll("a[href]").forEach((link) => {
  link.addEventListener("click", (e) => {
    const destination = link.getAttribute("href");
    if (
      !destination ||
      destination.startsWith("#") ||
      destination.startsWith("mailto:") ||
      link.target === "_blank"
    ) {
      return;
    }

    e.preventDefault();
    if (glitchOverlay) {
      glitchOverlay.classList.remove("is-active");
      void glitchOverlay.offsetWidth;
      glitchOverlay.classList.add("is-active");
    }

    setTimeout(() => {
      window.location.href = destination;
    }, 320);
  });
});