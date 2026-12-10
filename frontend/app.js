const form = document.getElementById("checkForm");
const emailInput = document.getElementById("emailInput");
const errorEl = document.getElementById("error");
const results = document.getElementById("results");
const headline = document.getElementById("headline");
const ledger = document.getElementById("ledger");
const adviceEl = document.getElementById("advice");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.textContent = "";

  const res = await fetch("/api/check-breach", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: emailInput.value.trim() })
  });

  const data = await res.json();

  if (!res.ok) {
    errorEl.textContent = data.error;
    results.hidden = true;
    return;
  }

  results.hidden = false;
  headline.textContent =
    data.breaches.length === 0
      ? `No breaches found for ${data.email}`
      : `${data.breaches.length} breach(es) found for ${data.email}`;

  ledger.innerHTML = data.breaches
    .map(
      (b) => `
      <div class="breach">
        <h3>${b.Name}</h3>
        <div class="date">${b.BreachDate} · ${b.Domain}</div>
        <p>${b.Description}</p>
        <div>${b.DataClasses.map((c) => `<span class="chip">${c}</span>`).join("")}</div>
      </div>`
    )
    .join("");

  adviceEl.textContent = data.advice;
});