// Validate DFA. Return 1 if valid, 0 otherwise.
// Print examples of both valid and invalid cases.
// Run with: node ValidateDFA.js

const ALPHABET = ['a', 'b'];

function validateDFA(dfa) {
  // 1. Check if numStates is positive, finite, nonempty
  if (!Number.isInteger(dfa.numStates) || dfa.numStates <= 0) {
    // If not, DFA is invalid
    return 0;
  }
  const n = dfa.numStates;

  // 2. Check alphabet is ['a','b']
  if (!Array.isArray(dfa.alphabet)) return 0;
  if (dfa.alphabet.length !== ALPHABET.length) return 0;
  for (let i = 0; i < ALPHABET.length; i++) {
    if (dfa.alphabet[i] !== ALPHABET[i]) return 0;
  }

  // 3. Check startState in range
  if (!Number.isInteger(dfa.startState)) return 0;
  if (dfa.startState < 0 || dfa.startState >= n) return 0;

  // 4. Check acceptingStates are in Q, and no duplicates
  if (!Array.isArray(dfa.acceptingStates)) return 0;

  // seenAccepting ensures no dupes
  const seenAccepting = new Set();
  for (const q of dfa.acceptingStates) {
    if (!Number.isInteger(q)) return 0;
    if (q < 0 || q >= n) return 0;
    if (seenAccepting.has(q)) return 0; // no duplicates
    seenAccepting.add(q);
  }

  // 5. Check transitions: correct shape, total function δ: Q × Σ → Q
  if (!Array.isArray(dfa.transitions)) return 0;
  if (dfa.transitions.length !== n) return 0;

  for (let q = 0; q < n; q++) {
    const row = dfa.transitions[q];
    if (typeof row !== 'object' || row === null) {
      return 0;
    }

    // For each symbol in ALPHABET, there must be exactly one next state
    for (const sym of ALPHABET) {
      if (!(sym in row)) {
        // missing transition on this symbol
        return 0;
      }
      const next = row[sym];
      if (!Number.isInteger(next)) return 0;
      if (next < 0 || next >= n) {
        // next state must be in Q
        return 0;
      }
    }
  }

  // If we passed all checks, DFA is valid
  return 1;
}


function printDFA(label, dfa) {
  console.log(label);
  console.log(`  numStates: ${dfa.numStates}`);
  console.log(`  alphabet: { ${dfa.alphabet.join(', ')} }`);
  console.log(`  startState: q${dfa.startState}`);

  const accepting = dfa.acceptingStates.map(q => `q${q}`);
  console.log(`  acceptingStates: { ${accepting.join(', ')} }`);

  console.log('  transitions:');
  for (let q = 0; q < dfa.numStates; q++) {
    const row = dfa.transitions[q];
    console.log(
      `    from q${q}:  a → q${row.a},  b → q${row.b}`
    );
  }

  const valid = validateDFA(dfa);
  console.log(`  VALID? ${valid}`);
  console.log('--------------------------------------------------');
}

const dfaValid1 = {
  numStates: 2,
  alphabet: ['a', 'b'],
  startState: 0,
  acceptingStates: [1],
  transitions: [
    { a: 1, b: 0 }, 
    { a: 1, b: 0 }  
  ]
};

// Example 2: INVALID DFA (missing transition on 'b' from q1)
const dfaInvalidMissingTransition = {
  numStates: 2,
  alphabet: ['a', 'b'],
  startState: 0,
  acceptingStates: [1],
  transitions: [
    { a: 1, b: 0 }, 
    { a: 1 }        
  ]
};

// Example 3: INVALID DFA (start state out of range)
const dfaInvalidStartState = {
  numStates: 2,
  alphabet: ['a', 'b'],
  startState: 2,          // invalid, must be 0 or 1
  acceptingStates: [1],
  transitions: [
    { a: 1, b: 0 },
    { a: 1, b: 0 }
  ]
};

// Example 4: INVALID DFA (accepting state index out of range)
const dfaInvalidAccepting = {
  numStates: 2,
  alphabet: ['a', 'b'],
  startState: 0,
  acceptingStates: [2],   // invalid, must be 0 or 1
  transitions: [
    { a: 1, b: 0 },
    { a: 1, b: 0 }
  ]
};

// Example 5: VALID DFA
const dfaValid2 = {
  numStates: 3,
  alphabet: ['a', 'b'],
  startState: 1,
  acceptingStates: [0, 1, 2],
  transitions: [
    { a: 1, b: 2 }, 
    { a: 1, b: 1 }, 
    { a: 0, b: 2 }  
  ]
};

printDFA('Example 1: VALID DFA', dfaValid1);
printDFA('Example 2: INVALID (missing transition)', dfaInvalidMissingTransition);
printDFA('Example 3: INVALID (start state out of range)', dfaInvalidStartState);
printDFA('Example 4: INVALID (accepting state out of range)', dfaInvalidAccepting);
printDFA('Example 5: VALID DFA', dfaValid2);
