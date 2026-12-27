// Static Pages demo. Keep user input in the DOM only, separate from the real chat server.
const faces = [
  "Cyan visor",
  "Amber glasses",
  "Gold hoop",
  "Teal undercut",
  "Silver bun",
  "Night cap",
  "Copper waves",
  "Blue pixie",
];
const nickname = document.querySelector("#nickname");
const input = document.querySelector("#message");
const log = document.querySelector(".log");
const picker = document.querySelector(".faces");

function portrait(index) {
  const face = document.createElement("span");
  face.className = "face";
  face.style.backgroundPositionX = (100 * index) / (faces.length - 1) + "%";
  return face;
}

faces.forEach((name, index) => {
  const label = document.createElement("label");
  const radio = document.createElement("input");
  radio.type = "radio";
  radio.name = "portrait";
  radio.value = String(index);
  radio.checked = index === 0;
  radio.setAttribute("aria-label", name);
  label.title = name;
  label.append(radio, portrait(index));
  picker.append(label);
});

function say(name, face, text, own = false) {
  const turn = document.createElement("div");
  turn.className = "turn" + (own ? " own" : "");
  const bubble = document.createElement("p");
  const speaker = document.createElement("b");
  speaker.textContent = name;
  bubble.append(speaker, text);
  turn.append(portrait(face), bubble);
  log.append(turn);
  if (log.childElementCount > 100) log.firstElementChild.remove();
  log.scrollTop = log.scrollHeight;
}

const replies = [
  ["Moss", 1, "She just blinked at you. That’s a yes."],
  ["Kai", 6, "She’s been on that stool since the rain started."],
  ["Moss", 1, "If she moves, save me a seat by the window."],
];
let nextReply;
let timer;

function reset() {
  clearTimeout(timer);
  nextReply = 0;
  nickname.value = "June";
  picker.querySelector("input").checked = true;
  input.value = "";
  log.replaceChildren();
  say("Kai", 6, "Does the cat come here every night?");
  say("Moss", 1, "She owns the place.");
  say("Kai", 6, "Think she’ll let us stay past midnight?");
}

document.querySelector("#composer").addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const face = Number(picker.querySelector(":checked").value);
  say(nickname.value.trim() || "Guest", face, text, true);
  input.value = "";
  input.focus({ preventScroll: true });
  clearTimeout(timer);
  if (nextReply < replies.length) {
    timer = setTimeout(() => say(...replies[nextReply++]), 700);
  }
});

document.querySelector("#reset").addEventListener("click", reset);
document.querySelector(".profile").hidden = false;
document.querySelector(".room").hidden = false;
reset();

const copy = document.querySelector("#copy");
const commands = document.querySelector("pre code");
if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(commands.textContent);
      copy.textContent = "Copied";
    } catch {
      window.getSelection().selectAllChildren(commands);
      copy.textContent = "Selected";
    }
    setTimeout(() => {
      copy.textContent = "Copy";
    }, 2500);
  });
}
