import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3/+esm";
import "./style.css";

document.getElementById("otter-on-back").addEventListener("click", () => {
  openClam.restart();
});

// pivots: x% y% of each part's own box
gsap.set("#front-leg", { transformOrigin: "100% 80%" }); // shoulder
gsap.set("#clam-top", { transformOrigin: "100% 0%" }); // hinge
gsap.set("#tail", { transformOrigin: "100% 0%" });
gsap.set("#back-leg", { transformOrigin: "100% 0%" });
gsap.set("#heart", { transformOrigin: "50% 50%", scale: 0 });

// idle
const idle = { duration: 2, yoyo: true, repeat: -1, ease: "sine.inOut" };
gsap.to("#otter-on-back", { y: 10, ...idle });
gsap.to("#tail", { rotation: 10, ...idle, duration: 1.4 });
gsap.to("#back-leg", { rotation: 10, ...idle, duration: 1.2 });
gsap.to("#front-leg", { rotation: 10, ...idle, duration: 1.3 });

// one tap, played three times
const tap = gsap
  .timeline({ repeat: 2 })
  .to("#front-leg", { rotation: -35, duration: 0.35, ease: "power2.out" })
  .to("#front-leg", { rotation: 0, duration: 0.12, ease: "power2.in" });

const openClam = gsap
  .timeline({ paused: true })
  .add(tap)
  .to("#clam-top", { rotation: 40, duration: 0.4, ease: "back.out(2)" })
  .to(
    "#heart",
    { scale: 1, y: -70, duration: 0.6, ease: "back.out(2)" },
    "<0.1",
  )
  .to("#heart", { y: -110, opacity: 0, duration: 0.8 }, "+=0.6")
  .to("#clam-top", { rotation: 0, duration: 0.3 });
