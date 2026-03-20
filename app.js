let currentMode = 'parallel';
let problems = [];
let sessionCorrect = 0;
let sessionTotal = 0;

function drawQuadrilateral(canvas, prob) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);

  const styles = {
    stroke: '#4f46e5',
    fill: 'rgba(99,102,241,0.08)',
    text: '#334155',
    accent: '#ef4444',
    guide: '#94a3b8'
  };

  if (prob.shape === 'rectangle') {
    const pts = [[80, 45], [240, 45], [240, 155], [80, 155]];
    drawPoly(ctx, pts, styles);
    labelText(ctx, prob.answer === 90 ? 'x' : 'x', 65, 38, true);
    rightAngleMark(ctx, 82, 47); rightAngleMark(ctx, 226, 47); rightAngleMark(ctx, 226, 141); rightAngleMark(ctx, 82, 141);
  } else if (prob.shape === 'parallelogram' || prob.shape === 'rhombus') {
    const pts = prob.shape === 'rhombus'
      ? [[160, 35], [255, 100], [160, 165], [65, 100]]
      : [[90, 150], [250, 150], [220, 55], [60, 55]];
    drawPoly(ctx, pts, styles);
    if (prob.relation === 'adjacent') {
      if (prob.shape === 'rhombus') {
        angleArc(ctx, 160, 35, 0.7, 2.45, `${prob.given}°`, 160, 68);
        angleArc(ctx, 255, 100, 2.4, 3.9, 'x', 220, 98, true);
      } else {
        angleArc(ctx, 60, 55, 0.05, 1.15, `${prob.given}°`, 92, 72);
        angleArc(ctx, 90, 150, -1.2, -0.02, 'x', 111, 122, true);
      }
    } else {
      if (prob.shape === 'rhombus') {
        angleArc(ctx, 160, 35, 0.7, 2.45, `${prob.given}°`, 160, 68);
        angleArc(ctx, 160, 165, -2.45, -0.7, 'x', 160, 136, true);
      } else {
        angleArc(ctx, 60, 55, 0.05, 1.15, `${prob.given}°`, 92, 72);
        angleArc(ctx, 250, 150, -3.08, -2.02, 'x', 219, 124, true);
      }
    }
  } else if (prob.shape === 'trapezoid') {
    const pts = [[70, 155], [250, 155], [215, 60], [105, 60]];
    drawPoly(ctx, pts, styles);
    parallelMarks(ctx, 95, 157, 115, 157);
    parallelMarks(ctx, 145, 58, 165, 58);
    if (prob.trapezoidRelation === 'equal') {
      angleArc(ctx, 105, 60, 0.15, 1.4, `${prob.given}°`, 126, 82);
      angleArc(ctx, 215, 60, 1.8, 3.0, 'x', 193, 82, true);
    } else {
      angleArc(ctx, 105, 60, 0.15, 1.4, `${prob.given}°`, 126, 82);
      angleArc(ctx, 70, 155, -1.15, 0.0, 'x', 93, 125, true);
    }
  } else if (prob.shape === 'cyclic') {
    const cx = 160, cy = 100, r = 85;
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    const pts = [[112, 29], [239, 54], [214, 171], [89, 148]];
    drawPoly(ctx, pts, styles);
    angleArc(ctx, 112, 29, 0.5, 1.75, `${prob.given}°`, 135, 56);
    angleArc(ctx, 214, 171, -2.65, -1.5, 'x', 188, 140, true);
  } else if (prob.shape === 'interior') {
    const pts = [[90, 42], [238, 68], [222, 168], [70, 145]];
    drawPoly(ctx, pts, styles);
    angleArc(ctx, 90, 42, 0.45, 1.85, `${prob.angles[0]}°`, 115, 73);
    angleArc(ctx, 238, 68, 1.8, 3.0, `${prob.angles[1]}°`, 208, 88);
    angleArc(ctx, 222, 168, -2.9, -1.65, `${prob.angles[2]}°`, 195, 135);
    angleArc(ctx, 70, 145, -1.2, 0.2, 'x', 96, 119, true);
  }
}

function drawPoly(ctx, pts, styles) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fillStyle = styles.fill;
  ctx.fill();
  ctx.strokeStyle = styles.stroke;
  ctx.lineWidth = 3;
  ctx.stroke();
}

function angleArc(ctx, x, y, start, end, label, tx, ty, isX = false) {
  ctx.beginPath();
  ctx.strokeStyle = isX ? '#ef4444' : '#0f172a';
  ctx.lineWidth = 2.5;
  ctx.arc(x, y, 18, start, end);
  ctx.stroke();
  labelText(ctx, label, tx, ty, isX);
}

function labelText(ctx, text, x, y, isX = false) {
  ctx.fillStyle = isX ? '#ef4444' : '#1e293b';
  ctx.font = `bold ${isX ? 22 : 16}px Inter, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

function rightAngleMark(ctx, x, y) {
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + 12); ctx.lineTo(x + 12, y + 12); ctx.lineTo(x + 12, y);
  ctx.stroke();
}

function parallelMarks(ctx, x1, y1, x2, y2) {
  ctx.strokeStyle = '#14b8a6';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x1 + 12, y1 - 8);
  ctx.moveTo(x2, y2); ctx.lineTo(x2 + 12, y2 - 8);
  ctx.stroke();
}

function renderReference() {
  const container = document.getElementById('reference-cards');
  const config = MODE_CONFIG[currentMode];
  container.innerHTML = config.reference.map(ref => `
    <div class="ref-card">
      <div class="ref-title">${ref.title}</div>
      <div class="ref-formula">${ref.formula}</div>
      <div class="ref-example">${ref.example}</div>
    </div>`).join('');
}

function renderHints() {
  const config = MODE_CONFIG[currentMode];
  document.getElementById('hints-title').textContent = config.title + ' Rules & Reminders';
  document.getElementById('method-content').innerHTML = config.hints;
}

function renderQuiz() {
  const quiz = document.getElementById('quiz');
  quiz.innerHTML = '';
  problems.forEach((prob, i) => {
    const card = document.createElement('div');
    card.className = 'problem';
    card.style.animationDelay = `${i * 0.05}s`;
    card.innerHTML = renderProblem(prob, i);
    quiz.appendChild(card);
    setTimeout(() => {
      const canvas = document.getElementById(`shape-${i}`);
      if (canvas) drawQuadrilateral(canvas, prob);
    }, 10);
  });
}

function renderProblem(prob, idx) {
  return `<div class="qnum">${idx + 1}</div>
    <div class="problem-content">
      <div class="question-text">${prob.question}</div>
      <canvas class="problem-shape-canvas" id="shape-${idx}" width="320" height="200"></canvas>
      <div class="answer-row">
        <input type="text" class="single-input main-answer" placeholder="x = ?" id="answer-${idx}">
        <span class="unit-label">degrees</span>
        <button class="btn btn-hint" onclick="showProblemHint(${idx})">Hint</button>
      </div>
      <details class="problem-details" id="details-${idx}">
        <summary>Show hints / worked steps</summary>
        <div class="problem-hints" id="hintbox-${idx}"></div>
      </details>
      <div class="problem-feedback" id="feedback-${idx}"></div>
    </div>`;
}

function showProblemHint(idx) {
  const prob = problems[idx];
  const details = document.getElementById(`details-${idx}`);
  const hintbox = document.getElementById(`hintbox-${idx}`);
  hintbox.innerHTML = prob.hintSteps;
  details.open = true;
}

function updateMode(mode) {
  currentMode = mode;
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
  window.location.hash = mode;
  renderReference();
  renderHints();
  newSet();
}

function newSet() {
  const count = parseInt(document.getElementById('count').value, 10);
  const difficulty = document.getElementById('difficulty').value;
  problems = [];
  for (let i = 0; i < count; i++) problems.push(generateProblem(currentMode, difficulty));
  renderQuiz();
  const gf = document.getElementById('globalFeedback');
  gf.textContent = '';
  gf.style.border = '2px dashed var(--gray-300)';
  gf.style.color = 'var(--gray-600)';
}

function checkAll() {
  let allCorrect = true;
  let correctCount = 0;
  problems.forEach((prob, idx) => {
    const feedback = document.getElementById(`feedback-${idx}`);
    const input = document.getElementById(`answer-${idx}`);
    const hintbox = document.getElementById(`hintbox-${idx}`);
    const details = document.getElementById(`details-${idx}`);
    const userVal = parseFloat(input.value);
    input.classList.remove('correct', 'wrong');

    if (isNaN(userVal)) {
      feedback.textContent = 'Please enter an angle.';
      feedback.style.color = 'var(--error)';
      input.classList.add('wrong');
      allCorrect = false;
      return;
    }

    if (Math.abs(userVal - prob.answer) < 0.01) {
      input.classList.add('correct');
      feedback.textContent = `✅ Correct! x = ${prob.answer}°`;
      feedback.style.color = 'var(--success)';
      correctCount++;
    } else {
      input.classList.add('wrong');
      feedback.textContent = `Not quite. Use the hint if needed.`;
      feedback.style.color = 'var(--error)';
      hintbox.innerHTML = prob.hintSteps;
      details.open = true;
      allCorrect = false;
    }
  });

  sessionTotal += problems.length;
  sessionCorrect += correctCount;
  updateProgress();

  const gf = document.getElementById('globalFeedback');
  if (allCorrect) {
    gf.textContent = `Perfect — ${correctCount} of ${problems.length} correct.`;
    gf.style.color = 'var(--success)';
    gf.style.border = '2px dashed var(--success)';
  } else {
    gf.textContent = `${correctCount} of ${problems.length} correct. Fix the rest or generate a new set.`;
    gf.style.color = correctCount > 0 ? 'var(--warning)' : 'var(--error)';
    gf.style.border = `2px dashed ${correctCount > 0 ? 'var(--warning)' : 'var(--error)'}`;
  }
}

function updateProgress() {
  const pct = sessionTotal > 0 ? Math.round((sessionCorrect / sessionTotal) * 100) : 0;
  document.getElementById('progressText').textContent = `Session Score: ${sessionCorrect} / ${sessionTotal} (${pct}%)`;
  document.getElementById('progressBarFill').style.width = `${pct}%`;
}

document.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const active = document.activeElement;
    if (active && active.tagName === 'INPUT') {
      e.preventDefault();
      checkAll();
    }
  }
});

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.onclick = () => updateMode(btn.dataset.mode);
});
document.getElementById('btnNew').onclick = newSet;
document.getElementById('btnCheck').onclick = checkAll;

window.onhashchange = () => {
  const hash = window.location.hash.slice(1);
  if (MODE_CONFIG[hash]) updateMode(hash);
};

const initialHash = window.location.hash.slice(1);
if (MODE_CONFIG[initialHash]) updateMode(initialHash);
else updateMode('parallel');

updateProgress();
