
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["Python", "Java", "CSS", "C++"],
        answer: 2
    },
    {
        question: "Which language makes websites interactive?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: 2
    },
    {
        question: "Which tag creates a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },
    {
        question: "Which symbol is used for JavaScript comments?",
        options: ["<!-- -->", "#", "//", "**"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;
let answered = false;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

// Start Quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;

    startScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}

// Display Question
function showQuestion() {
    clearInterval(timer);

    answered = false;
    timeLeft = 15;

    const q = questions[currentQuestion];

    document.getElementById("question-number").innerText =
        `Question ${currentQuestion + 1}/${questions.length}`;

    document.getElementById("question").innerText = q.question;

    document.getElementById("time").innerText = timeLeft;

    document.getElementById("progress").style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";

    document.getElementById("feedback").innerText = "";

    const nextBtn = document.getElementById("next-btn");
    nextBtn.classList.add("hidden");
    nextBtn.innerText = "Next Question";

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.innerText = option;
        button.className = "option";

        button.onclick = () => selectAnswer(index);

        optionsDiv.appendChild(button);
    });

    startTimer();
}

// Timer
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;

        document.getElementById("time").innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            selectAnswer(-1);
        }
    }, 1000);
}

// Check Answer
function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    const correctIndex = questions[currentQuestion].answer;
    const options = document.querySelectorAll(".option");

    options.forEach((button, index) => {
        button.disabled = true;

        if (index === correctIndex) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && selectedIndex !== correctIndex) {
            button.classList.add("wrong");
        }
    });

    const feedback = document.getElementById("feedback");

    if (selectedIndex === correctIndex) {
        score++;
        feedback.innerText = "Correct Answer!";
        feedback.style.color = "green";
    } else if (selectedIndex === -1) {
        feedback.innerText = "Time's up!";
        feedback.style.color = "red";
    } else {
        feedback.innerText = "Wrong Answer!";
        feedback.style.color = "red";
    }

    const nextBtn = document.getElementById("next-btn");
    nextBtn.classList.remove("hidden");

    if (currentQuestion === questions.length - 1) {
        nextBtn.innerText = "View Result";
    }
}

// Next Question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// Display Result
function showResult() {
    clearInterval(timer);

    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    const percentage = Math.round(
        (score / questions.length) * 100
    );

    document.getElementById("score").innerText =
        `Your Score: ${score}/${questions.length} (${percentage}%)`;

    let message;

    if (percentage >= 80) {
        message = "Excellent! Great job!";
    } else if (percentage >= 50) {
        message = "Good effort! Keep practicing!";
    } else {
        message = "Keep learning and try again!";
    }

    document.getElementById("message").innerText = message;
}

// Restart Quiz
function restartQuiz() {
    clearInterval(timer);

    resultScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");

    document.getElementById("progress").style.width = "0%";
}
