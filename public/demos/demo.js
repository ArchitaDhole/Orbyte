// Shared behaviour for the concept demos
const nav = document.querySelector("header nav");
const menu = document.querySelector(".menu-btn");
menu?.addEventListener("click", () => menu.setAttribute("aria-expanded", nav.classList.toggle("open")));
nav?.addEventListener("click", () => nav.classList.remove("open"));

// Filter chips: <div class="chips" data-target="#id"> with items carrying data-cat
document.querySelectorAll(".chips[data-target]").forEach((group) => {
  group.addEventListener("click", (e) => {
    const chip = e.target.closest("button");
    if (!chip) return;
    group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === chip));
    document.querySelectorAll(group.dataset.target + " [data-cat]").forEach((item) => {
      item.hidden = chip.value !== "all" && item.dataset.cat !== chip.value;
    });
  });
});

// Demo forms never send anything
document.querySelectorAll("form[data-demo]").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let note = form.querySelector(".sent");
    if (!note) {
      note = document.createElement("p");
      note.className = "sent";
      note.setAttribute("role", "status");
      form.append(note);
    }
    note.textContent = form.dataset.demo + " (Demo only: nothing was sent.)";
    form.reset();
  });
});

const bar = document.createElement("div");
bar.className = "demo-bar";
bar.innerHTML = '<span>Concept demo by Orbyte</span><a href="/portfolio">← Portfolio</a><a href="/contact">Get a site like this</a>';
document.body.append(bar);
