/* Titik masuk: siapkan semua bagian, putar intro (sekali per sesi), lalu hero. */
import { wait } from "./core.js";
import { initScroll, go, onScroll } from "./scroll.js";
import { initCursor, initMenubar, markNav } from "./ui.js";
import { initHero, heroIn } from "./hero.js";
import { initStory, aboutY, endY, storyTop, storyP, SP } from "./story.js";
import { initDesk, openDesk, closeDesk, openApp, deskOpen, deskBusy } from "./desktop.js";
import "./apps-work.js";
import "./apps-info.js";
import "./apps-talk.js";
import { introWanted, playIntro } from "./intro.js";
import { initStat } from "./stat.js";

window.__boot = true;
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

let introOn = false, navBusy = false;

/* menubar, tombol hero, polaroid hero ("project:id"), dan semua [data-go] */
async function navigate(id) {
  if (navBusy || deskBusy() || introOn) return;
  navBusy = true;
  try {
    if (id === "home" || id === "about") {
      if (deskOpen()) await closeDesk();
      await go(id === "home" ? 0 : aboutY());
    } else if (id === "work" || id === "chat") {
      if (!deskOpen()) { await go(endY()); await openDesk(); }
      openApp(id);
    } else if (id.startsWith("project:")) {
      /* polaroid di hero: buka desktop lalu jendela proyeknya */
      if (!deskOpen()) { await go(endY()); await openDesk(); }
      openApp("project", { id: id.slice(8) });
    }
  } finally {
    navBusy = false;
  }
}

initCursor();
initScroll();
initMenubar(navigate);
initHero();
initStory({
  onOpen: () => { if (!deskOpen() && !deskBusy() && !navBusy) openDesk(); },
  blocked: () => deskOpen() || deskBusy() || introOn || navBusy
});
initDesk();
initStat();

document.addEventListener("click", e => {
  const b = e.target.closest("[data-go]");
  if (!b) return;
  e.preventDefault();
  navigate(b.dataset.go);
});
onScroll(y => {
  if (deskOpen()) return;
  markNav(y < storyTop() - innerHeight * .4 ? "" : storyP() < SP.f0 ? "about" : "work");
});
scrollTo(0, 0);

(async () => {
  await Promise.race([document.fonts ? document.fonts.ready : null, wait(1200)]);
  if (introWanted()) {
    introOn = true;
    await playIntro(heroIn);
    introOn = false;
  } else heroIn();
})();
