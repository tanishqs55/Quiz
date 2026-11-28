
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        answer: "hypertext markup language"
    },
    {
        question: "Which language is used to add interactivity to a webpage?",
        answer: "javascript"
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        answer: "a"
    },
    {
        question: "Which keyword is used to declare a constant in JavaScript?",
        answer: "const"
    },
    {
        question: "Which method converts a string to lowercase?",
        answer: "tolowercase"
    },
    {
        question: "Which method removes extra spaces from a string?",
        answer: "trim"
    },
    {
        question: "Which symbol is used for a single-line comment in JavaScript?",
        answer: "//"
    },
    {
        question: "Which function is used to take input from the user?",
        answer: "prompt"
    },
    {
        question: "Which function displays a popup message?",
        answer: "alert"
    },
    {
        question: "Which loop is used to repeat code?",
        answer: "for"
    }
];

function runQuiz() {
    let score = 0;

    alert("Welcome to the JavaScript Prompt Quizzer!");

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(
            "Question " + (i + 1) + " of " +
            quizQuestions.length + "\n\n" +
            quizQuestions[i].question
        );

        userAnswer = (userAnswer || "").toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct! Well done.");
        } else {
            alert(
                "Incorrect!\n\nCorrect answer: " +
                quizQuestions[i].answer
            );
        }
    }

    alert(
        "Quiz Completed!\n\nYour final score is: " +
        score + " out of " + quizQuestions.length
    );
}

runQuiz();
