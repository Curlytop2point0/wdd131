import { quickFacts } from "./QuickFacts.mjs";

const nextGame = {
  opponent: "Houston Texans",
  date: new Date(2026, 11, 13)
};

const factBox = document.querySelector("#fact-box");
const nextFactButton = document.querySelector("#next-fact");
const countdownNumber = document.querySelector("#countdown-number");
const countdownLabel = document.querySelector("#countdown-label");
const greeting = document.querySelector("#greeting");

let currentFactIndex = -1;

function getRandomFactIndex() {
  let index = Math.floor(Math.random() * quickFacts.length);
  if (index === currentFactIndex) {
    index = (index + 1) % quickFacts.length;
  }
  return index;
}

function showFact() {
  currentFactIndex = getRandomFactIndex();
  const fact = quickFacts[currentFactIndex];
  factBox.innerHTML = `<p class="fact-title"><strong>${fact.title}</strong> (${fact.year})</p>
    <p>${fact.text}</p>`;
}

function getDaysUntil(gameDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((gameDate - today) / (1000 * 60 * 60 * 24));
}

function showCountdown() {
  const daysLeft = getDaysUntil(nextGame.date);
  if (daysLeft > 1) {
    countdownNumber.textContent = `${daysLeft} days`;
    countdownLabel.textContent = "until the next game";
  } else if (daysLeft === 1) {
    countdownNumber.textContent = "1 day";
    countdownLabel.textContent = "until the next game";
  } else if (daysLeft === 0) {
    countdownNumber.textContent = "Game Day!";
    countdownLabel.textContent = `Washington plays the ${nextGame.opponent} today`;
  } else {
    countdownNumber.textContent = "0 days";
    countdownLabel.textContent = "The next game date is coming soon";
  }
}

function showGreeting() {
  const today = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
  try {
    let lastVisit = sessionStorage.getItem("bg-session-last-visit");
    if (lastVisit === null) {
      lastVisit = localStorage.getItem("bg-last-visit") || "";
      sessionStorage.setItem("bg-session-last-visit", lastVisit);
      localStorage.setItem("bg-last-visit", today);
    }
    if (lastVisit) {
      greeting.textContent = "Welcome back! Your last visit was " + lastVisit;
    }
  } catch (error) {
    // Storage is blocked.
  }
}

nextFactButton.addEventListener("click", showFact);

showFact();
showCountdown();
showGreeting();

/*
AI Disclosure: The code in this file was written by Maxim Person.
1. Feature suggestions and troubleshooting guidance from AI, Grok Bot, December 12, 2026.
*/
