function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[randInt(0, arr.length - 1)];
}

function evenAngle(min, max) {
  return randInt(Math.ceil(min / 2), Math.floor(max / 2)) * 2;
}

function buildHintSteps(lines) {
  return lines.map((line, idx) => `
    <div class="step"><div><span class="step-number">${idx + 1}</span> <strong>${line.title}</strong></div>
      <div class="example">${line.text}</div></div>`).join('');
}

const MODE_CONFIG = {
  parallel: {
    title: 'Parallel Sides',
    hints: `
      <div class="step"><div><span class="step-number">1</span> <strong>Parallelogram Rule</strong></div><div class="example">Opposite angles are equal. Adjacent angles add to 180°.</div></div>
      <div class="step"><div><span class="step-number">2</span> <strong>Rectangle Rule</strong></div><div class="example">Every interior angle is 90°.</div></div>`,
    reference: [
      { title: 'Parallelogram', formula: 'Adjacent angles sum to 180°', example: '48° + x = 180°' },
      { title: 'Parallelogram', formula: 'Opposite angles are equal', example: 'x = 112°' },
      { title: 'Rectangle', formula: 'Every angle is 90°', example: 'x = 90°' }
    ]
  },
  isosceles: {
    title: 'Trapezoids',
    hints: `
      <div class="step"><div><span class="step-number">1</span> <strong>Same Base Angles</strong></div><div class="example">In an isosceles trapezoid, angles on the same base are equal.</div></div>
      <div class="step"><div><span class="step-number">2</span> <strong>Same Leg</strong></div><div class="example">Angles on the same leg are supplementary because the bases are parallel.</div></div>`,
    reference: [
      { title: 'Isosceles Trapezoid', formula: 'Base angles are equal', example: 'x = 66°' },
      { title: 'Trapezoid', formula: 'Angles on one leg sum to 180°', example: 'x = 180° - 72°' },
      { title: 'Parallel Bases', formula: 'Use supplementary angles', example: '108° + x = 180°' }
    ]
  },
  cyclic: {
    title: 'Cyclic Quadrilaterals',
    hints: `
      <div class="step"><div><span class="step-number">1</span> <strong>Cyclic Rule</strong></div><div class="example">Opposite angles in a cyclic quadrilateral add to 180°.</div></div>`,
    reference: [
      { title: 'Cyclic Quad', formula: 'Opposite angles sum to 180°', example: 'x = 180° - 97°' },
      { title: 'Opposite Pair', formula: 'A + C = 180°', example: 'x + 83° = 180°' },
      { title: 'Other Pair', formula: 'B + D = 180°', example: 'x + 104° = 180°' }
    ]
  },
  interior: {
    title: 'Interior Sum',
    hints: `
      <div class="step"><div><span class="step-number">1</span> <strong>Quadrilateral Sum</strong></div><div class="example">The interior angles of any quadrilateral add to 360°.</div></div>
      <div class="step"><div><span class="step-number">2</span> <strong>Subtract</strong></div><div class="example">Add the known angles, then subtract from 360°.</div></div>`,
    reference: [
      { title: 'Any Quadrilateral', formula: 'A + B + C + D = 360°', example: 'x = 360° - (82° + 96° + 71°)' },
      { title: 'Missing Angle', formula: 'Add known, then subtract', example: 'x = 111°' },
      { title: 'Check', formula: 'All four must total 360°', example: '82 + 96 + 71 + 111 = 360' }
    ]
  },
  analyze: {
    title: 'Analyze Sets',
    hints: `
      <div class="step"><div><span class="step-number">1</span> <strong>Quadrilateral Check</strong></div><div class="example">Any four-sided shape is a quadrilateral.</div></div>
      <div class="step"><div><span class="step-number">2</span> <strong>Rhombus Check</strong></div><div class="example">A rhombus has all four sides equal. The angles do not have to be right angles.</div></div>`,
    reference: [
      { title: 'Quadrilateral', formula: '4 sides', example: 'Yes if the shape has four sides' },
      { title: 'Rhombus', formula: '4 equal sides', example: '8, 8, 8, 8 → yes' },
      { title: 'Not a Rhombus', formula: 'Sides not all equal', example: '4, 6, 5, 3 → no' }
    ]
  },
  oneparallel: {
    title: 'One Pair Parallel',
    hints: `
      <div class="step"><div><span class="step-number">1</span> <strong>One Pair Parallel</strong></div><div class="example">If exactly one pair of opposite sides is parallel, the shape is a trapezoid.</div></div>
      <div class="step"><div><span class="step-number">2</span> <strong>Equal Legs</strong></div><div class="example">If the non-parallel sides match, it is an isosceles trapezoid.</div></div>`,
    reference: [
      { title: 'Trapezoid', formula: 'Exactly 1 pair of opposite sides parallel', example: 'Yes' },
      { title: 'Isosceles Trapezoid', formula: '1 pair parallel + equal legs', example: 'Yes if legs match' },
      { title: 'Not a Parallelogram', formula: 'Only one pair is parallel', example: 'No' }
    ]
  },
  twoparallel: {
    title: 'Two Pairs Parallel',
    hints: `
      <div class="step"><div><span class="step-number">1</span> <strong>Two Pairs Parallel</strong></div><div class="example">That makes the shape a parallelogram.</div></div>
      <div class="step"><div><span class="step-number">2</span> <strong>Extra Clues</strong></div><div class="example">Four equal sides → rhombus. Four right angles → rectangle. Both → square.</div></div>`,
    reference: [
      { title: 'Parallelogram', formula: '2 pairs of opposite sides parallel', example: 'Always yes' },
      { title: 'Rhombus', formula: 'Parallelogram + 4 equal sides', example: 'Yes if all sides match' },
      { title: 'Rectangle / Square', formula: 'Use right-angle clues too', example: '4 right angles → rectangle' }
    ]
  }
};

function generateProblem(mode, difficulty) {
  switch (mode) {
    case 'parallel': return generateParallelProblem(difficulty);
    case 'isosceles': return generateTrapezoidProblem(difficulty);
    case 'cyclic': return generateCyclicProblem(difficulty);
    case 'interior': return generateInteriorProblem(difficulty);
    case 'analyze': return generateAnalyzeProblem(difficulty);
    case 'oneparallel': return generateOneParallelProblem(difficulty);
    case 'twoparallel': return generateTwoParallelProblem(difficulty);
  }
}

function generateParallelProblem(difficulty) {
  const shapeType = difficulty === 'easy' ? 'rectangle' : (difficulty === 'hard' ? pick(['parallelogram', 'rhombus', 'rectangle']) : pick(['parallelogram', 'rectangle']));
  if (shapeType === 'rectangle') {
    return {
      kind: 'angle', mode: 'parallel', family: 'Rectangle', shape: 'rectangle', answer: 90,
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
  return {
    kind: 'angle', mode: 'parallel', family: shapeType === 'rhombus' ? 'Rhombus' : 'Parallelogram', shape: shapeType, given, relation: useOpposite ? 'opposite' : 'adjacent', answer,
    question: `This quadrilateral is a <strong>${shapeType === 'rhombus' ? 'rhombus' : 'parallelogram'}</strong>. What is the value of the angle marked with <strong>x</strong>?`,
    hintSteps: buildHintSteps(useOpposite ? [
      { title: 'Opposite angles', text: 'Opposite angles are equal.' },
      { title: 'Use equality', text: `The opposite angle is <strong>${given}°</strong>.` },
      { title: 'Answer', text: `<strong>x = ${answer}°</strong>` }
    ] : [
      { title: 'Adjacent angles', text: 'Adjacent angles are supplementary.' },
      { title: 'Set up equation', text: `<strong>${given}° + x = 180°</strong>` },
      { title: 'Subtract', text: `<strong>x = 180° - ${given}°</strong>` },
      { title: 'Answer', text: `<strong>x = ${answer}°</strong>` }
    ])
  };
}

function generateTrapezoidProblem(difficulty) {
  const given = difficulty === 'easy' ? evenAngle(50, 80) : difficulty === 'medium' ? evenAngle(44, 118) : evenAngle(34, 128);
  const kind = difficulty === 'easy' ? 'equal' : pick(['equal', 'supplementary']);
  const answer = kind === 'equal' ? given : 180 - given;
  return {
    kind: 'angle', mode: 'isosceles', family: 'Isosceles Trapezoid', shape: 'trapezoid', given, trapezoidRelation: kind, answer,
    question: 'This quadrilateral is an <strong>isosceles trapezoid</strong>. What is the value of the angle marked with <strong>x</strong>?',
    hintSteps: buildHintSteps(kind === 'equal' ? [
      { title: 'Isosceles trapezoid fact', text: 'Base angles on the same base are equal.' },
      { title: 'Use equality', text: `The matching base angle is <strong>${given}°</strong>.` },
      { title: 'Answer', text: `<strong>x = ${answer}°</strong>` }
    ] : [
      { title: 'Parallel sides fact', text: 'Angles on the same leg are supplementary.' },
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
    kind: 'angle', mode: 'cyclic', family: 'Cyclic Quadrilateral', shape: 'cyclic', given, answer,
    question: 'These four vertices lie on a circle. What is the value of the angle marked with <strong>x</strong>?',
    hintSteps: buildHintSteps([
      { title: 'Cyclic quadrilateral fact', text: 'Opposite angles are supplementary.' },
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
    kind: 'angle', mode: 'interior', family: 'Quadrilateral', shape: 'interior', angles: [a, b, c], answer,
    question: 'Use the interior angle sum of a quadrilateral to find <strong>x</strong>.',
    hintSteps: buildHintSteps([
      { title: 'Quadrilateral fact', text: 'The interior angles add to <strong>360°</strong>.' },
      { title: 'Add known angles', text: `<strong>${a}° + ${b}° + ${c}° = ${sum}°</strong>` },
      { title: 'Subtract from 360°', text: `<strong>x = 360° - ${sum}°</strong>` },
      { title: 'Answer', text: `<strong>x = ${answer}°</strong>` }
    ])
  };
}

function generateAnalyzeProblem(difficulty) {
  const set = [];
  const makeGeneral = () => {
    const sides = [randInt(3, 7), randInt(4, 8), randInt(3, 7), randInt(4, 8)];
    if (sides.every(v => v === sides[0])) sides[3] += 1;
    return { shape: 'generalSides', sides, isRhombus: false, isQuadrilateral: true };
  };
  const makeIsoTrap = () => {
    const top = randInt(3, 7), bottom = top + randInt(1, 3), side = randInt(4, 7);
    return { shape: 'isoscelesSides', sides: [top, bottom, side, side], isRhombus: false, isQuadrilateral: true };
  };
  const makeRhombus = () => {
    const s = difficulty === 'easy' ? 8 : randInt(5, 12);
    return { shape: 'rhombusSides', sides: [s, s, s, s], isRhombus: true, isQuadrilateral: true };
  };
  set.push(makeGeneral(), makeIsoTrap(), makeRhombus());
  if (difficulty === 'hard' && randInt(0, 1) === 1) set[randInt(0,2)] = { shape: 'squareSides', sides: [6,6,6,6], isRhombus: true, isQuadrilateral: true };
  return {
    kind: 'analyze', mode: 'analyze', shape: 'analyzeSet', items: set,
    groups: [
      { key: 'rhombuses', label: 'Rhombuses', answers: set.map(item => item.isRhombus ? 'yes' : 'no') },
      { key: 'quadrilaterals', label: 'Quadrilaterals', answers: set.map(item => item.isQuadrilateral ? 'yes' : 'no') }
    ],
    question: 'Classify the shapes. Decide whether each shape belongs to each group.',
    hintSteps: buildHintSteps([
      { title: 'Quadrilateral test', text: 'All shown shapes have four sides, so they are all quadrilaterals.' },
      { title: 'Rhombus test', text: 'Only shapes with four equal sides are rhombuses.' },
      { title: 'Check side labels', text: 'Compare all four side lengths before saying yes.' }
    ])
  };
}

function generateOneParallelProblem(difficulty) {
  const equalLegs = difficulty === 'easy' ? true : pick([true, false]);
  const top = randInt(3, 8), bottom = top + randInt(1, 4);
  const left = randInt(4, 8), right = equalLegs ? left : left + pick([-2,-1,1,2]);
  const correct = ['quadrilateral', 'trapezoid'];
  if (equalLegs) correct.push('isosceles trapezoid');
  return {
    kind: 'types', mode: 'oneparallel', shape: equalLegs ? 'isoTypeTrap' : 'typeTrap', onePairParallel: true, equalLegs,
    labels: { top, bottom, left, right },
    choices: ['quadrilateral', 'trapezoid', 'isosceles trapezoid', 'parallelogram', 'rectangle', 'rhombus', 'square'],
    correct,
    question: 'What kinds of quadrilateral is the shape shown? The matching arrow labels indicate that one pair of opposite sides is parallel.',
    hintSteps: buildHintSteps([
      { title: 'Parallel clue', text: 'Exactly one pair of opposite sides is parallel, so the shape is a trapezoid.' },
      { title: 'Check the legs', text: equalLegs ? 'The non-parallel sides are equal, so it is also an isosceles trapezoid.' : 'The non-parallel sides are not equal, so it is not an isosceles trapezoid.' },
      { title: 'Broad category', text: 'Any four-sided shape is also a quadrilateral.' }
    ])
  };
}

function generateTwoParallelProblem(difficulty) {
  const variant = difficulty === 'easy' ? pick(['parallelogram','rhombus']) : pick(['parallelogram','rhombus','rectangle','square']);
  const correct = ['quadrilateral', 'parallelogram'];
  if (variant === 'rhombus' || variant === 'square') correct.push('rhombus');
  if (variant === 'rectangle' || variant === 'square') correct.push('rectangle');
  if (variant === 'square') correct.push('square');
  return {
    kind: 'types', mode: 'twoparallel', shape: variant === 'parallelogram' ? 'typeParallelogram' : variant === 'rhombus' ? 'typeRhombus' : variant === 'rectangle' ? 'typeRectangle' : 'typeSquare',
    variant,
    choices: ['quadrilateral', 'parallelogram', 'rhombus', 'rectangle', 'square', 'trapezoid'],
    correct,
    question: 'What kinds of quadrilateral is the shape shown? The matching arrow labels indicate that two pairs of opposite sides are parallel.',
    hintSteps: buildHintSteps([
      { title: 'Parallel clue', text: 'Two pairs of opposite sides parallel means the shape is a parallelogram.' },
      { title: 'Extra side/angle clue', text: variant === 'rhombus' ? 'All four sides are equal, so it is also a rhombus.' : variant === 'rectangle' ? 'All four angles are right angles, so it is also a rectangle.' : variant === 'square' ? 'All four sides are equal and all four angles are right angles, so it is a square, rectangle, rhombus, and parallelogram.' : 'No extra equal-side or right-angle clue is shown.' },
      { title: 'Broad category', text: 'Every one of these is also a quadrilateral.' }
    ])
  };
}
