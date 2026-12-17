const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// SnoozeTax interactive simulator
const simTime = document.querySelector("#sim-time");
const simStatus = document.querySelector("#sim-status");
const simCount = document.querySelector("#sim-count");
const simLost = document.querySelector("#sim-lost");
const simBuddy = document.querySelector("#sim-buddy");
const simLog = document.querySelector("#sim-log");
const snoozeBtn = document.querySelector("#sim-snooze-btn");
const matBtn = document.querySelector("#sim-mat-btn");
const resetBtn = document.querySelector("#sim-reset-btn");

const roastLines = [
  "Sent ₹50 to Rohan. \"Enjoy the chai.\"",
  "Sent ₹50 to Rohan. \"Still under the blanket?\"",
  "Sent ₹50 to Rohan. \"That's a full plate of poha.\"",
  "Sent ₹50 to Rohan. \"At this rate he owes you a thank-you card.\"",
  "Sent ₹50 to Rohan. \"Bro, your 7:30 lecture is crying.\"",
  "Sent ₹50 to Rohan. \"Rohan just upgraded to iced latte.\""
];

let minutesFromMidnight = 6 * 60 + 45;
let snoozes = 0;
let disarmed = false;
let matTimer = null;

function formatClock(totalMinutes) {
  const hrs = Math.floor(totalMinutes / 60) % 24;
  const mins = totalMinutes % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

function addLog(message) {
  if (!simLog) return;
  const item = document.createElement("li");
  item.textContent = message;
  simLog.prepend(item);
}

function renderSimulator() {
  if (!simTime || !simCount || !simLost || !simBuddy || !simStatus || !snoozeBtn || !matBtn) {
    return;
  }

  simTime.textContent = formatClock(minutesFromMidnight);
  simCount.textContent = String(snoozes);
  const total = snoozes * 50;
  simLost.textContent = `₹${total}`;
  simBuddy.textContent = `₹${total}`;

  if (disarmed) {
    simStatus.textContent = "DISARMED — AWAKE";
    simStatus.className = "sim-badge sim-badge-disarmed";
    snoozeBtn.disabled = true;
    matBtn.disabled = true;
  } else {
    simStatus.textContent = "ALARM RINGING";
    simStatus.className = "sim-badge sim-badge-armed";
    snoozeBtn.disabled = false;
    matBtn.disabled = false;
  }
}

if (snoozeBtn) {
  snoozeBtn.addEventListener("click", () => {
    if (disarmed) return;
    minutesFromMidnight += 5;
    snoozes += 1;
    const line = roastLines[(snoozes - 1) % roastLines.length];
    addLog(`${formatClock(minutesFromMidnight)} — ${line}`);
    renderSimulator();
  });
}

if (matBtn) {
  matBtn.addEventListener("click", () => {
    if (disarmed || matTimer) return;
    matBtn.textContent = "Checking thermal mat...";
    matBtn.disabled = true;

    matTimer = window.setTimeout(() => {
      disarmed = true;
      matTimer = null;
      matBtn.textContent = "Mat verified";
      addLog(`${formatClock(minutesFromMidnight)} — Both feet detected. Alarm stopped.`);
      renderSimulator();
    }, 900);
  });
}

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    if (matTimer) {
      window.clearTimeout(matTimer);
      matTimer = null;
    }
    minutesFromMidnight = 6 * 60 + 45;
    snoozes = 0;
    disarmed = false;
    if (matBtn) {
      matBtn.textContent = "Step on floor mat (8s hold)";
    }
    if (simLog) {
      simLog.innerHTML = "<li>06:45 — Alarm started. Waiting on you.</li>";
    }
    renderSimulator();
  });
}

// Pricing currency switch and reserve feedback
const currencyButtons = document.querySelectorAll(".currency-btn");
const priceValues = document.querySelectorAll(".price-value");
const preorderButtons = document.querySelectorAll(".preorder-btn");
const orderNote = document.querySelector("#order-note");

currencyButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.currency;
    currencyButtons.forEach((item) => item.classList.remove("is-active"));
    btn.classList.add("is-active");

    priceValues.forEach((priceEl) => {
      priceEl.textContent = selected === "USD" ? priceEl.dataset.usd : priceEl.dataset.inr;
    });
  });
});

preorderButtons.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    event.preventDefault();
    const plan = btn.dataset.plan;
    if (orderNote) {
      orderNote.textContent = `Reserved "${plan}" in demo queue — no real payment is collected on this pitch page.`;
      orderNote.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
});
