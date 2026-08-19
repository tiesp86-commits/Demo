const questions = [
    // 🟢 FACILE
    {
        question: "🇨🇮 Qual è la capitale della Costa d'Avorio?",
        answers: ["Abidjan", "Accra", "Dakar", "Lomé"],
        correct: 0
    },
    {
        question: "🦁 Qual è il più grande animale terrestre che vive in Africa?",
        answers: ["Leone", "Elefante africano", "Rinoceronte", "Ippopotamo"],
        correct: 1
    },
    {
        question: "🎵 Quale strumento è associato alla musica Mandinka?",
        answers: ["Kora", "Oud", "Sitar", "Balalaika"],
        correct: 0
    },
    {
        question: "🏜️ In quale paese si trovano le Piramidi di Giza?",
        answers: ["Marocco", "Egitto", "Kenya", "Ghana"],
        correct: 1
    },
    {
        question: "🌍 Qual è il paese più grande dell'Africa per superficie?",
        answers: ["Nigeria", "Algeria", "Egitto", "Sudafrica"],
        correct: 1
    },
    {
        question: "🏔️ Quale famosa montagna si trova in Tanzania?",
        answers: ["Monte Kenya", "Kilimangiaro", "Atlante", "Ruwenzori"],
        correct: 1
    },
    {
        question: "🇰🇪 Qual è la capitale del Kenya?",
        answers: ["Nairobi", "Kampala", "Dakar", "Maputo"],
        correct: 0
    },
    {
        question: "🌊 Quale oceano si trova a est dell'Africa?",
        answers: ["Atlantico", "Pacifico", "Indiano", "Artico"],
        correct: 2
    },

    // 🔵 MEDIO
    {
        question: "🇬🇭 Qual è la capitale del Ghana?",
        answers: ["Kumasi", "Accra", "Lagos", "Tamale"],
        correct: 1
    },
    {
        question: "🇸🇳 Qual è la capitale del Senegal?",
        answers: ["Dakar", "Bamako", "Conakry", "Freetown"],
        correct: 0
    },
    {
        question: "🏞️ Qual è il fiume più lungo dell'Africa?",
        answers: ["Niger", "Congo", "Zambesi", "Nilo"],
        correct: 3
    },
    {
        question: "🦒 Quale animale è famoso per il suo collo molto lungo?",
        answers: ["Zebra", "Giraffa", "Gorilla", "Iena"],
        correct: 1
    },
    {
        question: "🇳🇬 Qual è la capitale della Nigeria?",
        answers: ["Lagos", "Abuja", "Kano", "Ibadan"],
        correct: 1
    },
    {
        question: "⚽ Quale nazionale ha vinto la Coppa d'Africa 2023?",
        answers: ["Nigeria", "Senegal", "Costa d'Avorio", "Marocco"],
        correct: 2
    },
    {
        question: "🏝️ Quale grande isola si trova al largo dell'Africa sud-orientale?",
        answers: ["Madagascar", "Zanzibar", "Capo Verde", "Mauritius"],
        correct: 0
    },
    {
        question: "🇿🇦 Qual è la città sede del governo del Sudafrica?",
        answers: ["Johannesburg", "Città del Capo", "Pretoria", "Durban"],
        correct: 2
    },

    // 🟠 DIFFICILE
    {
        question: "👑 Quale antico regno aveva la sua capitale a Meroë?",
        answers: ["Regno di Kush", "Impero del Mali", "Impero Songhai", "Regno del Ghana"],
        correct: 0
    },
    {
        question: "🎵 Quale strumento a corde è tradizionale dell'Africa occidentale?",
        answers: ["Kora", "Balafon", "Djembe", "Mbira"],
        correct: 0
    },
    {
        question: "🏛️ Quale città fu un importante centro dell'Impero del Mali?",
        answers: ["Timbuctù", "Lusaka", "Nairobi", "Luanda"],
        correct: 0
    },
    {
        question: "📚 Quale famoso sovrano governò l'Impero del Mali?",
        answers: ["Mansa Musa", "Shaka Zulu", "Sundiata Keita", "Askia Muhammad"],
        correct: 0
    },
    {
        question: "🗿 Dove si trovano le rovine del Grande Zimbabwe?",
        answers: ["Zimbabwe", "Etiopia", "Mali", "Ghana"],
        correct: 0
    },
    {
        question: "🌋 Quale paese è famoso per i vulcani dei Monti Virunga?",
        answers: ["Rwanda", "Senegal", "Egitto", "Namibia"],
        correct: 0
    },
    {
        question: "🗣️ Quale lingua è molto diffusa nell'Africa orientale?",
        answers: ["Swahili", "Wolof", "Yoruba", "Zulu"],
        correct: 0
    },
    {
        question: "⚽ Quale paese africano ha raggiunto le semifinali del Mondiale 2022?",
        answers: ["Marocco", "Camerun", "Ghana", "Senegal"],
        correct: 0
    },

    // 🔴 ESPERTO
    {
        question: "👑 Quale impero fu governato da Askia Muhammad?",
        answers: ["Impero Songhai", "Impero del Mali", "Impero del Ghana", "Impero Kanem-Bornu"],
        correct: 0
    },
    {
        question: "🏛️ Quale città fu una delle principali capitali dell'Impero Songhai?",
        answers: ["Gao", "Accra", "Mombasa", "Kigali"],
        correct: 0
    },
    {
        question: "⚔️ Chi fu il famoso re dell'Impero Zulu?",
        answers: ["Shaka Zulu", "Mansa Musa", "Menelik II", "Haile Selassie"],
        correct: 0
    },
    {
        question: "🇪🇹 Quale paese mantenne la propria indipendenza durante gran parte della spartizione coloniale dell'Africa?",
        answers: ["Etiopia", "Ghana", "Kenya", "Senegal"],
        correct: 0
    },
    {
        question: "🎭 Quale popolo è particolarmente associato alle maschere tradizionali Dogon?",
        answers: ["Dogon", "Masai", "Zulu", "Tuareg"],
        correct: 0
    },
    {
        question: "🏆 Quale nazionale africana raggiunse le semifinali del Mondiale 2022?",
        answers: ["Marocco", "Egitto", "Ghana", "Nigeria"],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;
let lives = 3;
let timeLeft = 15;
let timerInterval = null;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const resultElement = document.getElementById("result");
const scoreElement = document.getElementById("score");
const progressElement = document.getElementById("progress");
const progressFill = document.getElementById("progressFill");
const nextButton = document.getElementById("nextButton");
const timerElement = document.getElementById("timer");
const livesElement = document.getElementById("lives");


function shuffleAnswers(question) {

    const correctAnswer = question.answers[question.correct];

    question.answers.sort(() => Math.random() - 0.5);

    question.correct =
        question.answers.indexOf(correctAnswer);
}


function startQuiz() {

    document.getElementById("startScreen").style.display = "none";
    document.getElementById("quizScreen").style.display = "block";

    currentQuestion = 0;
    score = 0;
    lives = 3;

    scoreElement.textContent = score;
    livesElement.textContent = lives;

    questions.forEach(shuffleAnswers);

    showQuestion();
}


function showQuestion() {

    clearInterval(timerInterval);

    const question = questions[currentQuestion];

    questionElement.textContent = question.question;

    progressElement.textContent =
        `Domanda ${currentQuestion + 1} / ${questions.length}`;

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    progressFill.style.width = progress + "%";

    answersElement.innerHTML = "";
    resultElement.textContent = "";

    nextButton.style.display = "none";

    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${answer}`;

        button.classList.add("answer");

        button.onclick = function () {
            checkAnswer(index, button);
        };

        answersElement.appendChild(button);
    });

    startTimer();
}


function startTimer() {

    clearInterval(timerInterval);

    timeLeft = 15;

    timerElement.textContent = timeLeft;

    timerElement.parentElement.classList.remove("warning");

    timerInterval = setInterval(function () {

        timeLeft--;

        timerElement.textContent = timeLeft;

        if (timeLeft <= 5) {
            timerElement.parentElement.classList.add("warning");
        }

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            timeOut();
        }

    }, 1000);
}


function checkAnswer(selected, selectedButton) {

    clearInterval(timerInterval);

    const question = questions[currentQuestion];

    const buttons =
        document.querySelectorAll(".answer");

    buttons.forEach(function (button) {
        button.disabled = true;
    });

    if (selected === question.correct) {

        selectedButton.classList.add("correct");

        resultElement.textContent =
            "✅ Risposta corretta!";

        score += 2;

        scoreElement.textContent = score;

    } else {

        selectedButton.classList.add("wrong");

        buttons[question.correct].classList.add("correct");

        lives--;

        livesElement.textContent = lives;

        resultElement.textContent =
            `❌ Sbagliata! La risposta corretta era ` +
            `${String.fromCharCode(65 + question.correct)}. ` +
            `${question.answers[question.correct]}`;
    }

    if (lives <= 0) {

        nextButton.textContent = "💀 Game Over";

        nextButton.onclick = gameOver;

    } else {

        nextButton.textContent =
            "Prossima domanda ➡️";

        nextButton.onclick = nextQuestion;
    }

    nextButton.style.display = "block";
}


function timeOut() {

    const question = questions[currentQuestion];

    const buttons =
        document.querySelectorAll(".answer");

    buttons.forEach(function (button) {
        button.disabled = true;
    });

    buttons[question.correct].classList.add("correct");

    lives--;

    livesElement.textContent = lives;

    resultElement.textContent =
        `⏰ Tempo scaduto! La risposta era ` +
        `${String.fromCharCode(65 + question.correct)}. ` +
        `${question.answers[question.correct]}`;

    if (lives <= 0) {

        nextButton.textContent = "💀 Game Over";

        nextButton.onclick = gameOver;

    } else {

        nextButton.textContent =
            "Prossima domanda ➡️";

        nextButton.onclick = nextQuestion;
    }

    nextButton.style.display = "block";
}


function nextQuestion() {

    clearInterval(timerInterval);

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        showFinalScore();
    }
}


function showFinalScore() {

    clearInterval(timerInterval);

    questionElement.textContent =
        "🏆 Quiz completato!";

    answersElement.innerHTML = "";

    progressElement.textContent =
        "Hai completato il quiz!";

    progressFill.style.width = "100%";

    const correctAnswers = score / 2;

    resultElement.innerHTML =
        `⭐ Punteggio: ${score} / 60<br><br>` +
        `✅ Risposte corrette: ${correctAnswers} / 30<br><br>` +
        `❤️ Vite rimaste: ${lives}`;

    nextButton.textContent =
        "🔄 Gioca ancora";

    nextButton.style.display = "block";

    nextButton.onclick = restartGame;
}


function gameOver() {

    clearInterval(timerInterval);

    questionElement.textContent =
        "💀 GAME OVER";

    answersElement.innerHTML = "";

    progressElement.textContent =
        "Hai esaurito tutte le vite!";

    resultElement.innerHTML =
        `⭐ Punteggio: ${score} / 60<br><br>` +
        `❤️ Vite rimaste: 0`;

    nextButton.textContent =
        "🔄 Riprova";

    nextButton.style.display = "block";

    nextButton.onclick = restartGame;
}


function restartGame() {

    clearInterval(timerInterval);

    currentQuestion = 0;
    score = 0;
    lives = 3;

    scoreElement.textContent = score;
    livesElement.textContent = lives;

    nextButton.textContent =
        "Prossima domanda ➡️";

    nextButton.onclick = nextQuestion;

    questions.forEach(shuffleAnswers);

    showQuestion();
}