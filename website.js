/********************************
  SELECTORS
*********************************/
const moodButtons = document.querySelectorAll(".mood-btn");
const saveMoodBtn = document.querySelector(".primary-btn");
const noteInput = document.querySelector("textarea");
const musicCardsContainer = document.querySelector(".music-cards");
const breathingBtn = document.querySelector(".breathing-section .primary-btn");
const breathingText = document.querySelector(".breathing-circle span");
const affirmationText = document.querySelector(".affirmation-card p");
const newAffirmationBtn = document.querySelector(".secondary-btn");
const checklistItems = document.querySelectorAll(".checklist input");
const body = document.body;

/********************************
  STATE
*********************************/
let selectedMood = null;
let breathingInterval = null;

/********************************
  DATA
*********************************/
const moodColors = {
  happy: "#FEF3C7",
  calm: "#E0F2FE",
  neutral: "#F3F4F6",
  sad: "#E5E7EB",
  stressed: "#DCFCE7"
};

const musicMap = {
  happy: [
    "Sunday Best - Surfaces",
    "Good Life - OneRepublic",
    "On Top of the World - Imagine Dragons"
  ],
  calm: [
    "Let It Be - The Beatles",
    "River - Leon Bridges",
    "Yellow - Coldplay"
  ],
  neutral: [
    "Perfect - Ed Sheeran",
    "Photograph - Ed Sheeran"
  ],
  sad: [
    "Fix You - Coldplay",
    "Let Her Go - Passenger",
    "All I Want - Kodaline"
  ],
  stressed: [
    "Weightless - Marconi Union",
    "Breathe - Télépopmusik",
    "Lo-Fi Beats"
  ]
};

const affirmations = [
  "You are doing the best you can.",
  "Your feelings are valid.",
  "This moment will pass.",
  "You deserve peace.",
  "Small progress is still progress.",
  "You are not alone."
];

/********************************
  MOOD SELECTION
*********************************/
moodButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    moodButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    selectedMood = btn.dataset.mood;
    updateMusic(selectedMood);
    updateBackground(selectedMood);
  });
});

/********************************
  SAVE MOOD
*********************************/
saveMoodBtn.addEventListener("click", () => {
  if (!selectedMood) {
    showToast("Please select a mood 💙");
    return;
  }

  const moodData = {
    mood: selectedMood,
    note: noteInput.value,
    date: new Date().toDateString()
  };

  localStorage.setItem("dailyMood", JSON.stringify(moodData));
  showToast("Mood saved successfully 🌿");
});

/********************************
  MUSIC UPDATE
*********************************/
function updateMusic(mood) {
  musicCardsContainer.innerHTML = "";
  musicCardsContainer.classList.add("fade");

  musicMap[mood].forEach(song => {
    const card = document.createElement("div");
    card.className = "music-card";
    card.innerHTML = `
      <h4>${song.split(" - ")[0]}</h4>
      <p>${song.split(" - ")[1] || "Instrumental"}</p>
      <button class="play-btn">▶ Play</button>
    `;

    card.querySelector(".play-btn").addEventListener("click", () => {
      window.open(
        `https://open.spotify.com/search/${encodeURIComponent(song)}`,
        "_blank"
      );
    });

    musicCardsContainer.appendChild(card);
  });

  setTimeout(() => musicCardsContainer.classList.remove("fade"), 300);
}

/********************************
  BREATHING EXERCISE
*********************************/
breathingBtn.addEventListener("click", () => {
  clearInterval(breathingInterval);

  const steps = [
    { text: "Inhale", time: 4000 },
    { text: "Hold", time: 4000 },
    { text: "Exhale", time: 6000 }
  ];

  let index = 0;
  breathingText.textContent = steps[index].text;

  breathingInterval = setInterval(() => {
    index = (index + 1) % steps.length;
    breathingText.textContent = steps[index].text;
  }, steps[index].time);
});

/********************************
  AFFIRMATIONS
*********************************/
function loadAffirmation() {
  const random = Math.floor(Math.random() * affirmations.length);
  affirmationText.textContent = affirmations[random];
}

newAffirmationBtn.addEventListener("click", loadAffirmation);

/********************************
  CHECKLIST STORAGE
*********************************/
checklistItems.forEach((item, i) => {
  item.checked = localStorage.getItem(`task_${i}`) === "true";

  item.addEventListener("change", () => {
    localStorage.setItem(`task_${i}`, item.checked);
  });
});

/********************************
  BACKGROUND UPDATE
*********************************/
function updateBackground(mood) {
  body.style.background = moodColors[mood];
}

/********************************
  TOAST MESSAGE
*********************************/
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;

  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2500);
}

/********************************
  LOAD SAVED DATA
*********************************/
window.onload = () => {
  loadAffirmation();

  const saved = JSON.parse(localStorage.getItem("dailyMood"));
  if (!saved) return;

  selectedMood = saved.mood;
  noteInput.value = saved.note;

  moodButtons.forEach(btn => {
    if (btn.dataset.mood === selectedMood) {
      btn.classList.add("active");
    }
  });

  updateMusic(selectedMood);
  updateBackground(selectedMood);
};
