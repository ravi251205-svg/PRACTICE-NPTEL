let allQuestions = [];

data.forEach(w => {
  w.questions.forEach(q => {
    allQuestions.push({...q, week: w.week});
  });
});

let quizDiv = document.getElementById("quiz");

// Fill dropdown
let select = document.getElementById("weekSelect");
data.forEach(w => {
  let opt = document.createElement("option");
  opt.value = w.week;
  opt.text = w.week;
  select.appendChild(opt);
});

// Load quiz
function loadQuiz(questions) {
  quizDiv.innerHTML = "";

  questions.forEach((q, i) => {
    let html = `<p>${i+1}. ${q.q}</p>`;
    q.options.forEach(opt => {
      html += `<input type="radio" name="q${i}" value="${opt}"> ${opt}<br>`;
    });
    quizDiv.innerHTML += html;
  });
}

// Filter
function filterWeek() {
  let val = select.value;

  if (val === "all") loadQuiz(allQuestions);
  else {
    let filtered = allQuestions.filter(q => q.week === val);
    loadQuiz(filtered);
  }
}

// Submit
function submitQuiz() {
  let score = 0;

  allQuestions.forEach((q, i) => {
    let sel = document.querySelector(`input[name="q${i}"]:checked`);
    if (sel && sel.value === q.a) score++;
  });

  document.getElementById("result").innerText =
    "Score: " + score;
}

// Shuffle (mock test)
function shuffleQuestions() {
  let shuffled = [...allQuestions]
    .sort(() => Math.random() - 0.5)
    .slice(0, 10);

  loadQuiz(shuffled);
}

// Timer
function startTimer(sec) {
  let t = sec;
  let timer = document.getElementById("timer");

  let interval = setInterval(() => {
    timer.innerText = "Time: " + t;
    t--;

    if (t < 0) {
      clearInterval(interval);
      submitQuiz();
    }
  }, 1000);
}

// Initial load
loadQuiz(allQuestions);