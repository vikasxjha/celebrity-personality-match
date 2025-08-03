// Celebrity Personality Match - Main JavaScript File

// Quiz data structure
const quizData = [
  {
    id: 1,
    question: "What's your ideal way to spend a weekend?",
    options: [
      {
        text: "Reading a book at home with a cup of tea",
        traits: ["introverted", "intellectual", "calm"],
      },
      {
        text: "Hosting a party with lots of friends",
        traits: ["extroverted", "social", "energetic"],
      },
      {
        text: "Going on an adventure or trying something new",
        traits: ["adventurous", "spontaneous", "bold"],
      },
      {
        text: "Working on a creative project or hobby",
        traits: ["creative", "artistic", "independent"],
      },
    ],
  },
  {
    id: 2,
    question: "In a group project, you usually:",
    options: [
      {
        text: "Take charge and lead the team",
        traits: ["leadership", "confident", "ambitious"],
      },
      {
        text: "Support others and help where needed",
        traits: ["supportive", "humble", "team-player"],
      },
      {
        text: "Come up with creative and innovative ideas",
        traits: ["creative", "innovative", "visionary"],
      },
      {
        text: "Focus on analyzing and perfecting the details",
        traits: ["analytical", "perfectionist", "detail-oriented"],
      },
    ],
  },
  {
    id: 3,
    question: "Your friends would describe you as:",
    options: [
      {
        text: "The funny one who always makes everyone laugh",
        traits: ["humorous", "witty", "charismatic"],
      },
      {
        text: "The reliable one who's always there for others",
        traits: ["loyal", "trustworthy", "supportive"],
      },
      {
        text: "The adventurous one who's up for anything",
        traits: ["bold", "spontaneous", "fearless"],
      },
      {
        text: "The thoughtful one who gives great advice",
        traits: ["wise", "empathetic", "intellectual"],
      },
    ],
  },
  {
    id: 4,
    question: "When facing a challenge, you:",
    options: [
      {
        text: "Tackle it head-on with confidence",
        traits: ["confident", "bold", "determined"],
      },
      {
        text: "Think it through carefully before acting",
        traits: ["analytical", "cautious", "strategic"],
      },
      {
        text: "Ask friends for help and advice",
        traits: ["social", "collaborative", "humble"],
      },
      {
        text: "Find a creative or unconventional solution",
        traits: ["creative", "innovative", "resourceful"],
      },
    ],
  },
  {
    id: 5,
    question: "Your ideal career would involve:",
    options: [
      {
        text: "Leading and inspiring others",
        traits: ["leadership", "charismatic", "ambitious"],
      },
      {
        text: "Helping people and making a difference",
        traits: ["compassionate", "altruistic", "empathetic"],
      },
      {
        text: "Creating something beautiful or meaningful",
        traits: ["artistic", "creative", "passionate"],
      },
      {
        text: "Solving complex problems and analyzing data",
        traits: ["analytical", "intellectual", "logical"],
      },
    ],
  },
  {
    id: 6,
    question: "At a party, you're most likely to be:",
    options: [
      {
        text: "The center of attention, entertaining everyone",
        traits: ["charismatic", "extroverted", "confident"],
      },
      {
        text: "Having deep conversations with a few people",
        traits: ["thoughtful", "introverted", "intellectual"],
      },
      {
        text: "Organizing fun activities and games",
        traits: ["social", "energetic", "organized"],
      },
      {
        text: "Taking photos and capturing memories",
        traits: ["observant", "artistic", "sentimental"],
      },
    ],
  },
  {
    id: 7,
    question: "Your approach to fashion and style is:",
    options: [
      {
        text: "Bold and trendy - I love making a statement",
        traits: ["bold", "confident", "trendy"],
      },
      {
        text: "Classic and elegant - timeless never goes out of style",
        traits: ["sophisticated", "classy", "refined"],
      },
      {
        text: "Comfortable and practical - function over form",
        traits: ["practical", "down-to-earth", "authentic"],
      },
      {
        text: "Unique and artistic - I express my creativity",
        traits: ["creative", "artistic", "individualistic"],
      },
    ],
  },
  {
    id: 8,
    question: "When you're stressed, you prefer to:",
    options: [
      {
        text: "Talk it out with friends or family",
        traits: ["social", "open", "communicative"],
      },
      {
        text: "Take some alone time to recharge",
        traits: ["introverted", "self-reliant", "reflective"],
      },
      {
        text: "Do something physical or active",
        traits: ["energetic", "active", "dynamic"],
      },
      {
        text: "Channel it into a creative outlet",
        traits: ["creative", "artistic", "expressive"],
      },
    ],
  },
  {
    id: 9,
    question: "Your idea of a perfect vacation is:",
    options: [
      {
        text: "Exploring ancient cities and learning about culture",
        traits: ["intellectual", "curious", "cultured"],
      },
      {
        text: "Relaxing on a beach with no schedule",
        traits: ["calm", "easy-going", "peaceful"],
      },
      {
        text: "Extreme sports and adrenaline-pumping activities",
        traits: ["adventurous", "fearless", "thrill-seeker"],
      },
      {
        text: "A luxury resort with amazing food and spa treatments",
        traits: ["sophisticated", "indulgent", "refined"],
      },
    ],
  },
  {
    id: 10,
    question: "What motivates you the most?",
    options: [
      {
        text: "Achieving success and recognition",
        traits: ["ambitious", "driven", "competitive"],
      },
      {
        text: "Making a positive impact on others' lives",
        traits: ["compassionate", "altruistic", "meaningful"],
      },
      {
        text: "Personal growth and self-discovery",
        traits: ["introspective", "wise", "spiritual"],
      },
      {
        text: "Having fun and enjoying life to the fullest",
        traits: ["optimistic", "joyful", "carefree"],
      },
    ],
  },
];

// Celebrity database with traits and descriptions
const celebrities = [
  {
    name: "Shah Rukh Khan",
    traits: ["charismatic", "witty", "romantic", "confident", "leadership"],
    description:
      "Known as the 'King of Bollywood', you share his charm, wit, and natural leadership qualities. You have a magnetic personality that draws people to you.",
    image: "🤴",
  },
  {
    name: "Priyanka Chopra",
    traits: ["ambitious", "bold", "confident", "global", "versatile"],
    description:
      "Like Priyanka, you're ambitious, bold, and not afraid to take on new challenges. You have a global mindset and the confidence to succeed anywhere.",
    image: "👑",
  },
  {
    name: "Keanu Reeves",
    traits: ["humble", "kind", "introverted", "authentic", "wise"],
    description:
      "You share Keanu's humility, kindness, and authentic nature. People are drawn to your genuine personality and down-to-earth wisdom.",
    image: "🕴️",
  },
  {
    name: "Emma Stone",
    traits: ["witty", "charming", "authentic", "creative", "relatable"],
    description:
      "Like Emma, you have a perfect blend of wit, charm, and authenticity. You're creative and have a relatable personality that people love.",
    image: "🎭",
  },
  {
    name: "Leonardo DiCaprio",
    traits: [
      "passionate",
      "intellectual",
      "environmental",
      "artistic",
      "dedicated",
    ],
    description:
      "You share Leo's passion for important causes and intellectual pursuits. You're artistic, dedicated, and use your influence for good.",
    image: "🌍",
  },
  {
    name: "Deepika Padukone",
    traits: ["elegant", "strong", "graceful", "advocate", "sophisticated"],
    description:
      "Like Deepika, you combine elegance with strength. You're graceful under pressure and use your voice to advocate for important issues.",
    image: "💫",
  },
  {
    name: "Ryan Reynolds",
    traits: ["humorous", "witty", "sarcastic", "charming", "self-deprecating"],
    description:
      "You share Ryan's incredible sense of humor and wit. You're charming, don't take yourself too seriously, and can make anyone laugh.",
    image: "😄",
  },
  {
    name: "Alia Bhatt",
    traits: ["energetic", "versatile", "youthful", "talented", "expressive"],
    description:
      "Like Alia, you're energetic, versatile, and incredibly expressive. You have a youthful spirit and adapt well to different situations.",
    image: "⭐",
  },
  {
    name: "Tom Hanks",
    traits: ["kind", "trustworthy", "everyman", "wise", "beloved"],
    description:
      "You share Tom's kindness, trustworthiness, and wisdom. People see you as genuine and reliable - someone they can always count on.",
    image: "👨",
  },
  {
    name: "Aamir Khan",
    traits: [
      "perfectionist",
      "intellectual",
      "method",
      "dedicated",
      "transformative",
    ],
    description:
      "Like Aamir, you're a perfectionist who approaches everything with intellectual rigor. You're dedicated to your craft and constantly evolving.",
    image: "🎬",
  },
  {
    name: "Zendaya",
    traits: ["stylish", "confident", "young", "activist", "trendsetter"],
    description:
      "You share Zendaya's style, confidence, and social consciousness. You're a trendsetter who isn't afraid to speak up for what's right.",
    image: "✨",
  },
  {
    name: "Hrithik Roshan",
    traits: ["dedicated", "perfectionist", "fitness", "inspiring", "graceful"],
    description:
      "Like Hrithik, you're dedicated to excellence and inspire others through your commitment. You believe in pushing boundaries and graceful perseverance.",
    image: "💪",
  },
];

// Quiz state
let currentQuestion = 0;
let userAnswers = [];
let userTraits = {};

// DOM elements
const welcomeScreen = document.getElementById("welcome-screen");
const quizContainer = document.getElementById("quiz-container");
const resultContainer = document.getElementById("result-container");
const startQuizBtn = document.getElementById("start-quiz");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const retakeQuizBtn = document.getElementById("retake-quiz");

// Event listeners
startQuizBtn.addEventListener("click", startQuiz);
prevBtn.addEventListener("click", previousQuestion);
nextBtn.addEventListener("click", nextQuestion);
submitBtn.addEventListener("click", showResults);
retakeQuizBtn.addEventListener("click", resetQuiz);

// Initialize the application
function init() {
  showWelcomeScreen();
}

// Show welcome screen
function showWelcomeScreen() {
  welcomeScreen.classList.remove("hidden");
  welcomeScreen.classList.add("fade-in");
  quizContainer.classList.add("hidden");
  resultContainer.classList.add("hidden");
}

// Start the quiz
function startQuiz() {
  currentQuestion = 0;
  userAnswers = [];
  userTraits = {};

  welcomeScreen.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  quizContainer.classList.add("slide-in");

  showQuestion();
}

// Display current question
function showQuestion() {
  const question = quizData[currentQuestion];

  // Update progress
  const progress = ((currentQuestion + 1) / quizData.length) * 100;
  progressBar.style.width = `${progress}%`;
  progressText.textContent = `${currentQuestion + 1} of ${quizData.length}`;

  // Update question text with animation
  questionText.textContent = question.question;
  questionText.classList.add("fade-in");

  // Clear and populate options
  optionsContainer.innerHTML = "";

  question.options.forEach((option, index) => {
    const optionElement = document.createElement("div");
    optionElement.className = "btn-option";
    optionElement.innerHTML = `
            <div class="flex items-center">
                <div class="w-6 h-6 border-2 border-gray-300 rounded-full mr-4 flex-shrink-0 flex items-center justify-center">
                    <div class="w-3 h-3 bg-purple-500 rounded-full hidden option-selected"></div>
                </div>
                <span class="text-gray-800 font-medium">${option.text}</span>
            </div>
        `;

    optionElement.addEventListener("click", () =>
      selectOption(index, optionElement)
    );
    optionsContainer.appendChild(optionElement);

    // Add staggered animation
    setTimeout(() => {
      optionElement.classList.add("slide-in");
    }, index * 100);
  });

  // Update button states
  updateButtonStates();

  // Pre-select if already answered
  if (userAnswers[currentQuestion] !== undefined) {
    selectOption(
      userAnswers[currentQuestion],
      optionsContainer.children[userAnswers[currentQuestion]]
    );
  }
}

// Select an option
function selectOption(optionIndex, optionElement) {
  // Remove previous selections
  document.querySelectorAll(".btn-option").forEach((btn) => {
    btn.classList.remove("selected");
    btn.querySelector(".option-selected").classList.add("hidden");
  });

  // Select current option
  optionElement.classList.add("selected");
  optionElement.querySelector(".option-selected").classList.remove("hidden");

  // Store answer
  userAnswers[currentQuestion] = optionIndex;

  // Update button states
  updateButtonStates();

  // Auto-advance after a short delay (optional UX enhancement)
  setTimeout(() => {
    if (currentQuestion < quizData.length - 1) {
      nextQuestion();
    } else {
      updateButtonStates();
    }
  }, 800);
}

// Update button states
function updateButtonStates() {
  prevBtn.disabled = currentQuestion === 0;

  const hasAnswer = userAnswers[currentQuestion] !== undefined;
  nextBtn.disabled = !hasAnswer;

  if (currentQuestion === quizData.length - 1) {
    nextBtn.classList.add("hidden");
    submitBtn.classList.remove("hidden");
    submitBtn.disabled = !hasAnswer;
  } else {
    nextBtn.classList.remove("hidden");
    submitBtn.classList.add("hidden");
  }
}

// Go to previous question
function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    showQuestion();
  }
}

// Go to next question
function nextQuestion() {
  if (
    currentQuestion < quizData.length - 1 &&
    userAnswers[currentQuestion] !== undefined
  ) {
    currentQuestion++;
    showQuestion();
  }
}

// Calculate user traits based on answers
function calculateTraits() {
  userTraits = {};

  userAnswers.forEach((answerIndex, questionIndex) => {
    const selectedOption = quizData[questionIndex].options[answerIndex];
    selectedOption.traits.forEach((trait) => {
      userTraits[trait] = (userTraits[trait] || 0) + 1;
    });
  });

  return userTraits;
}

// Find matching celebrity
function findMatchingCelebrity() {
  calculateTraits();

  let bestMatch = null;
  let highestScore = 0;

  celebrities.forEach((celebrity) => {
    let score = 0;
    let matchingTraits = [];

    celebrity.traits.forEach((trait) => {
      if (userTraits[trait]) {
        score += userTraits[trait];
        matchingTraits.push(trait);
      }
    });

    if (score > highestScore) {
      highestScore = score;
      bestMatch = {
        ...celebrity,
        score: score,
        matchingTraits: matchingTraits,
        percentage: Math.min(
          Math.round(
            (score / Object.values(userTraits).reduce((a, b) => a + b, 0)) * 100
          ),
          95
        ),
      };
    }
  });

  return bestMatch;
}

// Show results
function showResults() {
  const match = findMatchingCelebrity();

  quizContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");
  resultContainer.classList.add("bounce-in");

  // Populate results
  document.getElementById("celebrity-name").textContent = match.name;
  document.getElementById("celebrity-image").textContent = match.image;
  document.getElementById("celebrity-description").textContent =
    match.description;
  document.getElementById(
    "match-percentage"
  ).textContent = `${match.percentage}% Match!`;

  // Show matching traits
  const traitsList = document.getElementById("traits-list");
  traitsList.innerHTML = "";

  match.matchingTraits.forEach((trait) => {
    const traitBadge = document.createElement("span");
    traitBadge.className = "trait-badge";
    traitBadge.textContent = trait.charAt(0).toUpperCase() + trait.slice(1);
    traitsList.appendChild(traitBadge);
  });

  // Add some sparkle effect
  createSparkles();
}

// Create sparkle effect for results
function createSparkles() {
  const sparkles = ["✨", "⭐", "🌟", "💫"];
  const resultContainer = document.getElementById("result-container");

  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      const sparkle = document.createElement("div");
      sparkle.textContent =
        sparkles[Math.floor(Math.random() * sparkles.length)];
      sparkle.style.position = "absolute";
      sparkle.style.left = Math.random() * 100 + "%";
      sparkle.style.top = Math.random() * 100 + "%";
      sparkle.style.fontSize = "2rem";
      sparkle.style.pointerEvents = "none";
      sparkle.style.animation =
        "fadeIn 0.5s ease-out, fadeOut 2s ease-out 1s forwards";

      resultContainer.style.position = "relative";
      resultContainer.appendChild(sparkle);

      setTimeout(() => {
        if (sparkle.parentNode) {
          sparkle.parentNode.removeChild(sparkle);
        }
      }, 3000);
    }, i * 200);
  }
}

// Reset quiz
function resetQuiz() {
  currentQuestion = 0;
  userAnswers = [];
  userTraits = {};

  resultContainer.classList.add("hidden");
  showWelcomeScreen();
}

// Add fadeOut animation to CSS
const style = document.createElement("style");
style.textContent = `
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
document.addEventListener("DOMContentLoaded", init);

// Add some fun keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (quizContainer.classList.contains("hidden")) return;

  switch (e.key) {
    case "1":
    case "2":
    case "3":
    case "4":
      const optionIndex = parseInt(e.key) - 1;
      const option = optionsContainer.children[optionIndex];
      if (option) {
        selectOption(optionIndex, option);
      }
      break;
    case "ArrowLeft":
      if (!prevBtn.disabled) previousQuestion();
      break;
    case "ArrowRight":
      if (!nextBtn.disabled) nextQuestion();
      break;
    case "Enter":
      if (!submitBtn.classList.contains("hidden") && !submitBtn.disabled) {
        showResults();
      }
      break;
  }
});
