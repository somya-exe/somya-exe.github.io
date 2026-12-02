
function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}
setInterval(updateClock, 1000);
updateClock();

document.getElementById("theme-toggle").addEventListener("click", function () {
  document.body.classList.toggle("dark");
  this.textContent = document.body.classList.contains("dark")
    ? "day mode"
    : "night mode";
});

gsap.from(".card", {
  y: 35,
  opacity: 0,
  duration: 0.8,
  stagger: 0.12,
  ease: "power3.out",
});

const polaroid = document.querySelector(".polaroid-frame");
const floatAnim = gsap.to(polaroid, {
  y: -6,
  rotation: 1.5,
  duration: 2.2,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
});

polaroid.addEventListener("mouseenter", () => {
  floatAnim.pause();
  gsap.to(polaroid, { rotation: -4, scale: 1.05, y: -4, duration: 0.3 });
});

polaroid.addEventListener("mouseleave", () => {
  gsap.to(polaroid, {
    rotation: 0,
    scale: 1,
    y: 0,
    duration: 0.3,
    onComplete: () => floatAnim.resume(),
  });
});

gsap.to(".pulse-dot", {
  scale: 1.6,
  opacity: 0.35,
  duration: 0.9,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
});

document.querySelectorAll(".pill").forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    gsap.to(btn, { y: -4, scale: 1.04, duration: 0.2, ease: "power2.out" });
  });
  btn.addEventListener("mouseleave", () => {
    gsap.to(btn, { y: 0, scale: 1, duration: 0.2, ease: "power2.out" });
  });
});

