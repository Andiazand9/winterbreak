// ✏️ PUT YOUR TASKS HERE (they load the first time you open the site)
const STARTER_TASKS = [
  "Drink hot cocoa ☕",
  "Watch a holiday movie 🎬",
  "Build a snowman ⛄",
  "Sleep in 😴"
];

const KEY = "winterTodos";
const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("input");

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) return saved;
  } catch (e) {}
  return STARTER_TASKS.map(text => ({ text, done: false }));
}

let tasks = load();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(tasks)); } catch (e) {}
}

function render() {
  list.innerHTML = "";

  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    if (task.done) li.className = "done";

    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.addEventListener("change", () => {
      task.done = box.checked;
      save();
      render();
      if (task.done) celebrate(tasks.every(t => t.done) ? 80 : 15);
    });

    const text = document.createElement("span");
    text.textContent = task.text;
    label.append(box, text);

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "🗑️";
    del.setAttribute("aria-label", "Delete " + task.text);
    del.addEventListener("click", () => {
      tasks.splice(i, 1);
      save();
      render();
    });

    li.append(label, del);
    list.append(li);
  });

  updateProgress();
}

function updateProgress() {
  const done = tasks.filter(t => t.done).length;
  const total = tasks.length;
  document.getElementById("bar").style.width = total ? (done / total) * 100 + "%" : "0";
  document.getElementById("status").textContent =
    total === 0 ? "Add your first task! ✨" :
    done === total ? "All done! Enjoy your break! 🎉" :
    `${done} of ${total} done`;
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  input.value = "";
  save();
  render();
});

document.getElementById("clear").addEventListener("click", () => {
  tasks = tasks.filter(t => !t.done);
  save();
  render();
});

function celebrate(count) {
  const emojis = ["🎉", "⭐", "❄️", "🎄", "🎁"];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = emojis[i % emojis.length];
    piece.style.left = Math.random() * 95 + "vw";
    piece.style.animationDuration = 1.5 + Math.random() * 2 + "s";
    document.body.append(piece);
    setTimeout(() => piece.remove(), 3600);
  }
}

function makeSnow() {
  const snow = document.getElementById("snow");
  for (let i = 0; i < 40; i++) {
    const flake = document.createElement("span");
    flake.textContent = "❄";
    flake.style.left = Math.random() * 98 + "vw";
    flake.style.fontSize = 8 + Math.random() * 16 + "px";
    flake.style.opacity = 0.3 + Math.random() * 0.6;
    flake.style.animationDuration = 7 + Math.random() * 10 + "s";
    flake.style.animationDelay = -Math.random() * 15 + "s";
    snow.append(flake);
  }
}

// Countdown to New Year's Day
function countdown() {
  const now = new Date();
  const newYear = new Date(now.getFullYear() + 1, 0, 1);
  const days = Math.ceil((newYear - now) / 86400000);
  document.getElementById("countdown").textContent =
    `${days} day${days === 1 ? "" : "s"} until the New Year 🥳`;
}

makeSnow();
countdown();
render();
