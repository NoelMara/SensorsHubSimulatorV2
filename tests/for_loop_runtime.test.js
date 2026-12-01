const fs = require('fs');
const vm = require('vm');
const assert = require('assert');

const source = fs.readFileSync('simulator.js', 'utf8');
const context = {
  console,
  window: {},
  document: {
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => []
  },
  setTimeout,
  clearTimeout,
  Date,
  Math
};
vm.createContext(context);
vm.runInContext(source, context);

// Exercise the real handleForBlock continuation state while controlling the
// body executor so this test is deterministic and does not depend on the UI.
vm.runInContext(`
  variables = {};
  output = [];
  this.readSample = () => variables.sample;
  this.pushOutput = value => output.push(value);
`, context);

context.collectStructuredBlockBody = () => ({
  bodyLines: ['sample output', 'delay(500)'],
  bodyIndices: [1, 2],
  nextIdx: 4
});

let delayNow = false;
context.executeStructuredLinesFrom = function(lines, phase, startIdx) {
  const sample = context.readSample();
  if (startIdx === 0) {
    context.pushOutput('Sample ' + (sample + 1));
    return { nextIdx: 1 };
  }
  if (startIdx === 1) {
    context.pushOutput('No motion');
    delayNow = true;
    return { nextIdx: 2, delayed: true };
  }
  return { nextIdx: lines.length };
};

context.isDelayActive = false;
context.delayAdvance = 1;
context.delayPhase = 'loop';
context.runtimeForFrames = {};
context.forExecutionStopped = false;

for (let step = 0; step < 20; step++) {
  delayNow = false;
  context.isDelayActive = false;
  const consumed = context.handleForBlock(0, ['for (int sample = 0; sample < 3; sample++) {', '}', 'after'], 'loop', 'root', [0, 1, 2]);
  if (delayNow) context.isDelayActive = true;
  if (consumed > 0) break;
  context.isDelayActive = false;
}

assert.deepStrictEqual(JSON.parse(JSON.stringify(vm.runInContext('output', context))), [
  'Sample 1', 'No motion',
  'Sample 2', 'No motion',
  'Sample 3', 'No motion'
]);
console.log('For-loop runtime test passed.');
