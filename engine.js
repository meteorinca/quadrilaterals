function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const MODE_CONFIG = {
  parallel: {
    title: 'Parallel Sides',
    icon: '↔️',
    next: 'isosceles',
    hints: `
      <div class="step"><div><span class="step-number">1</span> <strong>Parallelogram Rule</strong></div>
        <div class="example">Opposite angles in a parallelogram are equal. Adjacent angles are supplementary, so they add to <strong>180°</strong>.</div></div>
      <div class="step"><div><span class="step-number">2</span> <strong>Supplementary Angles</strong></div>
        <div class="example">If two adjacent angles in a parallelogram are shown as 48° and x, then <strong>48° + x = 180°</strong>.</div></div>
      <div class="step"><div><span class="step-number">3</span> <strong>Solve for x</strong></div>
        <div class="example">Subtract the known angle from 180°.</div></div>`,
    reference: [
      { title: 'Parallelogram', formula: 'Adjacent angles sum to 180°', example: '48° + x = 180°' },
      { title: 'Parallelogram', formula: 'Opposite angles are equal', example: 'x = 112°' },
      { title: 'Rectangle / Square', formula: 'Every angle is 90°', example: 'x = 90°' }
    ]
  },
  isosceles: {
    title: 'Trapezoids',
    icon: '🪜',
    next: 'cyclic',
    hints: `
      <div class="step"><div><span class="step-number">1</span> <strong>Same Base Angles</strong></div>
        <div class="example">In an <strong>isosceles trapezoid</strong>, base angles on the same base are equal.</div></div>
      <div class="step"><div><span class="step-number">2</span> <strong>Consecutive Interior Angles</strong></div>
        <div class="example">Angles between parallel bases on the same leg add to <strong>180°</strong>.</div></div>
      <div class="step"><div><span class="step-number">3</span> <strong>Pick the Right Rule</strong></div>
        <div class="example">Decide whether x matches an equal base angle or forms a supplementary pair.</div></div>`,
    reference: [
      { title: 'Isosceles Trapezoid', formula: 'Top base angles are equal', example: 'x = 66°' },
      { title: 'Isosceles Trapezoid', formula: 'Bottom base angles are equal', example: 'x = 114°' },
      { title: 'Any Trapezoid', formula: 'Angles on one leg sum to 180°', example: 'x = 180° - 72°' }
    ]
  },
  cyclic: {
    title: 'Cyclic Quadrilaterals',
    icon: '⭕',
    next: 'interior',
    hints: `
      <div class="step"><div><span class="step-number">1</span> <strong>Cyclic Rule</strong></div>
        <div class="example">If all four vertices lie on a circle, opposite angles are supplementary.</div></div>
      <div class="step"><div><span class="step-number">2</span> <strong>Set Up</strong></div>
        <div class="example">If one opposite angle is 97° and the other is x, then <strong>97° + x = 180°</strong>.</div></div>
      <div class="step"><div><span class="step-number">3</span> <strong>Solve</strong></div>
        <div class="example">Subtract the known angle from 180°.</div></div>`,
    reference: [
      { title: 'Cyclic Quad', formula: 'Opposite angles sum to 180°', example: 'x = 180° - 97°' },
      { title: 'Opposite Pair', formula: 'A + C = 180°', example: 'x + 83° = 180°' },
      { title: 'Other Opposite Pair', formula: 'B + D = 180°', example: 'x + 104° = 180°' }
    ]
  },
  interior: {
    title: 'Interior Sum',
    icon: '🔺',
    next: 'parallel',
    hints: `
      <div class="step"><div><span class="step-number">1</span> <strong>Quadrilateral Sum</strong></div>
        <div class="example">The interior angles of any quadrilateral add to <strong>360°</strong>.</div></div>
      <div class="step"><div><span class="step-number">2</span> <strong>Add Known Angles</strong></div>
        <div class="example">If three angles are given, add them first.</div></div>
      <div class="step"><div><span class="step-number">3</span> <strong>Subtract from 360°</strong></div>
        <div class="example">x = 360° − (sum of known angles).</div></div>`,
    reference: [
      { title: 'Any Quadrilateral', formula: 'A + B + C + D = 360°', example: 'x = 360° - (82° + 96° + 71°)' },
      { title: 'Missing Angle', formula: 'Add known, then subtract', example: 'x = 111°' },
      { title: 'Check', formula: 'All four must total 360°', example: '82 + 96 + 71 + 111 = 360' }
    ]
  }
};

function generateProblem(mode, difficulty) {
  switch (mode) {
    case 'parallel': return generateParallelProblem(difficulty);
    case 'isosceles': return generateTrapezoidProblem(difficulty);
    case 'cyclic': return generateCyclicProblem(difficulty);
    case 'interior': return generateInteriorProblem(difficulty);
  }
}

function evenAngle(min, max) {
  return randInt(Math.ceil(min / 2), Math.floor(max / 2)) * 2;
}

function buildHintSteps(lines) {
  return lines.map((line, idx) => `
    <div class="step"><div><span class="step-number">${idx + 1}</span> <strong>${line.title}</strong></div>
      <div class="example">${line.text}</div></div>`).join('');
}

function generateParallelProblem(difficulty) {
  const shapeType = difficulty === 'easy' ? 'rectangle' : (difficulty === 'hard' ? ['parallelogram', 'rhombus', 'rectangle'][randInt(0, 2)] : ['parallelogram', 'rectangle'][randInt(0, 1)]);

  if (shapeType === 'rectangle') {
    return {
      mode: 'parallel',
      family: 'Rectangle',
      shape: 'rectangle',
      answer: 90,
      question: 'This quadrilateral is a rectangle. What is the value of <strong>x</strong>?',
      hintSteps: buildHintSteps([
        { title: 'Rectangle fact', text: 'A rectangle has four right angles.' },
        { title: 'Use the angle rule', text: 'Each interior angle is <strong>90°</strong>.' },
        { title: 'Answer', text: '<strong>x = 90°</strong>' }
      ])
    };
  }

  const given = difficulty === 'easy' ? evenAngle(40, 70) : difficulty === 'medium' ? evenAngle(42, 118) : evenAngle(28, 132);
  const useOpposite = difficulty === 'hard' ? randInt(0, 1) === 1 : false;
  const answer = useOpposite ? given : 180 - given;
  const relation = useOpposite ? 'opposite' : 'adjacent';

  return {
    mode: 'parallel',
    family: shapeType === 'rhombus' ? 'Rhombus' : 'Parallelogram',
    shape: shapeType,
    given,
    relation,
    answer,
    question: `This quadrilateral is a <strong>${shapeType === 'rhombus' ? 'rhombus' : 'parallelogram'}</strong>. What is the value of the angle marked with <strong>x</strong>?`,
    hintSteps: buildHintSteps(useOpposite ? [
      { title: `${shapeType === 'rhombus' ? 'Rhombus' : 'Parallelogram'} fact`, text: `Opposite angles of a ${shapeType === 'rhombus' ? 'rhombus' : 'parallelogram'} are equal.` },
      { title: 'Use equality', text: `The opposite angle is <strong>${given}°</strong>, so <strong>x = ${given}°</strong>.` },
      { title: 'Answer', text: `<strong>x = ${answer}°</strong>` }
    ] : [
      { title: `${shapeType === 'rhombus' ? 'Rhombus' : 'Parallelogram'} fact`, text: `Adjacent angles of a ${shapeType === 'rhombus' ? 'rhombus' : 'parallelogram'} are supplementary.` },
      { title: 'Set up equation', text: `<strong>${given}° + x = 180°</strong>` },
      { title: 'Subtract', text: `<strong>x = 180° - ${given}°</strong>` },
      { title: 'Answer', text: `<strong>x = ${answer}°</strong>` }
    ])
  };
}

function generateTrapezoidProblem(difficulty) {
  const given = difficulty === 'easy' ? evenAngle(50, 80) : difficulty === 'medium' ? evenAngle(44, 118) : evenAngle(34, 128);
  const kind = difficulty === 'easy' ? 'equal' : (randInt(0, 1) === 0 ? 'equal' : 'supplementary');
  const answer = kind === 'equal' ? given : 180 - given;

  return {
    mode: 'isosceles',
    family: 'Isosceles Trapezoid',
    shape: 'trapezoid',
    given,
    trapezoidRelation: kind,
    answer,
    question: 'This quadrilateral is an <strong>isosceles trapezoid</strong>. What is the value of the angle marked with <strong>x</strong>?',
    hintSteps: buildHintSteps(kind === 'equal' ? [
      { title: 'Isosceles trapezoid fact', text: 'Base angles on the same base are equal in an isosceles trapezoid.' },
      { title: 'Use equality', text: `The matching base angle is <strong>${given}°</strong>.` },
      { title: 'Answer', text: `<strong>x = ${answer}°</strong>` }
    ] : [
      { title: 'Parallel sides fact', text: 'Angles on the same leg of a trapezoid are supplementary.' },
      { title: 'Set up equation', text: `<strong>${given}° + x = 180°</strong>` },
      { title: 'Subtract', text: `<strong>x = 180° - ${given}°</strong>` },
      { title: 'Answer', text: `<strong>x = ${answer}°</strong>` }
    ])
  };
}

function generateCyclicProblem(difficulty) {
  const given = difficulty === 'easy' ? evenAngle(60, 100) : difficulty === 'medium' ? evenAngle(40, 130) : evenAngle(26, 146);
  const answer = 180 - given;
  return {
    mode: 'cyclic',
    family: 'Cyclic Quadrilateral',
    shape: 'cyclic',
    given,
    answer,
    question: 'These four vertices lie on a circle. What is the value of the angle marked with <strong>x</strong>?',
    hintSteps: buildHintSteps([
      { title: 'Cyclic quadrilateral fact', text: 'Opposite angles of a cyclic quadrilateral are supplementary.' },
      { title: 'Set up equation', text: `<strong>${given}° + x = 180°</strong>` },
      { title: 'Subtract', text: `<strong>x = 180° - ${given}°</strong>` },
      { title: 'Answer', text: `<strong>x = ${answer}°</strong>` }
    ])
  };
}

function generateInteriorProblem(difficulty) {
  let a, b, c, sum;
  do {
    a = difficulty === 'easy' ? evenAngle(60, 100) : randInt(45, 130);
    b = difficulty === 'easy' ? evenAngle(50, 90) : randInt(40, 125);
    c = difficulty === 'easy' ? evenAngle(40, 80) : randInt(35, 120);
    sum = a + b + c;
  } while (sum >= 330 || sum <= 120);
  const answer = 360 - sum;
  return {
    mode: 'interior',
    family: 'Quadrilateral',
    shape: 'interior',
    angles: [a, b, c],
    answer,
    question: 'Use the interior angle sum of a quadrilateral to find <strong>x</strong>.',
    hintSteps: buildHintSteps([
      { title: 'Quadrilateral fact', text: 'The interior angles of any quadrilateral add to <strong>360°</strong>.' },
      { title: 'Add known angles', text: `<strong>${a}° + ${b}° + ${c}° = ${sum}°</strong>` },
      { title: 'Subtract from 360°', text: `<strong>x = 360° - ${sum}°</strong>` },
      { title: 'Answer', text: `<strong>x = ${answer}°</strong>` }
    ])
  };
}
