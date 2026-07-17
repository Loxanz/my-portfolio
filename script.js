const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".site-nav");
const navigationLinks = [...document.querySelectorAll(".site-nav a")];
const sections = [...document.querySelectorAll("main section[id]")];
const typedCommand = document.querySelector("#typed-command");

let headerUpdatePending = false;
let headerIsScrolled = false;

const updateHeader = () => {
  const shouldBeScrolled = window.scrollY > 20;

  if (shouldBeScrolled !== headerIsScrolled) {
    header.classList.toggle("scrolled", shouldBeScrolled);
    headerIsScrolled = shouldBeScrolled;
  }

  headerUpdatePending = false;
};

const requestHeaderUpdate = () => {
  if (headerUpdatePending) return;
  headerUpdatePending = true;
  window.requestAnimationFrame(updateHeader);
};

const closeMenu = () => {
  menuButton.classList.remove("open");
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
};

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

navigationLinks.forEach((link) => link.addEventListener("click", closeMenu));

window.addEventListener("scroll", requestHeaderUpdate, { passive: true });
updateHeader();

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visibleSection = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visibleSection) return;

    navigationLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${visibleSection.target.id}`,
      );
    });
  },
  { rootMargin: "-25% 0px -55%", threshold: [0, 0.25, 0.5] },
);

sections.forEach((section) => sectionObserver.observe(section));

const command = "npm run build";
let characterIndex = 0;

const typeCommand = () => {
  if (characterIndex < command.length) {
    typedCommand.textContent += command[characterIndex];
    characterIndex += 1;
    window.setTimeout(typeCommand, 115);
    return;
  }

  window.setTimeout(() => {
    typedCommand.textContent = "";
    characterIndex = 0;
    typeCommand();
  }, 2200);
};

window.setTimeout(typeCommand, 900);
