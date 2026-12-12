import { milestones } from "./Milestones.mjs";
import { quickFacts } from "./QuickFacts.mjs";

const milestoneList = document.querySelector("#milestone-list");
const milestoneStatus = document.querySelector("#milestone-status");
const eraButtons = document.querySelectorAll(".era-button");
const championshipToggle = document.querySelector("#championships-only");
const championshipCount = document.querySelector("#championship-count");
const eraFact = document.querySelector("#era-fact");
const toggleAllButton = document.querySelector("#toggle-all");

const eras = ["all", "Founding Era", "Gibbs Era", "Modern Era"];

let currentEra = "all";
let currentEraFact = null;

function milestoneTemplate(milestone) {
  const tags = [milestone.year, milestone.era];
  if (milestone.championship) {
    tags.push("Championship");
  }
  return `<article class="milestone-card">
    <p class="milestone-tags">${tags.join(" &middot; ")}</p>
    <h3><button type="button" class="milestone-toggle" aria-expanded="false">${milestone.title}</button></h3>
    <p class="milestone-text">${milestone.text}</p>
  </article>`;
}

function getVisibleMilestones() {
  let visible = milestones;
  if (currentEra !== "all") {
    visible = visible.filter((milestone) => milestone.era === currentEra);
  }
  if (championshipToggle.checked) {
    return visible.filter((milestone) => milestone.championship);
  } else {
    return visible;
  }
}

function renderMilestones() {
  const visible = getVisibleMilestones();
  if (visible.length === 0) {
    milestoneList.innerHTML = "<p class=\"no-results\">No milestones match these filters.</p>";
  } else {
    milestoneList.innerHTML = visible.map(milestoneTemplate).join("");
  }
  if (visible.length === 1) {
    milestoneStatus.textContent = "Showing 1 milestone";
  } else {
    milestoneStatus.textContent = "Showing " + visible.length + " milestones";
  }
  updateToggleAllLabel();
}

function selectEra(event) {
  currentEra = event.currentTarget.dataset.era;
  updateEraButtons();
  renderMilestones();
  showEraFact();
  saveFilters();
}

function updateEraButtons() {
  eraButtons.forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.era === currentEra ? "true" : "false");
  });
}

function saveFilters() {
  try {
    localStorage.setItem("bg-era", currentEra);
    localStorage.setItem("bg-championships-only", championshipToggle.checked);
  } catch (error) {
    // Storage is blocked.
  }
}

function restoreFilters() {
  let savedEra = null;
  let savedChampionships = null;
  try {
    savedEra = localStorage.getItem("bg-era");
    savedChampionships = localStorage.getItem("bg-championships-only");
  } catch (error) {
    // Storage is blocked.
  }
  if (eras.includes(savedEra)) {
    currentEra = savedEra;
  } else {
    currentEra = "all";
  }
  championshipToggle.checked = savedChampionships === "true";
  updateEraButtons();
}

function showChampionshipCount() {
  const superBowls = milestones.reduce((total, milestone) => {
    return milestone.championshipType === "Super Bowl" ? total + 1 : total;
  }, 0);
  const nflTitles = milestones.reduce((total, milestone) => {
    return milestone.championshipType === "NFL Championship" ? total + 1 : total;
  }, 0);
  championshipCount.textContent = `${superBowls} Super Bowls \u00b7 ${nflTitles} NFL titles`;
}

function showEraFact() {
  let facts = quickFacts;
  if (currentEra !== "all") {
    facts = quickFacts.filter((fact) => fact.era === currentEra);
  }
  if (facts.length === 0) {
    eraFact.innerHTML = "";
    eraFact.hidden = true;
  } else {
    let index = Math.floor(Math.random() * facts.length);
    if (facts[index] === currentEraFact) {
      index = (index + 1) % facts.length;
    }
    const fact = facts[index];
    currentEraFact = fact;
    eraFact.hidden = false;
    eraFact.innerHTML = `<h2>Did you know?</h2>
      <p class="fact-title"><strong>${fact.title}</strong> (${fact.year})</p>
      <p>${fact.text}</p>`;
  }
}

function allCardsExpanded() {
  const cards = [...milestoneList.querySelectorAll(".milestone-card")];
  return cards.length > 0 && cards.every((card) => card.classList.contains("expanded"));
}

function updateToggleAllLabel() {
  toggleAllButton.textContent = allCardsExpanded() ? "Collapse all" : "Expand all";
}

function toggleAllCards() {
  const expand = !allCardsExpanded();
  milestoneList.querySelectorAll(".milestone-card").forEach((card) => {
    card.classList.toggle("expanded", expand);
    card.querySelector(".milestone-toggle").setAttribute("aria-expanded", expand ? "true" : "false");
  });
  updateToggleAllLabel();
}

function toggleCard(event) {
  const card = event.target.closest(".milestone-card");
  if (!card) {
    return;
  }
  const expanded = card.classList.toggle("expanded");
  card.querySelector(".milestone-toggle").setAttribute("aria-expanded", expanded ? "true" : "false");
  updateToggleAllLabel();
}

eraButtons.forEach((button) => button.addEventListener("click", selectEra));
championshipToggle.addEventListener("change", () => {
  renderMilestones();
  saveFilters();
});
milestoneList.addEventListener("click", toggleCard);
toggleAllButton.addEventListener("click", toggleAllCards);

restoreFilters();
showChampionshipCount();
renderMilestones();
showEraFact();

/*
AI Disclosure: The code in this file was written by Maxim Person.
1. Feature suggestions and troubleshooting guidance from AI, Grok Bot, December 12, 2026.
*/
