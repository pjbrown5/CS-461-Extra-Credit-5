// Convert DFA to TM decider (TM-D).
// Simulate TM-D.
// Show tape configurations of a specific TM-D as it processes a short string.
// Run with: node DFAToTMD.js

const ALPHABET = ['a', 'b'];
const BLANK = '_'; // tape blank symbol (for TM)

function convertDFAtoTM(dfa) {

  const tm = {
    states: new Set(),
    startState: '',
    acceptState: 'q_accept',
    rejectState: 'q_reject',
    transitions: {}
  };

  // Add accept/reject states
  tm.states.add(tm.acceptState);
  tm.states.add(tm.rejectState);

  // Add DFA states as TM states: "q0", "q1", ...
  for (let q = 0; q < dfa.numStates; q++) {
    const name = `q${q}`;
    tm.states.add(name);
  }

  // Start state is DFA startState as "qX"
  tm.startState = `q${dfa.startState}`;

  // Helper to check if DFA state is accepting
  const acceptingSet = new Set(dfa.acceptingStates);

  // For each DFA state q and each input symbol in {a,b}:
  // define TM transitions that mimic DFA.
  for (let q = 0; q < dfa.numStates; q++) {
    const stateName = `q${q}`;
    tm.transitions[stateName] = tm.transitions[stateName] || {};

    const row = dfa.transitions[q];

    for (const sym of ALPHABET) {
      // δ_DFA(q, sym)
      const qNext = row[sym];       
      // TM state       
      const nextStateName = `q${qNext}`;   

      // δ_TM(q, sym) = (qNext, sym, R)
      tm.transitions[stateName][sym] = {
        nextState: nextStateName,
        write: sym, // don't change symbol
        move: 'R'
      };
    }

    // Now add transitions on blank:
    // When we reach blank, decide based on whether q is accepting.
    tm.transitions[stateName][BLANK] = {
      nextState: acceptingSet.has(q) ? tm.acceptState : tm.rejectState,
      write: BLANK,
      move: 'S' // stay put
    };
  }

  // No outgoing transitions for accept/reject (halting states).

  return tm;
}

function simulateTM(tm, input, maxSteps = 100) {
  // Initialize tape: input characters + one blank to the right.
  const tape = input.split('');
  tape.push(BLANK);

  let head = 0;
  let state = tm.startState;
  let step = 0;

  console.log('--- TM Simulation ---');
  console.log(`Input: "${input}"`);
  console.log(`Start state: ${state}`);
  console.log('');

  function printConfiguration() {
    const tapeStr = tape.join('');
    let headLine = '';
    for (let i = 0; i < tape.length; i++) {
      headLine += (i === head ? '^' : ' ');
    }
    console.log(`Step ${step}: state = ${state}`);
    console.log(`  tape: ${tapeStr}`);
    console.log(`        ${headLine}`);
    console.log('');
  }

  // Print initial configuration
  printConfiguration();

  while (step < maxSteps) {
    // Halting condition: if in accept or reject state, stop.
    if (state === tm.acceptState || state === tm.rejectState) {
      console.log(`Machine halted in state: ${state}`);
      console.log(state === tm.acceptState ? 'Result: ACCEPT' : 'Result: REJECT');
      console.log('----------------------------');
      return;
    }

    const currentSymbol = tape[head] ?? BLANK;

    const stateTransitions = tm.transitions[state];
    if (!stateTransitions) {
      console.log(`No transitions defined for state ${state}. Machine halts.`);
      console.log('Result: REJECT (implicit)');
      console.log('----------------------------');
      return;
    }

    const action = stateTransitions[currentSymbol];
    if (!action) {
      console.log(
        `No transition defined for (state=${state}, symbol=${currentSymbol}). Machine halts.`
      );
      console.log('Result: REJECT (implicit)');
      console.log('----------------------------');
      return;
    }

    // Execute δ_TM(state, currentSymbol) = (nextState, write, move)
    tape[head] = action.write;

    if (action.move === 'R') {
      head++;
      if (head >= tape.length) {
        tape.push(BLANK);
      }
    } else if (action.move === 'L') {
      head--;
      if (head < 0) {
        // extend tape to the left with BLANK
        tape.unshift(BLANK);
        head = 0;
      }
    } else {
      // 'S' = stay
    }

    state = action.nextState;
    step++;

    printConfiguration();
  }

  console.log('Max steps exceeded. Aborting simulation.');
  console.log('----------------------------');
}

// Accepts string with even number of As
const dfaEvenAs = {
  numStates: 2,
  alphabet: ['a', 'b'],
  startState: 0,          // q0
  acceptingStates: [0],   // q0 is accepting
  transitions: [
    { a: 1, b: 0 }, // from q0
    { a: 0, b: 1 }  // from q1
  ]
};

// Convert this DFA to an equivalent TM decider
const tmEvenAs = convertDFAtoTM(dfaEvenAs);

simulateTM(tmEvenAs, 'aba', 50);

// Rejecting string "aa" (odd number of a's):
simulateTM(tmEvenAs, 'aaa', 50);
