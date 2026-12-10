// عدّل الاسم والتاريخ والرسالة من هنا بسهولة
const recipientName = "علي";
const senderName = "يوسف";
const relationshipStart = "2026-12-08";

document.getElementById("recipientName").textContent = recipientName;
document.querySelector(".letter h2").textContent = `من ${senderName} إلى ${recipientName} ❤️`;

const date = new Date(`${relationshipStart}T00:00:00`);
const now = new Date();
const days = Math.max(0, Math.floor((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - date) / 86400000));
document.getElementById("daysCount").textContent = days;

document.getElementById("startDateText").textContent =
  new Intl.DateTimeFormat("ar", { day: "numeric", month: "long", year: "numeric" }).format(date);

document.getElementById("openGift").addEventListener("click", () => {
  const letter = document.getElementById("letterSection");
  letter.classList.add("show");
  letter.scrollIntoView({ behavior: "smooth", block: "center" });
  makeHearts(18);
});

document.getElementById("surpriseButton").addEventListener("click", () => {
  document.getElementById("surpriseMessage").hidden = false;
  document.getElementById("surpriseButton").textContent = "مفاجأة جميلة لكِ 💗";
  makeHearts(24);
});

function makeHearts(amount = 1) {
  const holder = document.querySelector(".floating-hearts");
  const symbols = ["💗", "💕", "♡", "🌸", "✨"];
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 18}px`;
    const duration = 4 + Math.random() * 4;
    heart.style.animationDuration = `${duration}s`;
    holder.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
  }
}
setInterval(() => makeHearts(1), 1700);
