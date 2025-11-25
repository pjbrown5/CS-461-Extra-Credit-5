// Enumerate DFAs over alphabet {a, b} and print the first 20.
// Run with: node EnumerateDFAs.js

function decodeTransitions(n, code) {
  // There are 2*n transitions (each state * 2 symbols),
  // each transition chooses a next state in {0, ..., n-1}.
  // We encode that as a base-n number of length 2n.
  const totalEntries = 2 * n;
  // Hold transition(q, symbol) as digits
  const entries = new Array(totalEntries);

  let x = code;
  for (let i = 0; i < totalEntries; i++) {
    entries[i] = x % n;
    x = Math.floor(x / n);
  }

  // Build a more readable transition table:
  // delta[state][symbolIndex]
  const delta = [];
  for (let q = 0; q < n; q++) {
    delta[q] = [];
    // for 'a'
    delta[q][0] = entries[2 * q];     
    // for 'b'
    delta[q][1] = entries[2 * q + 1]; 
  }

  return delta;
}

// finalMask = accepting set
function printDFA(index, n, startState, finalMask, delta) {
  console.log(`DFA #${index}`);
  console.log(`Number of states: ${n}`);

  // List of States
  const states = [];
  for (let q = 0; q < n; q++) {
    states.push(`q${q}`);
  }
  console.log(`States: { ${states.join(', ')} }`);

  // Start state
  console.log(`Start state: q${startState}`);

  // Accepting states from bitmask
  // Encodes accepting set by n-bit binary number
  const accepting = [];
  for (let q = 0; q < n; q++) {
    // If the q-bit of finalMask is 1, the if is true -> q is an accepting state
    if (finalMask & (1 << q)) {
      accepting.push(`q${q}`);
    }
  }
  console.log(
    `Accepting states: { ${accepting.length > 0 ? accepting.join(', ') : ''} }`
  );

  // Transition table
  console.log('Transitions (on a, b):');
  for (let q = 0; q < n; q++) {
    const toA = delta[q][0];
    const toB = delta[q][1];
    console.log(
      `  from q${q}:  a → q${toA},  b → q${toB}`
    );
  }

  console.log('--------------------------------------------------');
}

function enumerateDFAs(maxToPrint) {
  let printed = 0;

  // Increase number of states n = 1, 2, 3, ...
  for (let n = 1; ; n++) {
    const numTransitionsConfigs = Math.pow(n, 2 * n); // n^(2n)
    const numFinalMasks = 1 << n;                    // 2^n

    // Loop over startStates, accepting sets F, and transition configurations
    for (let startState = 0; startState < n; startState++) {
      for (let finalMask = 0; finalMask < numFinalMasks; finalMask++) {
        for (let tCode = 0; tCode < numTransitionsConfigs; tCode++) {

          const delta = decodeTransitions(n, tCode);

          printed++;
          printDFA(printed, n, startState, finalMask, delta);

          if (printed >= maxToPrint) {
            return; 
          }
        }
      }
    }
  }
}

// Enumerate and print the first 20 DFAs over alphabet {a, b}
enumerateDFAs(20);
