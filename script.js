// QuickCab – frontend-only prototype. All data lives in memory (no storage, no server).

// Cab categories and illustrative pricing rules (FR-04, FR-05)
const CABS = [
  { id: "mini",  name: "Mini",  icon: "🚗", desc: "Compact hatchback, up to 3 passengers.", base: 40, perKm: 11 },
  { id: "sedan", name: "Sedan", icon: "🚕", desc: "Comfortable sedan, up to 4 passengers.", base: 60, perKm: 14 },
  { id: "suv",   name: "SUV",   icon: "🚙", desc: "Spacious SUV, up to 6 passengers.",      base: 90, perKm: 19 }
];

const state = { pickup: "", destination: "", distanceKm: 0, cab: null };
const $ = (id) => document.getElementById(id);

// ---------- Navigation (FR-08) ----------
$("menuBtn").addEventListener("click", () => {
  const nav = $("nav");
  const open = nav.classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("nav a").forEach((a) =>
  a.addEventListener("click", () => {
    $("nav").classList.remove("open");
    $("menuBtn").setAttribute("aria-expanded", "false");
  })
);

// ---------- Step handling ----------
const STEPS = ["tripForm", "cabStep", "summaryStep", "confirmStep"];
function showStep(n) {
  STEPS.forEach((id, i) => ($(id).hidden = i !== n));
  for (let i = 1; i <= 4; i++) {
    const li = $("stepInd" + i);
    li.classList.toggle("active", i - 1 === n);
    li.classList.toggle("done", i - 1 < n);
    if (i - 1 === n) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
  }
  $("book").scrollIntoView({ behavior: "smooth", block: "start" });
}

// ---------- Illustrative distance: same trip always gives the same distance (3–25 km) ----------
function pseudoDistance(a, b) {
  const text = (a + "|" + b).toLowerCase().replace(/\s+/g, " ");
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) % 9973;
  return 3 + (h % 23);
}
const fareFor = (cab) => Math.round(cab.base + cab.perKm * state.distanceKm);
const rupees = (n) => "₹" + n.toLocaleString("en-IN");

// ---------- Step 1: Trip details + validation (FR-02, FR-03) ----------
function setError(inputId, errId, msg) {
  $(errId).textContent = msg;
  $(inputId).classList.toggle("invalid", Boolean(msg));
  if (msg) $(inputId).setAttribute("aria-invalid", "true"); else $(inputId).removeAttribute("aria-invalid");
}

$("tripForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const pickup = $("pickup").value.trim();
  const dest = $("destination").value.trim();
  $("formErr").textContent = "";

  setError("pickup", "pickupErr", pickup ? "" : "Enter a pickup location.");
  setError("destination", "destErr", dest ? "" : "Enter a destination.");
  if (!pickup || !dest) {
    $("formErr").textContent = "Please fill in both locations to continue.";
    (pickup ? $("destination") : $("pickup")).focus();
    return;
  }
  if (pickup.toLowerCase() === dest.toLowerCase()) {
    setError("destination", "destErr", "Destination must be different from the pickup location.");
    $("destination").focus();
    return;
  }

  state.pickup = pickup;
  state.destination = dest;
  state.distanceKm = pseudoDistance(pickup, dest);
  state.cab = null;
  renderCabs();
  $("tripLine").textContent = `${pickup} to ${dest} · about ${state.distanceKm} km (illustrative)`;
  $("fareValue").textContent = "Select a cab";
  $("cabErr").textContent = "";
  showStep(1);
});

// ---------- Step 2: Cab selection + fare estimate (FR-04, FR-05) ----------
function renderCabs() {
  const list = $("cabList");
  list.innerHTML = "";
  CABS.forEach((cab) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cab";
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", "false");
    btn.dataset.id = cab.id;
    btn.innerHTML =
      `<span class="icon" aria-hidden="true">${cab.icon}</span>` +
      `<span class="meta"><span class="name">${cab.name}</span><span class="desc">${cab.desc}</span></span>` +
      `<span class="rate">${rupees(cab.base)} base<br>+ ${rupees(cab.perKm)}/km</span>`;
    btn.addEventListener("click", () => selectCab(cab.id));
    list.appendChild(btn);
  });
}

function selectCab(id) {
  state.cab = CABS.find((c) => c.id === id);
  document.querySelectorAll(".cab").forEach((b) => b.setAttribute("aria-checked", String(b.dataset.id === id)));
  $("fareValue").textContent = rupees(fareFor(state.cab));
  $("cabErr").textContent = "";
}

$("backToTrip").addEventListener("click", () => showStep(0));

// ---------- Step 3: Booking summary (FR-06) ----------
$("toSummary").addEventListener("click", () => {
  if (!state.cab) {
    $("cabErr").textContent = "Select a cab category to continue.";
    return;
  }
  $("sumPickup").textContent = state.pickup;
  $("sumDest").textContent = state.destination;
  $("sumCab").textContent = state.cab.name;
  $("sumFare").textContent = rupees(fareFor(state.cab)) + " (estimate)";
  showStep(2);
});
$("backToCabs").addEventListener("click", () => showStep(1));

// ---------- Step 4: Simulated confirmation (FR-07) ----------
$("confirmBtn").addEventListener("click", () => {
  const ref = "QC" + Math.floor(1000 + Math.random() * 9000);
  $("confirmMsg").textContent =
    `Your ${state.cab.name} is booked from ${state.pickup} to ${state.destination}. ` +
    `Estimated fare: ${rupees(fareFor(state.cab))}. Booking reference: ${ref}.`;
  showStep(3);
});

$("newBooking").addEventListener("click", () => {
  $("tripForm").reset();
  ["pickup", "destination"].forEach((id) => $(id).classList.remove("invalid"));
  $("pickupErr").textContent = $("destErr").textContent = $("formErr").textContent = "";
  state.cab = null;
  showStep(0);
  $("pickup").focus();
});
