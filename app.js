"use strict";
const byId = id => document.getElementById(id);
const form = byId("options");
const fields = ["size", "material", "shape", "removal", "budget"];
const storageKey = "ridgefold.estimate.v1";
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const rates = { shingle: [4.5, 6.5], metal: [9, 13] };
function estimate() {
  const area = Number(byId("size").value);
  const complexity = byId("shape").value === "complex" ? 1.18 : 1;
  const removal = byId("removal").checked ? 1 : 0;
  return rates[byId("material").value].map(rate => Math.round(area * (rate * complexity + removal) / 50) * 50);
}
function update() {
  byId("sizeText").textContent = Number(byId("size").value).toLocaleString("en-US") + " sq ft";
  const range = estimate();
  byId("total").textContent = range.map(value => currency.format(value)).join(" – ");
  const field = byId("budget");
  const raw = field.value.trim();
  const valid = !raw || /^\$?(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw) && Number.isSafeInteger(Number(raw.replace(/[$,]/g, "")));
  field.setCustomValidity(valid ? "" : "Enter a whole-dollar amount, such as 20,000.");
  field.setAttribute("aria-invalid", String(!valid));
  const budget = Number(raw.replace(/[$,]/g, ""));
  let message = "";
  if (!valid) message = field.validationMessage;
  else if (raw) {
    if (budget < range[0]) message = currency.format(range[0] - budget) + " over budget at the low end.";
    else if (budget >= range[1]) message = "Your budget covers the full planning range.";
    else message = "Your budget falls within the range. The high end is " + currency.format(range[1] - budget) + " above budget.";
  }
  byId("comparison").textContent = message;
}
function selections() {
  return Object.fromEntries(fields.map(id => [id, id === "removal" ? byId(id).checked : byId(id).value]));
}
try {
  const stored = JSON.parse(localStorage.getItem(storageKey));
  if (stored && Object.hasOwn(rates, stored.material) && ["simple","complex"].includes(stored.shape) &&
      Number(stored.size) >= 600 && Number(stored.size) <= 5000 && typeof stored.removal === "boolean") {
    for (const id of fields) byId(id)[id === "removal" ? "checked" : "value"] = stored[id] ?? "";
    byId("saved").textContent = "Your saved estimate is ready.";
  }
} catch { /* Browser storage is optional. */ }
update();
form.addEventListener("input", () => { update(); byId("saved").textContent = ""; });
form.addEventListener("submit", event => event.preventDefault());
byId("save").onclick = () => {
  if (!form.reportValidity()) return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(selections()));
    byId("saved").textContent = "Estimate saved on this device.";
  } catch { byId("saved").textContent = "Storage unavailable. Download a copy instead."; }
};
byId("download").onclick = () => {
  if (!form.reportValidity()) return;
  const lines = ["Ridgefold Roofing Co. — Roof estimate", byId("sizeText").textContent,
    byId("material").selectedOptions[0].text, byId("shape").selectedOptions[0].text,
    "Roof removal: " + (byId("removal").checked ? "included" : "excluded"), byId("total").textContent,
    ...(byId("budget").value.trim() ? ["Your budget: " + currency.format(Number(byId("budget").value.replace(/[$,]/g, ""))), byId("comparison").textContent] : []),
    "USD. Portfolio demonstration using illustrative rates. Final pricing requires an inspection."];
  const url = URL.createObjectURL(new Blob([lines.join("\n")], {type:"text/plain;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url; link.download = "ridgefold-roof-estimate.txt";
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
};
byId("reveal").oninput = event => byId("compare").style.setProperty("--cut", event.target.value + "%");
const towns = document.querySelectorAll(".map button");
function selectTown(name) {
  byId("town").value = name;
  towns.forEach(pin => pin.setAttribute("aria-pressed", String(pin.textContent === name)));
  byId("coverage").textContent = name === "Other location" ? "Call our team to confirm coverage at your address." : name + " is within our service area.";
}
towns.forEach(pin => pin.onclick = () => selectTown(pin.textContent));
byId("town").onchange = event => selectTown(event.target.value);
selectTown("Austin");
const menu = byId("menu");
const nav = document.querySelector("nav");
function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}
menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
nav.onclick = () => toggleMenu(false);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) { toggleMenu(false); menu.focus(); }
});
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  }), {threshold:0.13});
  document.querySelectorAll(".section h2, .result, .map").forEach(element => observer.observe(element));
}
