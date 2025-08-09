// ===== Vox Nexus JavaScript =====

// ----------- WORD OF THE DAY -----------
const localWords = [
  "serendipity",
  "ephemeral",
  "sonder",
  "luminous",
  "quintessential",
  "sonder",
  "eloquent",
];

async function loadWordOfTheDay() {
  const wordDisplay = document.getElementById("word");
  wordDisplay.textContent = "Loading...";

  try {
    const res = await fetch("https://api.api-ninjas.com/v1/randomword", {
      headers: { "X-Api-Key": "YOUR_API_KEY_HERE" }, // Replace with your actual API key
    });

    if (!res.ok) throw new Error(`HTTP error: ${res.status}`);

    const data = await res.json();
    if (data.word) {
      wordDisplay.textContent = data.word;
    } else {
      throw new Error("No word in response");
    }
  } catch (err) {
    console.warn("Word API failed, using local list:", err);
    // Fallback to local random word
    const randomWord =
      localWords[Math.floor(Math.random() * localWords.length)];
    wordDisplay.textContent = randomWord;
  }
}

document
  .querySelector(".refresh-word")
  .addEventListener("click", loadWordOfTheDay);
window.addEventListener("load", loadWordOfTheDay);

// ----------- INTERVIEW SIMULATOR -----------
const interviewQuestions = [
  "Tell me about yourself.",
  "What are your strengths and weaknesses?",
  "Why do you want this job?",
  "Where do you see yourself in 5 years?",
];

document.querySelector(".start-simulation").addEventListener("click", () => {
  const question =
    interviewQuestions[Math.floor(Math.random() * interviewQuestions.length)];
  alert("🎤 Interview Question:\n" + question);
});

// ----------- SPEECH RECOGNITION -----------
const startPracticeBtn = document.querySelector(".start-practice");

if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  function initRecognition() {
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => {
      console.log("🎙 Listening...");
      startPracticeBtn.textContent = "Listening...";
      startPracticeBtn.disabled = true;
    };

    recognition.onresult = (event) => {
      const speech = event.results[0][0].transcript;
      alert("🗣 You said: " + speech);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      if (event.error !== "no-speech") {
        alert("⚠ Speech recognition error. Try again.");
      }
    };

    recognition.onend = () => {
      console.log("Recognition ended.");
      startPracticeBtn.textContent = "Start Practice";
      startPracticeBtn.disabled = false;
    };

    return recognition;
  }

  startPracticeBtn.addEventListener("click", () => {
    const recognition = initRecognition();
    recognition.start();
  });
} else {
  startPracticeBtn.disabled = true;
  startPracticeBtn.textContent = "Speech not supported";
}
