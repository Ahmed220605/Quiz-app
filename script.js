const questions = [
    {
        question: "Which is the largest animal in the world?",
        answers: [
            { text: "Shark", correct: false },
            { text: "Blue Whale", correct: true },
            { text: "Elephant", correct: false },
            { text: "Lion", correct: false },
        ]
    }, {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Venus", correct: false },
        ]
    },
    {
        question: "What is the capital city of Pakistan?",
        answers: [
            { text: "Karachi", correct: false },
            { text: "Islamabad", correct: true },
            { text: "Lahore", correct: false },
            { text: "Peshawar", correct: false },
        ]
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        answers: [
            { text: "Oxygen", correct: false },
            { text: "Carbon Dioxide", correct: true },
            { text: "Nitrogen", correct: false },
            { text: "Hydrogen", correct: false },
        ]
    },
    {
        question: "Who invented the light bulb?",
        answers: [
            { text: "Alexander Graham Bell", correct: false },
            { text: "Thomas Edison", correct: true },
            { text: "Isaac Newton", correct: false },
            { text: "Nikola Tesla", correct: false },
        ]
    },
    {
        question: "Which is the fastest land animal?",
        answers: [
            { text: "Lion", correct: false },
            { text: "Cheetah", correct: true },
            { text: "Horse", correct: false },
            { text: "Dog", correct: false },
        ]
    },
    {
        question: "What is the boiling point of water?",
        answers: [
            { text: "50°C", correct: false },
            { text: "100°C", correct: true },
            { text: "75°C", correct: false },
            { text: "150°C", correct: false },
        ]
    },
    {
        question: "Which ocean is the largest?",
        answers: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
            { text: "Indian Ocean", correct: false },
            { text: "Arctic Ocean", correct: false },
        ]
    },
    {
        question: "How many continents are there in the world?",
        answers: [
            { text: "5", correct: false },
            { text: "7", correct: true },
            { text: "6", correct: false },
            { text: "8", correct: false },
        ]
    },
    {
        question: "Which instrument is used to measure temperature?",
        answers: [
            { text: "Barometer", correct: false },
            { text: "Thermometer", correct: true },
            { text: "Hygrometer", correct: false },
            { text: "Altimeter", correct: false },
        ]
    },
    {
        question: "Who is known as the Father of Computers?",
        answers: [
            { text: "Alan Turing", correct: false },
            { text: "Charles Babbage", correct: true },
            { text: "Tim Berners-Lee", correct: false },
            { text: "Bill Gates", correct: false },
        ]
    }

]

const question = document.getElementById("question");
const ansBtn = document.getElementById("answer");
const nextBtn = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextBtn.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    // Clear previous answers
    ansBtn.innerHTML = "";
    nextBtn.style.display = "none";

    let curQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    question.innerHTML = questionNo + ". " + curQuestion.question;

    curQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");

        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }

        ansBtn.appendChild(button);
        button.addEventListener("click",selectAnswer)
    });
}

function selectAnswer(e){
    let selectBtn = e.target;
    let isCorrect = selectBtn.dataset.correct === "true";

    if(isCorrect){
        selectBtn.classList.add("correct");
        score++;
        nextBtn.style.display = "block";
    }else{
        selectBtn.classList.add("incorrect");
        nextBtn.style.display = "block";
    }

    Array.from(ansBtn.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    
}
function resetState(){
    nextBtn.style.display = "none";
    while(ansBtn.firstChild){
        ansBtn.removeChild(ansBtn.firstChild);
    }
}
function showScore(){
    resetState();
    question.innerHTML = `You score ${score} out of ${questions.length}!`;
    nextBtn.innerHTML = "Play Again"
    nextBtn.style.display = "block";
}

function handleNextBtn(){
    currentQuestionIndex++;
    if(currentQuestionIndex<questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextBtn.addEventListener("click",() => {
    if(currentQuestionIndex<questions.length){
        handleNextBtn();
    }else{
        startQuiz();
    }
});

startQuiz();
