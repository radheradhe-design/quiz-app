
// Multi-Subject Quiz with Timer, Progress Bar and Creator Credit
let currentSubject = null;
let currentIndex = 0;
let userAnswers = [];
let order = [];
let timerInterval = null;
let timeLeft = 20;

const homeEl = document.getElementById('home');
const subjectsEl = document.getElementById('subjects');
const quizEl = document.getElementById('quiz');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const resultEl = document.getElementById('result');
const resultHeading = document.getElementById('result-heading');
const resultDetails = document.getElementById('result-details');
const restartBtn = document.getElementById('restart-btn');
const subjectTitle = document.getElementById('subject-title');
const timerEl = document.getElementById('timer');
const progressBar = document.getElementById('progress-bar');

function renderHome() {
  subjectsEl.innerHTML = '';
  Object.keys(subjectQuestions).forEach(subj => {
    const btn = document.createElement('button');
    btn.className = 'subject-btn';
    btn.textContent = subj + `  (${subjectQuestions[subj].length})`;
    btn.onclick = () => startSubject(subj);
    subjectsEl.appendChild(btn);
  });
  homeEl.classList.remove('hide');
  quizEl.classList.add('hide');
  resultEl.classList.add('hide');
}
renderHome();

function startSubject(subj) {
  currentSubject = subj;
  currentIndex = 0;
  userAnswers = new Array(subjectQuestions[subj].length).fill(null);
  order = subjectQuestions[subj].map((_, i) => i);
  subjectTitle.textContent = subj;
  homeEl.classList.add('hide');
  resultEl.classList.add('hide');
  quizEl.classList.remove('hide');
  showQuestion();
}

function showQuestion() {
  clearInterval(timerInterval);
  timeLeft = 20;
  updateTimer();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimer();
    if(timeLeft<=0){
      clearInterval(timerInterval);
      autoSkip();
    }
  },1000);

  const q = subjectQuestions[currentSubject][order[currentIndex]];
  questionEl.textContent = `${currentIndex + 1}. ${q.question}`;
  optionsEl.innerHTML = '';

  q.options.forEach(optText => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = optText;
    btn.disabled = false;
    btn.onclick = () => selectAnswer(btn, q.answer);
    optionsEl.appendChild(btn);
  });

  if (userAnswers[currentIndex]) {
    const all = [...optionsEl.querySelectorAll('.option-btn')];
    all.forEach(b => {
      b.disabled = true;
      if (b.textContent.trim() === userAnswers[currentIndex]) {
        if (b.textContent.trim() === q.answer.trim()) {
          b.style.backgroundColor = 'lightgreen';
        } else {
          b.style.backgroundColor = 'salmon';
        }
      }
      if (b.textContent.trim() === q.answer.trim()) {
        b.style.backgroundColor = 'lightgreen';
      }
    });
  } else {
    [...optionsEl.querySelectorAll('.option-btn')].forEach(b => b.style.backgroundColor = '');
  }

  prevBtn.disabled = currentIndex === 0;
  nextBtn.textContent = currentIndex === order.length - 1 ? 'Finish' : 'Next';

  updateProgress();
}

function selectAnswer(button, correctText) {
  clearInterval(timerInterval);
  const all = [...document.querySelectorAll('.option-btn')];
  all.forEach(b => b.disabled = true);
  const chosen = button.textContent.trim();
  userAnswers[currentIndex] = chosen;

  if (chosen === correctText.trim()) {
    button.style.backgroundColor = 'lightgreen';
  } else {
    button.style.backgroundColor = 'salmon';
    all.forEach(b => {
      if (b.textContent.trim() === correctText.trim()) {
        b.style.backgroundColor = 'lightgreen';
      }
    });
  }
}

prevBtn.onclick = () => {
  if (currentIndex > 0) {
    currentIndex--;
    showQuestion();
  }
};

nextBtn.onclick = () => {
  if (currentIndex < order.length - 1) {
    currentIndex++;
    showQuestion();
  } else {
    clearInterval(timerInterval);
    showResult();
  }
};

function autoSkip(){
  if(currentIndex < order.length -1){
    currentIndex++;
    showQuestion();
  } else {
    showResult();
  }
}

function updateTimer(){
  timerEl.textContent = `Time Left: ${timeLeft}s`;
}

function updateProgress(){
  const total = order.length;
  const percent = Math.round(((currentIndex+1)/total)*100);
  progressBar.style.width = percent+'%';
  progressBar.textContent = percent+'%';
}

function showResult() {
  clearInterval(timerInterval);
  const qs = subjectQuestions[currentSubject];
  let correct = 0;
  qs.forEach((q, idx) => {
    const ans = userAnswers[idx];
    if (ans && ans.trim() === q.answer.trim()) correct++;
  });
  const total = qs.length;
  const pct = Math.round((correct / total) * 100);

  quizEl.classList.add('hide');
  resultEl.classList.remove('hide');
  resultHeading.textContent = `Your Score in ${currentSubject}: ${correct} / ${total}`;
  resultDetails.textContent = `Percentage: ${pct}%`;
}

restartBtn.onclick = () => {
  clearInterval(timerInterval);
  renderHome();
};
