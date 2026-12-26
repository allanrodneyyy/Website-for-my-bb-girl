const envelope = document.querySelector("#envelope");
const overlay = document.querySelector("#letter-overlay");
const closeButton = document.querySelector("#close-letter");
const petals = document.querySelector(".petals");
const letterCard = document.querySelector("#letter-card");
const letterPage = document.querySelector("#letter-page");
const pageCount = document.querySelector("#page-count");
const previousPage = document.querySelector("#previous-page");
const nextPage = document.querySelector("#next-page");
const fallingPage = document.querySelector("#falling-page");

const photoPages = [
  ["091508cd-c15c-4fd1-bf5f-1fc38fd900d9.jpeg", "By the Harbour", "A sunny waterfront selfie beneath the Sydney Harbour Bridge and Opera House."],
  ["369d6f14-6e38-47cf-8a57-d3fea90ccf53.jpeg", "Under the Lights", "Blue and purple concert lighting, close friends, and a night worth remembering."],
  ["3d1ba6d0-7e9b-48db-a511-b72f0f5c3cb2.jpeg", "The Cafe Window", "A playful pose by the window, surrounded by drinks and desserts."],
  ["5ad73cc6-2c2f-47b4-8b3c-88a459af75f6.jpeg", "Seaside Snapshot", "A camera raised toward an open blue ocean and cloud-filled sky."],
  ["5d7e7a67-7103-4bcc-b494-73bd7cae3bda.jpeg", "Lunch Together", "A table of rice and shared dishes made memorable by the company."],
  ["5eec6ae8-c494-426a-9f16-0405d94e70bf.jpeg", "Our Ocean Day", "A seaside selfie framed by coastline, mountains, and bright sky."],
  ["719c737e-e385-41b0-a286-8a011c415107.jpeg", "Mountainside Smiles", "The two of us close together against dramatic mountain scenery."],
  ["82831065-eb0d-425e-8cf2-a820719bc656.jpeg", "A Quiet Pose", "A relaxed look back inside a warm, wood-lined restaurant."],
  ["8757e577-c8b6-4c68-bc67-1bcea83567e4.jpeg", "Close-Up Joy", "Two people laughing together beneath colorful party decorations."],
  ["907e0ba2-f24f-4cfc-81e2-3ea306b41002.jpeg", "Looking for the Shot", "A camera raised in a leafy woodland clearing."],
  ["949d51fc-3d97-4f6e-926c-f3f73c98af28.jpeg", "Back-Seat Sillies", "A close car selfie made of smiles and silliness."],
  ["a4e2513f-1cca-4b48-a6dd-071e7aa29b60.jpeg", "Concert with Friends", "Vivid purple lights and friends gathered among the crowd."],
  ["b0b1940b-1ba1-4383-89d5-21cd810dfd1d.jpeg", "The Car Selfie", "A shared front-seat moment framed by daylight."],
  ["bdc0da64-9270-409c-9772-ef8c9d32d985.jpeg", "Cozy Close-Up", "A sleepy, playful selfie of two people laughing."],
  ["c280e7e1-7966-4ae7-ae4d-1d3374f8ca97.jpeg", "Silly Faces", "Funny faces for the camera and both of us in the joke."],
  ["cdaad81c-07ba-49a9-82dd-f196e832de08.jpeg", "A City Walk", "Walking through a modern plaza beneath tall buildings and blue sky."],
  ["db67cc40-b139-4cbc-80b8-af2c4f98015e.jpeg", "Station Stop", "A bold station backdrop and a moment made special."]
];

const videoPages = [
  ["5ecbd4c9-2f38-422c-96cb-d2d5235606b5.mp4", "Concert in Red", "A lively concert in red stage lighting."],
  ["95687581-cfbf-4431-ad13-047ff411699d.mp4", "Laughing at the Show", "A clip of people enjoying the performance together."],
  ["b8c94fe5-5988-4396-9e6c-b42bb631916f.mp4", "Pink-Light Close-Up", "Faces and playful motion in vivid pink and purple light."],
  ["e0490b5f-ef55-4576-a906-f67051654313.mp4", "A Beach Breeze", "A seaside view across blue water toward the shore."],
  ["f46a9967-e737-48b8-97b0-809d5f53fa6a.mp4", "Together at the Show", "A red-lit concert moment with the crowd moving behind us."]
];

const mediaPages = [
  ...photoPages.map(([file, title, text]) => ({ type: "image", file, title, text })),
  ...videoPages.map(([file, title, text]) => ({ type: "video", file, title, text }))
];

let currentPage = 0;

function renderPage(direction = "next") {
  if (currentPage === 0) {
    letterPage.innerHTML = `
      <p class="letter-date">For my favourite person</p>
      <h2 id="letter-title">My dearest,</h2>
      <div class="letter-copy">
        <p>There are so many ordinary moments that become extraordinary simply because you are in them.</p>
        <p>This letter holds a few of ours — the laughter, the places, and the little pieces of us I never want to forget.</p>
      </div>
      <p class="letter-signoff">With all my love,<br /><em>always yours</em></p>`;
  } else if (currentPage === mediaPages.length + 1) {
    letterPage.innerHTML = `
      <p class="letter-date">For my future fiancée </p>
      <h2 id="letter-title">My love,</h2>
      <div class="letter-copy future-fiance-letter">
        <p>From every ordinary day we share to every adventure still ahead of us, loving you has made life feel fuller, brighter, and more like home.</p>
        <p>I love the way we laugh together, the memories we keep making, and the quiet comfort of knowing I get to choose you—today and in all our tomorrows.</p>
        <p>My future fiancée , thank you for being the person I dream beside. I cannot wait to keep building our story, standing beside you through every season, and calling you my wife one day.</p>
      </div>
      <p class="letter-signoff">Forever yours,<br /><em>with all my love</em></p>`;
  } else {
    const media = mediaPages[currentPage - 1];
    const source = `assets/${media.file}`;
    const mediaMarkup = media.type === "video"
      ? `<video class="letter-media" src="${source}" controls autoplay muted loop playsinline></video>`
      : `<img class="letter-media" src="${source}" alt="${media.title}" />`;
    letterPage.innerHTML = `
      <p class="letter-date">Memory ${currentPage} of ${mediaPages.length}</p>
      <h2 id="letter-title">${media.title}</h2>
      ${mediaMarkup}
      <p class="letter-memory-copy">${media.text}</p>`;
  }
  pageCount.textContent = `${currentPage + 1} / ${mediaPages.length + 2}`;
}

function changePage(offset) {
  const last = mediaPages.length + 1;
  const nextIndex = (currentPage + offset + last + 1) % (last + 1);
  const direction = offset >= 0 ? "next" : "prev";
  if (letterCard.classList.contains("is-turning")) return;

  fallingPage.innerHTML = letterPage.innerHTML;
  fallingPage.className = `falling-page falling-${direction}`;
  letterCard.classList.add("is-turning", `incoming-${direction}`);

  window.setTimeout(() => {
    currentPage = nextIndex;
    renderPage(direction);
  }, 330);
  window.setTimeout(() => {
    letterCard.classList.remove("is-turning", "incoming-next", "incoming-prev");
    fallingPage.className = "falling-page";
  }, 760);
}

function resetLetter() {
  currentPage = 0;
  renderPage();
}

function openLetter() {
  if (envelope.classList.contains("opening")) return;
  envelope.classList.add("opening");
  window.setTimeout(() => envelope.classList.add("flap-open"), 350);
  window.setTimeout(() => {
    resetLetter();
    overlay.classList.add("visible");
    overlay.setAttribute("aria-hidden", "false");
  }, 1400);
}

function closeLetter() {
  overlay.classList.remove("visible");
  overlay.setAttribute("aria-hidden", "true");
  envelope.classList.remove("opening", "extracting", "flap-open");
  envelope.focus();
}

envelope.addEventListener("click", openLetter);
closeButton.addEventListener("click", closeLetter);
overlay.addEventListener("click", (event) => {
  if (event.target === overlay) closeLetter();
});
letterCard.addEventListener("click", (event) => {
  if (event.target.closest("button, video")) return;
  changePage(1);
});
previousPage.addEventListener("click", (event) => {
  event.stopPropagation();
  changePage(-1);
});
nextPage.addEventListener("click", (event) => {
  event.stopPropagation();
  changePage(1);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && overlay.classList.contains("visible")) closeLetter();
  if (!overlay.classList.contains("visible")) return;
  if (event.key === "ArrowRight") changePage(1);
  if (event.key === "ArrowLeft") changePage(-1);
});

function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.top = "-24px";
  petal.style.opacity = `${0.18 + Math.random() * 0.32}`;
  petal.style.setProperty("--drift", `${-70 + Math.random() * 140}px`);
  petal.style.animationDuration = `${8 + Math.random() * 8}s`;
  petals.append(petal);
  petal.addEventListener("animationend", () => petal.remove());
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.setInterval(createPetal, 700);
}
