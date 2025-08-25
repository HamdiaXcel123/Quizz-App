const questions = [
    {
      question: "What does HTML stand for?",
      answers: [
        { option: "Hyper Text Markup Language", correct: true },
        { option: "Hot Mail", correct: false },
        { option: "How to Make Links", correct: false },
        { option: "Home Tool Markup Language", correct: false },
      ],
    },
    {
      question: "Which language is used for styling web pages?",
      answers: [
        { option: "HTML", correct: false },
        { option: "JQuery", correct: false },
        { option: "CSS", correct: true },
        { option: "XML", correct: false },
      ],
    },
    {
      question: "Which is not a JavaScript Framework?",
      answers: [
        { option: "Python Script", correct: true },
        { option: "React", correct: false },
        { option: "Angular", correct: false },
        { option: "Vue", correct: false },
      ],
    },
  ];
  
  // First let get our elements from the Homepage
  
  const questionContainer = document.getElementById("question-container");
  const questionEl = document.getElementById("question");
  const answerButtons = document.getElementById("answer-container");
  const nextButton = document.getElementById("nextButton");
  const resultElement = document.getElementById("result");
  
  let score = 0;
  let currentQuestionIndex = 0;
  
  // funtion to start the Quiz
  function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;
  
    // funtion to show Question
    showQuestion();
  }
  
  // function to display the Questions
  function showQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;
  
    currentQuestion.answers.forEach((answer) => {
      const button = document.createElement("button");
      button.textContent = answer.option;
      button.classList.add("optionBtns");
      answerButtons.appendChild(button);
      button.addEventListener("click", function () {
        const disabled = document.getElementsByClassName("optionBtns");
        evaluateOption(answer.correct);
      });
    });
  }
  
  function evaluateOption(param) {
    if (param === true) {
      score++;
    }
  
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = currentQuestion.answers.find(
      (item) => item.correct === true
    );
    console.log(isCorrect);
    const correctAnswerText = isCorrect.option;
  
    console.log(answerButtons.children);
    for (let btn of answerButtons.children) {
      btn.disabled = true;
  
      if (btn.textContent === correctAnswerText && param) {
        btn.style.backgroundColor = "green";
      } else {
        btn.style.backgroundColor = "red";
      }
    }
    nextButton.style.display = "inline-block";
  }
  
  nextButton.addEventListener("click", function () {
    currentQuestionIndex++;
    showQuestion();
  });
  
  startQuiz();
