let i = 0, score = 0;
const q = document.querySelectorAll('.question');

function startQuiz() {
  document.getElementById('startScreen').classList.add('hidden');
  document.getElementById('quiz-box').classList.remove('hidden');
}

document.getElementById('next-btn').onclick = () => {
  if (document.querySelector(`input[name="q${i+1}"]:checked`)?.value === "true") score++;
  q[i].classList.add('hidden');
  if (++i < q.length) q[i].classList.remove('hidden');
  else {
    document.getElementById('quiz-box').classList.add('hidden');
    document.getElementById('result-box').classList.remove('hidden');
    document.getElementById('score').textContent = `${score} / ${q.length}`;
  }
};

document.getElementById('restart-btn').onclick = () => location.reload();