const shapes = {
  square: {
    name: 'Square',
    color: '#7c3aed',
    family: 'A square is a rectangle and a rhombus at the same time.',
    explanation: 'All four sides are equal and all four angles are right angles, so it fits more than one quadrilateral category.',
    parallel: '2 pairs',
    symmetry: '4 lines',
    areaText: 'side × side',
    controls: [
      { key: 'side', label: 'Side length', min: 2, max: 14, value: 8 }
    ],
    cardFacts: ['4 equal sides', '4 right angles', '2 pairs of parallel sides'],
    clueFacts: ['all sides are equal', 'all angles are 90°', 'it is also a rectangle'],
    properties: { parallel: true, equalSides: true, rightAngles: true, formula: 'A = s²' },
    getData(values) {
      const s = values.side;
      return {
        dims: [`side = ${s}`],
        area: s * s,
        perimeter: 4 * s,
        polygon: '130,70 290,70 290,230 130,230',
        diagonals: [ ['130,70','290,230'], ['290,70','130,230'] ],
        symmetryLines: [ ['210,55','210,245'], ['115,150','305,150'], ['130,70','290,230'], ['290,70','130,230'] ],
        angleLabels: [ ['118,66','90°'], ['294,66','90°'], ['294,246','90°'], ['118,246','90°'] ],
        sideLabels: [ ['210,58', `${s}`], ['304,150', `${s}`], ['210,244', `${s}`], ['116,150', `${s}`] ]
      };
    }
  },
  rectangle: {
    name: 'Rectangle',
    color: '#2563eb',
    family: 'Opposite sides match and every corner is a right angle.',
    explanation: 'A rectangle has two pairs of equal opposite sides and four right angles. A square is a special rectangle.',
    parallel: '2 pairs',
    symmetry: '2 lines',
    areaText: 'length × width',
    controls: [
      { key: 'length', label: 'Length', min: 4, max: 18, value: 12 },
      { key: 'width', label: 'Width', min: 2, max: 12, value: 7 }
    ],
    cardFacts: ['Opposite sides equal', '4 right angles', 'Diagonals match'],
    clueFacts: ['four right angles', 'opposite sides are equal', 'not all four sides must match'],
    properties: { parallel: true, equalSides: false, rightAngles: true, formula: 'A = l × w' },
    getData(values) {
      const l = values.length, w = values.width;
      return {
        dims: [`length = ${l}`, `width = ${w}`],
        area: l * w,
        perimeter: 2 * (l + w),
        polygon: '90,85 330,85 330,215 90,215',
        diagonals: [ ['90,85','330,215'], ['330,85','90,215'] ],
        symmetryLines: [ ['210,70','210,230'], ['75,150','345,150'] ],
        angleLabels: [ ['78,82','90°'], ['342,82','90°'], ['342,228','90°'], ['78,228','90°'] ],
        sideLabels: [ ['210,74', `${l}`], ['344,150', `${w}`], ['210,226', `${l}`], ['76,150', `${w}`] ]
      };
    }
  },
  parallelogram: {
    name: 'Parallelogram',
    color: '#0891b2',
    family: 'Both pairs of opposite sides stay parallel even when the shape leans.',
    explanation: 'A parallelogram does not need right angles, but opposite sides stay parallel and equal in length.',
    parallel: '2 pairs',
    symmetry: 'Usually none',
    areaText: 'base × height',
    controls: [
      { key: 'base', label: 'Base', min: 4, max: 18, value: 12 },
      { key: 'height', label: 'Height', min: 3, max: 12, value: 7 },
      { key: 'slant', label: 'Slant', min: 2, max: 8, value: 5 }
    ],
    cardFacts: ['Opposite sides parallel', 'Opposite sides equal', 'Area uses vertical height'],
    clueFacts: ['two pairs of parallel sides', 'opposite sides match', 'angles are not all right angles'],
    properties: { parallel: true, equalSides: false, rightAngles: false, formula: 'A = b × h' },
    getData(values) {
      const b = values.base, h = values.height, sl = values.slant;
      return {
        dims: [`base = ${b}`, `height = ${h}`],
        area: b * h,
        perimeter: Math.round(2 * (b + Math.sqrt(h*h + sl*sl)) * 10) / 10,
        polygon: `110,220 320,220 ${320 - sl*8},${220 - h*14} ${110 - sl*8},${220 - h*14}`,
        diagonals: [ ['110,220', `${320 - sl*8},${220 - h*14}`], ['320,220', `${110 - sl*8},${220 - h*14}`] ],
        symmetryLines: [],
        angleLabels: [ ['96,226','∠'], ['328,226','∠'], [`${330 - sl*8},${232 - h*14}`,'∠'], [`${96 - sl*8},${232 - h*14}`,'∠'] ],
        sideLabels: [ ['215,236', `${b}`], [`${338 - sl*4},${220 - h*7}`, `${Math.round(Math.sqrt(h*h + sl*sl) * 10) / 10}`] ],
        heightGuide: [ [`${320 - sl*8},${220 - h*14}`, `${320 - sl*8},220`, `${h}`] ]
      };
    }
  },
  rhombus: {
    name: 'Rhombus',
    color: '#db2777',
    family: 'All four sides are equal, but the corners do not have to be right angles.',
    explanation: 'A rhombus is an equal-sided parallelogram. A square is a special rhombus with right angles.',
    parallel: '2 pairs',
    symmetry: '2 lines',
    areaText: '½ × diagonal₁ × diagonal₂',
    controls: [
      { key: 'diag1', label: 'Horizontal diagonal', min: 8, max: 20, value: 16 },
      { key: 'diag2', label: 'Vertical diagonal', min: 6, max: 18, value: 12 }
    ],
    cardFacts: ['4 equal sides', 'Opposite sides parallel', 'Diagonals cross at right angles'],
    clueFacts: ['all four sides are equal', 'opposite sides are parallel', 'angles are not all 90°'],
    properties: { parallel: true, equalSides: true, rightAngles: false, formula: 'A = ½ d₁d₂' },
    getData(values) {
      const d1 = values.diag1, d2 = values.diag2;
      const side = Math.sqrt((d1/2)**2 + (d2/2)**2);
      return {
        dims: [`d₁ = ${d1}`, `d₂ = ${d2}`],
        area: (d1 * d2) / 2,
        perimeter: Math.round(4 * side * 10) / 10,
        polygon: '210,65 330,150 210,235 90,150',
        diagonals: [ ['210,65','210,235'], ['90,150','330,150'] ],
        symmetryLines: [ ['210,65','210,235'], ['90,150','330,150'] ],
        angleLabels: [ ['208,50','∠'], ['344,150','∠'], ['208,252','∠'], ['75,150','∠'] ],
        sideLabels: [ ['272,105', `${Math.round(side*10)/10}`], ['272,198', `${Math.round(side*10)/10}`] ]
      };
    }
  },
  trapezoid: {
    name: 'Trapezoid / Trapezium',
    color: '#ea580c',
    family: 'This shape has one pair of parallel sides. Some books call it a trapezium.',
    explanation: 'A trapezoid has at least one pair of parallel sides. The two bases are the parallel sides.',
    parallel: '1 pair',
    symmetry: 'Sometimes 1 line',
    areaText: '½ × (base₁ + base₂) × height',
    controls: [
      { key: 'base1', label: 'Bottom base', min: 8, max: 18, value: 15 },
      { key: 'base2', label: 'Top base', min: 4, max: 14, value: 9 },
      { key: 'height', label: 'Height', min: 4, max: 12, value: 7 }
    ],
    cardFacts: ['One pair of parallel sides', 'Bases are parallel', 'Height is perpendicular distance'],
    clueFacts: ['exactly one obvious pair of parallel sides', 'top and bottom are bases', 'legs may be equal or not'],
    properties: { parallel: false, equalSides: false, rightAngles: false, formula: 'A = ½(a+b)h' },
    getData(values) {
      const b1 = values.base1, b2 = values.base2, h = values.height;
      const offset = Math.round((b1 - b2) * 5);
      return {
        dims: [`base₁ = ${b1}`, `base₂ = ${b2}`, `height = ${h}`],
        area: ((b1 + b2) * h) / 2,
        perimeter: Math.round((b1 + b2 + 2 * Math.sqrt((offset/10)**2 + h*h)) * 10) / 10,
        polygon: `${90},230 ${330},230 ${270},${230 - h*16} ${150},${230 - h*16}`,
        diagonals: [ ['90,230', `270,${230 - h*16}`], ['330,230', `150,${230 - h*16}`] ],
        symmetryLines: [ ['210,60','210,245'] ],
        angleLabels: [ ['80,238','∠'], ['338,238','∠'], [`278,${242 - h*16}`,'∠'], [`138,${242 - h*16}`,'∠'] ],
        sideLabels: [ ['210,244', `${b1}`], ['210,${218 - h*16}', `${b2}`] ],
        heightGuide: [ ['150,' + (230 - h*16), '150,230', `${h}`] ]
      };
    }
  },
  kite: {
    name: 'Kite',
    color: '#16a34a',
    family: 'A kite has two pairs of adjacent equal sides, like two matching side-by-side twins.',
    explanation: 'In a kite, the equal sides meet at a vertex. Its diagonals usually cross at right angles.',
    parallel: 'None',
    symmetry: '1 line',
    areaText: '½ × diagonal₁ × diagonal₂',
    controls: [
      { key: 'diag1', label: 'Vertical diagonal', min: 10, max: 20, value: 16 },
      { key: 'diag2', label: 'Horizontal diagonal', min: 6, max: 16, value: 10 }
    ],
    cardFacts: ['2 pairs of adjacent equal sides', '1 symmetry line', 'Diagonals often cross at right angles'],
    clueFacts: ['adjacent sides form matching pairs', 'usually one line of symmetry', 'does not need parallel sides'],
    properties: { parallel: false, equalSides: false, rightAngles: false, formula: 'A = ½ d₁d₂' },
    getData(values) {
      const d1 = values.diag1, d2 = values.diag2;
      return {
        dims: [`d₁ = ${d1}`, `d₂ = ${d2}`],
        area: (d1 * d2) / 2,
        perimeter: Math.round((2 * Math.sqrt((d2/2)**2 + (d1*0.38)**2) + 2 * Math.sqrt((d2/2)**2 + (d1*0.62)**2)) * 10) / 10,
        polygon: '210,55 320,165 210,245 120,165',
        diagonals: [ ['210,55','210,245'], ['120,165','320,165'] ],
        symmetryLines: [ ['210,55','210,245'] ],
        angleLabels: [ ['206,42','∠'], ['330,170','∠'], ['206,262','∠'], ['106,170','∠'] ],
        sideLabels: [ ['268,106','a'], ['268,224','b'], ['152,224','b'], ['152,106','a'] ]
      };
    }
  },
  general: {
    name: 'General Quadrilateral',
    color: '#475569',
    family: 'This is the broad bucket: any four-sided polygon can live here.',
    explanation: 'Some quadrilaterals do not have special equal sides, parallel sides, or symmetry. They are still quadrilaterals because they have four sides.',
    parallel: 'Maybe none',
    symmetry: 'Usually none',
    areaText: 'Split into triangles or use coordinates',
    controls: [
      { key: 'width', label: 'Width', min: 8, max: 18, value: 13 },
      { key: 'height', label: 'Height', min: 5, max: 14, value: 9 },
      { key: 'skew', label: 'Skew', min: 1, max: 7, value: 4 }
    ],
    cardFacts: ['4 sides', '4 vertices', 'Angles still total 360°'],
    clueFacts: ['it still has 4 sides', 'it may not fit a special family', 'angle sum is always 360°'],
    properties: { parallel: false, equalSides: false, rightAngles: false, formula: 'Split into simpler shapes' },
    getData(values) {
      const w = values.width, h = values.height, skew = values.skew;
      return {
        dims: [`width ≈ ${w}`, `height ≈ ${h}`],
        area: Math.round((w * h * 0.78) * 10) / 10,
        perimeter: Math.round((w * 3.1 + h * 1.7 + skew * 1.6) * 10) / 10,
        polygon: `95,220 310,240 ${320 - skew*7},${220 - h*14} ${110 + skew*8},${215 - h*12}`,
        diagonals: [ ['95,220', `${320 - skew*7},${220 - h*14}`], ['310,240', `${110 + skew*8},${215 - h*12}`] ],
        symmetryLines: [],
        angleLabels: [ ['84,228','∠'], ['318,248','∠'], [`${330 - skew*7},${232 - h*14}`,'∠'], [`${98 + skew*8},${226 - h*12}`,'∠'] ],
        sideLabels: []
      };
    }
  }
};

const shapeOrder = ['square', 'rectangle', 'parallelogram', 'rhombus', 'trapezoid', 'kite', 'general'];
const challengeDeck = [
  { answer: 'square', clues: ['I have four equal sides.', 'All my angles are right angles.', 'I fit inside the rectangle family too.'], hint: 'Think of the most symmetrical rectangle.' },
  { answer: 'rectangle', clues: ['I have four right angles.', 'Opposite sides are equal.', 'Not every side must match.'], hint: 'A square is my special case.' },
  { answer: 'parallelogram', clues: ['Both pairs of opposite sides are parallel.', 'Opposite sides are equal.', 'I can lean without becoming a rectangle.'], hint: 'My top and bottom stay parallel even when tilted.' },
  { answer: 'rhombus', clues: ['All four of my sides are equal.', 'My opposite sides are parallel.', 'I am not required to have right angles.'], hint: 'I am like a “diamond” version of a square without the right-angle rule.' },
  { answer: 'trapezoid', clues: ['I have one pair of parallel sides.', 'My parallel sides are called bases.', 'Some places call me a trapezium.'], hint: 'Only one pair of sides has to stay parallel.' },
  { answer: 'kite', clues: ['I have two pairs of adjacent equal sides.', 'My diagonals often cross at right angles.', 'I usually have one line of symmetry.'], hint: 'Think of a toy flying in the sky.' },
  { answer: 'general', clues: ['I have four sides.', 'My angles still add to 360°.', 'I might not have any extra special matching rules.'], hint: 'I am the broad category that includes every four-sided polygon.' }
];

const state = {
  currentShape: 'square',
  values: {},
  scoreCorrect: 0,
  scoreTotal: 0,
  challenge: null,
  challengeSolved: false,
  hintShown: false
};

const shapeCardsEl = document.getElementById('shapeCards');
const shapeSelectorEl = document.getElementById('shapeSelector');
const dimensionControlsEl = document.getElementById('dimensionControls');
const diagramEl = document.getElementById('shapeDiagram');
const compareBodyEl = document.getElementById('compareBody');
const areaValueEl = document.getElementById('areaValue');
const perimeterValueEl = document.getElementById('perimeterValue');
const parallelValueEl = document.getElementById('parallelValue');
const symmetryValueEl = document.getElementById('symmetryValue');
const shapeExplanationEl = document.getElementById('shapeExplanation');
const hintCardEl = document.getElementById('hintCard');
const clueListEl = document.getElementById('clueList');
const challengeOptionsEl = document.getElementById('challengeOptions');
const challengeFeedbackEl = document.getElementById('challengeFeedback');
const scoreChipEl = document.getElementById('scoreChip');
const toggleDiagonalsEl = document.getElementById('toggleDiagonals');
const toggleSymmetryEl = document.getElementById('toggleSymmetry');
const toggleAnglesEl = document.getElementById('toggleAngles');
const hintButtonEl = document.getElementById('hintButton');
const nextButtonEl = document.getElementById('nextButton');

function setupInitialValues() {
  shapeOrder.forEach((key) => {
    state.values[key] = {};
    shapes[key].controls.forEach((control) => {
      state.values[key][control.key] = control.value;
    });
  });
}

function renderShapeCards() {
  shapeCardsEl.innerHTML = shapeOrder.map((key) => {
    const shape = shapes[key];
    return `
      <article class="shape-card" style="--shape-accent:${shape.color}">
        <div class="shape-card-top">
          <h3>${shape.name}</h3>
          <span class="formula-pill">${shape.areaText}</span>
        </div>
        <p>${shape.family}</p>
        <ul>
          ${shape.cardFacts.map((fact) => `<li>${fact}</li>`).join('')}
        </ul>
      </article>
    `;
  }).join('');
}

function renderSelector() {
  shapeSelectorEl.innerHTML = shapeOrder.map((key) => {
    const shape = shapes[key];
    const active = key === state.currentShape ? 'active' : '';
    return `<button class="selector-btn ${active}" data-shape="${key}" style="--shape-accent:${shape.color}">${shape.name}</button>`;
  }).join('');

  shapeSelectorEl.querySelectorAll('.selector-btn').forEach((button) => {
    button.addEventListener('click', () => {
      state.currentShape = button.dataset.shape;
      renderExplorer();
    });
  });
}

function renderControls() {
  const shape = shapes[state.currentShape];
  const values = state.values[state.currentShape];
  dimensionControlsEl.innerHTML = shape.controls.map((control) => `
    <label class="slider-label">
      <span>${control.label}: <strong>${values[control.key]}</strong></span>
      <input type="range" min="${control.min}" max="${control.max}" value="${values[control.key]}" data-key="${control.key}">
    </label>
  `).join('');

  dimensionControlsEl.querySelectorAll('input[type="range"]').forEach((input) => {
    input.addEventListener('input', () => {
      state.values[state.currentShape][input.dataset.key] = Number(input.value);
      renderExplorer();
    });
  });
}

function renderDiagram() {
  const shape = shapes[state.currentShape];
  const values = state.values[state.currentShape];
  const data = shape.getData(values);

  diagramEl.innerHTML = `
    <defs>
      <linearGradient id="fillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${shape.color}" stop-opacity="0.78"></stop>
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.25"></stop>
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="420" height="320" rx="28" class="diagram-bg"></rect>
    <g class="diagram-grid">
      ${Array.from({ length: 8 }).map((_, i) => `<line x1="0" y1="${40 + i*30}" x2="420" y2="${40 + i*30}"></line>`).join('')}
      ${Array.from({ length: 10 }).map((_, i) => `<line y1="0" x1="${40 + i*34}" y2="320" x2="${40 + i*34}"></line>`).join('')}
    </g>
    <polygon class="main-polygon" points="${data.polygon}" fill="url(#fillGradient)" stroke="${shape.color}"></polygon>
    ${toggleDiagonalsEl.checked ? data.diagonals.map((line) => `<line class="diag-line" x1="${line[0].split(',')[0]}" y1="${line[0].split(',')[1]}" x2="${line[1].split(',')[0]}" y2="${line[1].split(',')[1]}"></line>`).join('') : ''}
    ${toggleSymmetryEl.checked ? data.symmetryLines.map((line) => `<line class="symmetry-line" x1="${line[0].split(',')[0]}" y1="${line[0].split(',')[1]}" x2="${line[1].split(',')[0]}" y2="${line[1].split(',')[1]}"></line>`).join('') : ''}
    ${(data.heightGuide || []).map((line) => `<g><line class="height-line" x1="${line[0].split(',')[0]}" y1="${line[0].split(',')[1]}" x2="${line[1].split(',')[0]}" y2="${line[1].split(',')[1]}"></line><text class="helper-label" x="${Number(line[0].split(',')[0]) + 8}" y="${(Number(line[0].split(',')[1]) + Number(line[1].split(',')[1]))/2}">${line[2]}</text></g>`).join('')}
    ${toggleAnglesEl.checked ? data.angleLabels.map(([position, text]) => `<text class="angle-label" x="${position.split(',')[0]}" y="${position.split(',')[1]}">${text}</text>`).join('') : ''}
    ${data.sideLabels.map(([position, text]) => `<text class="side-label" x="${position.split(',')[0]}" y="${position.split(',')[1]}">${text}</text>`).join('')}
  `;

  areaValueEl.textContent = `${trimNumber(data.area)} square units`;
  perimeterValueEl.textContent = `${trimNumber(data.perimeter)} units`;
  parallelValueEl.textContent = shape.parallel;
  symmetryValueEl.textContent = shape.symmetry;
  shapeExplanationEl.textContent = shape.explanation;
  hintCardEl.innerHTML = `
    <strong>Hint:</strong> ${shape.name} area idea: <span>${shape.areaText}</span><br>
    <span class="tiny-note">Dimensions shown: ${data.dims.join(' · ')}</span>
  `;
}

function trimNumber(value) {
  return Number.isInteger(value) ? value : value.toFixed(1).replace(/\.0$/, '');
}

function renderCompareTable() {
  compareBodyEl.innerHTML = shapeOrder.map((key) => {
    const shape = shapes[key];
    return `
      <tr>
        <td>${shape.name}</td>
        <td>${shape.properties.parallel ? 'Yes' : key === 'trapezoid' ? 'No, just 1 pair' : 'No'}</td>
        <td>${shape.properties.equalSides ? 'Yes' : key === 'kite' ? '2 adjacent pairs' : 'No'}</td>
        <td>${shape.properties.rightAngles ? 'Yes' : 'No'}</td>
        <td>${shape.properties.formula}</td>
      </tr>
    `;
  }).join('');
}

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function nextChallenge() {
  const choice = challengeDeck[Math.floor(Math.random() * challengeDeck.length)];
  state.challenge = choice;
  state.challengeSolved = false;
  state.hintShown = false;
  clueListEl.innerHTML = choice.clues.map((clue) => `<li>${clue}</li>`).join('');
  challengeFeedbackEl.className = 'challenge-feedback';
  challengeFeedbackEl.textContent = 'Pick the shape that matches the clues.';
  challengeOptionsEl.innerHTML = shuffle(shapeOrder).map((key) => `<button class="option-btn" data-answer="${key}">${shapes[key].name}</button>`).join('');
  challengeOptionsEl.querySelectorAll('.option-btn').forEach((button) => {
    button.addEventListener('click', () => evaluateChallenge(button.dataset.answer));
  });
}

function evaluateChallenge(answer) {
  if (state.challengeSolved) return;
  state.scoreTotal += 1;
  const correct = answer === state.challenge.answer;
  if (correct) state.scoreCorrect += 1;
  state.challengeSolved = true;
  scoreChipEl.textContent = `Score: ${state.scoreCorrect} / ${state.scoreTotal}`;
  challengeFeedbackEl.className = `challenge-feedback ${correct ? 'success' : 'error'}`;
  const shape = shapes[state.challenge.answer];
  challengeFeedbackEl.innerHTML = correct
    ? `✅ Correct. It is a <strong>${shape.name}</strong>. ${shape.explanation}`
    : `❌ Not quite. The answer was <strong>${shape.name}</strong>. ${shape.explanation}`;

  challengeOptionsEl.querySelectorAll('.option-btn').forEach((button) => {
    const isCorrect = button.dataset.answer === state.challenge.answer;
    button.disabled = true;
    if (isCorrect) button.classList.add('correct');
    if (!correct && button.dataset.answer === answer) button.classList.add('wrong');
  });
}

function renderExplorer() {
  renderSelector();
  renderControls();
  renderDiagram();
}

hintButtonEl.addEventListener('click', () => {
  if (!state.challenge) return;
  challengeFeedbackEl.className = 'challenge-feedback hint';
  challengeFeedbackEl.innerHTML = `💡 Hint: ${state.challenge.hint}`;
});

nextButtonEl.addEventListener('click', nextChallenge);
[toggleDiagonalsEl, toggleSymmetryEl, toggleAnglesEl].forEach((toggle) => {
  toggle.addEventListener('change', renderDiagram);
});

setupInitialValues();
renderShapeCards();
renderCompareTable();
renderExplorer();
nextChallenge();
