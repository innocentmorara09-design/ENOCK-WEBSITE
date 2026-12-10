const DEMO_USER = "Angela";
const DEMO_PASSWORD = "Enock123";

const pageLoader = document.getElementById("pageLoader");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const loginView = document.getElementById("loginView");
const profileView = document.getElementById("profileView");
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const rememberInput = document.getElementById("remember");
const togglePassword = document.getElementById("togglePassword");
const errorMessage = document.getElementById("errorMessage");
const logoutButton = document.getElementById("logoutButton");
const forgotLink = document.getElementById("forgotLink");
const birthdayPhotoInput = document.getElementById("birthdayPhotoInput");
const birthdayPhoto = document.getElementById("birthdayPhoto");
const birthdayPhotoPlaceholder = document.getElementById("birthdayPhotoPlaceholder");
const changePhotoButton = document.getElementById("changePhotoButton");
const photoError = document.getElementById("photoError");
const photoCounter = document.getElementById("photoCounter");
const previousPhotoButton = document.getElementById("previousPhotoButton");
const nextPhotoButton = document.getElementById("nextPhotoButton");
const slideshowToggle = document.getElementById("slideshowToggle");
const countdownMessage = document.getElementById("countdownMessage");
const countdownUnits = document.getElementById("countdownUnits");
const countdownToday = document.getElementById("countdownToday");
const countdownDays = document.getElementById("countdownDays");
const countdownHours = document.getElementById("countdownHours");
const countdownMinutes = document.getElementById("countdownMinutes");
const countdownSeconds = document.getElementById("countdownSeconds");
const giftButton = document.getElementById("giftButton");
const giftButtonLabel = document.getElementById("giftButtonLabel");
const giftMessage = document.getElementById("giftMessage");
const hugButton = document.getElementById("hugButton");
const kissButton = document.getElementById("kissButton");
const affectionStage = document.getElementById("affectionStage");
const affectionStatus = document.getElementById("affectionStatus");
const slideshowSlides = [
  { src: birthdayPhoto.getAttribute("src"), alt: birthdayPhoto.alt },
  { src: "enock.jpg", alt: "A favorite memory" },
];
const slideshowObjectUrls = [];
let activeSlide = 0;
let slideshowTimer;
let isSlideshowPlaying = false;

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  themeIcon.textContent = isDark ? "☀️" : "🌙";
}

function updateBirthdayCountdown() {
  const now = new Date();
  const birthdayThisYear = new Date(now.getFullYear(), 7, 7);

  if (now.getMonth() === 7 && now.getDate() === 7) {
    countdownMessage.textContent = "Today is all about you";
    countdownUnits.hidden = true;
    countdownToday.hidden = false;
    return;
  }

  const nextBirthday = now < birthdayThisYear
    ? birthdayThisYear
    : new Date(now.getFullYear() + 1, 7, 7);
  let secondsRemaining = Math.floor((nextBirthday.getTime() - now.getTime()) / 1000);
  const days = Math.floor(secondsRemaining / 86400);
  secondsRemaining %= 86400;
  const hours = Math.floor(secondsRemaining / 3600);
  secondsRemaining %= 3600;
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;

  countdownMessage.textContent = "The birthday countdown is on 💗";
  countdownUnits.hidden = false;
  countdownToday.hidden = true;
  countdownDays.textContent = String(days);
  countdownHours.textContent = String(hours).padStart(2, "0");
  countdownMinutes.textContent = String(minutes).padStart(2, "0");
  countdownSeconds.textContent = String(seconds).padStart(2, "0");
}

function showPhoto(index) {
  activeSlide = (index + slideshowSlides.length) % slideshowSlides.length;
  const slide = slideshowSlides[activeSlide];

  birthdayPhoto.src = slide.src;
  birthdayPhoto.alt = slide.alt;
  birthdayPhoto.hidden = false;
  birthdayPhotoPlaceholder.hidden = true;
  changePhotoButton.hidden = false;
  photoCounter.hidden = false;
  photoCounter.textContent = `Photo ${activeSlide + 1} of ${slideshowSlides.length}`;
  previousPhotoButton.hidden = slideshowSlides.length < 2;
  nextPhotoButton.hidden = slideshowSlides.length < 2;
  slideshowToggle.hidden = slideshowSlides.length < 2;
}

function setSlideshowPlaying(shouldPlay) {
  if (slideshowTimer) {
    window.clearInterval(slideshowTimer);
    slideshowTimer = undefined;
  }

  isSlideshowPlaying = shouldPlay && slideshowSlides.length > 1;
  slideshowToggle.setAttribute("aria-pressed", String(isSlideshowPlaying));
  slideshowToggle.setAttribute("aria-label", isSlideshowPlaying ? "Pause slideshow" : "Play slideshow");
  slideshowToggle.title = isSlideshowPlaying ? "Pause slideshow" : "Play slideshow";
  slideshowToggle.textContent = isSlideshowPlaying ? "⏸" : "▶";

  if (isSlideshowPlaying) {
    slideshowTimer = window.setInterval(() => showPhoto(activeSlide + 1), 5000);
  }
}

function showProfile(username) {
  document.getElementById("fullName").textContent = "Fay Enock";
  document.getElementById("detailUsername").textContent = username;

  loginView.hidden = true;
  profileView.hidden = false;
}

function clearSession() {
  sessionStorage.removeItem("heartLinkUser");
  loginView.hidden = false;
  profileView.hidden = true;
  loginForm.reset();
  errorMessage.textContent = "";
  usernameInput.focus();
}

togglePassword.addEventListener("click", () => {
  const willShow = passwordInput.type === "password";
  passwordInput.type = willShow ? "text" : "password";
  togglePassword.setAttribute("aria-label", willShow ? "Hide password" : "Show password");
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMessage.textContent = "";

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username || !password) {
    errorMessage.textContent = "Please enter both username and password.";
    return;
  }

  if (username !== DEMO_USER || password !== DEMO_PASSWORD) {
    errorMessage.textContent = "The username or password is incorrect.";
    passwordInput.select();
    return;
  }

  if (rememberInput.checked) {
    localStorage.setItem("heartLinkUser", username);
  } else {
    localStorage.removeItem("heartLinkUser");
  }

  sessionStorage.setItem("heartLinkUser", username);
  showProfile(username);
});

logoutButton.addEventListener("click", clearSession);

forgotLink.addEventListener("click", (event) => {
  event.preventDefault();
  errorMessage.textContent = "For this demo, use username “Angela” and password “Enock123”.";
});

giftButton.addEventListener("click", () => {
  const isOpening = giftButton.getAttribute("aria-expanded") !== "true";
  giftButton.setAttribute("aria-expanded", String(isOpening));
  giftButton.classList.toggle("is-open", isOpening);
  giftMessage.hidden = !isOpening;
  giftButtonLabel.textContent = isOpening ? "Close your surprise" : "Open your surprise";
});

function sendAffection(type) {
  const isHug = type === "hug";
  const message = isHug
    ? "Sending Fay the biggest hug from Enock! 🤗💗"
    : "Sending Fay a sweet kiss from Enock! 😘💋";
  const emojis = isHug ? ["💗", "🤗", "💕", "💖", "💗"] : ["💋", "😘", "💗", "💕", "💋"];
  const horizontalDrifts = ["-48px", "-24px", "0px", "24px", "48px"];

  affectionStatus.textContent = message;
  affectionStage.replaceChildren();
  affectionStage.hidden = false;

  emojis.forEach((emoji, index) => {
    const particle = document.createElement("span");
    particle.className = "affection-particle";
    particle.textContent = emoji;
    particle.style.setProperty("--drift-x", horizontalDrifts[index]);
    particle.style.setProperty("--drift-y", index % 2 === 0 ? "-76px" : "-58px");
    particle.style.animationDelay = `${index * 45}ms`;
    affectionStage.appendChild(particle);
  });
}

hugButton.addEventListener("click", () => sendAffection("hug"));
kissButton.addEventListener("click", () => sendAffection("kiss"));

const savedTheme = localStorage.getItem("heartLinkTheme");
const prefersDarkTheme = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : prefersDarkTheme ? "dark" : "light");

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("heartLinkTheme", nextTheme);
});

birthdayPhotoInput.addEventListener("change", (event) => {
  const files = Array.from(event.target.files);
  photoError.textContent = "";

  if (files.length === 0) {
    return;
  }

  if (files.some((file) => !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type))) {
    photoError.textContent = "Choose JPG, PNG, WebP, or GIF images.";
    birthdayPhotoInput.value = "";
    return;
  }

  if (files.some((file) => file.size > 8 * 1024 * 1024)) {
    photoError.textContent = "Each photo must be smaller than 8 MB.";
    birthdayPhotoInput.value = "";
    return;
  }

  if (slideshowSlides.length + files.length > 10) {
    photoError.textContent = "The slideshow can contain up to 10 photos.";
    birthdayPhotoInput.value = "";
    return;
  }

  const firstNewSlide = slideshowSlides.length;
  files.forEach((file) => {
    const url = URL.createObjectURL(file);
    slideshowObjectUrls.push(url);
    slideshowSlides.push({ src: url, alt: "Photo of Fay Enock" });
  });

  photoError.textContent = "";
  showPhoto(firstNewSlide);
  setSlideshowPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  birthdayPhotoInput.value = "";
});

birthdayPhoto.addEventListener("error", () => {
  setSlideshowPlaying(false);
  birthdayPhoto.hidden = true;
  birthdayPhotoPlaceholder.hidden = false;
  changePhotoButton.hidden = true;
  photoCounter.hidden = true;
  previousPhotoButton.hidden = true;
  nextPhotoButton.hidden = true;
  slideshowToggle.hidden = true;
  photoError.textContent = "That image could not be opened. Please choose another one.";
  birthdayPhotoInput.value = "";
});

previousPhotoButton.addEventListener("click", () => showPhoto(activeSlide - 1));
nextPhotoButton.addEventListener("click", () => showPhoto(activeSlide + 1));
slideshowToggle.addEventListener("click", () => setSlideshowPlaying(!isSlideshowPlaying));
window.addEventListener("pagehide", () => {
  slideshowObjectUrls.forEach((url) => URL.revokeObjectURL(url));
});

showPhoto(0);
setSlideshowPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
updateBirthdayCountdown();
window.setInterval(updateBirthdayCountdown, 1000);

const rememberedUser = localStorage.getItem("heartLinkUser");
const sessionUser = sessionStorage.getItem("heartLinkUser");

if (sessionUser === DEMO_USER) {
  showProfile(sessionUser);
} else if (rememberedUser === DEMO_USER) {
  usernameInput.value = rememberedUser;
  rememberInput.checked = true;
  passwordInput.focus();
} else {
  sessionStorage.removeItem("heartLinkUser");
  localStorage.removeItem("heartLinkUser");
}

const loaderDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 9400;
window.setTimeout(() => {
  pageLoader.classList.add("is-hidden");
  window.setTimeout(() => {
    pageLoader.hidden = true;
  }, 600);
}, loaderDelay);
