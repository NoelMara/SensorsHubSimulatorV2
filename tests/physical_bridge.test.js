const assert = require('assert');
const fs = require('fs');
const vm = require('vm');

const source = fs.readFileSync('device-bridge/physicalBridge.js', 'utf8');
const messages = [];
const elements = {};
let cancelReader;

function element(id) {
  if (!elements[id]) {
    elements[id] = {
      hidden: false,
      disabled: false,
      textContent: '',
      value: '',
      setAttribute() {},
      parentNode: { insertBefore() {} }
    };
  }
  return elements[id];
}

const writer = {
  writes: [],
  async write(value) { this.writes.push(Buffer.from(value).toString('utf8')); },
  releaseLock() {}
};

const reader = {
  async read() {
    await new Promise(resolve => { cancelReader = resolve; });
    return { done: true, value: undefined };
  },
  async cancel() {
    if (cancelReader) cancelReader();
  },
  releaseLock() {}
};

const port = {
  readable: { getReader: () => reader },
  writable: { getWriter: () => writer },
  async open() { this.opened = true; },
  async close() { this.closed = true; }
};

const context = {
  console,
  TextEncoder,
  TextDecoder,
  setTimeout,
  clearTimeout,
  navigator: { serial: { async requestPort() { return port; } } },
  document: {
    getElementById: element,
    querySelector() { return { parentNode: { insertBefore() {} } }; },
    addEventListener(event, callback) { if (event === 'DOMContentLoaded') callback(); }
  },
  serialWrite(message) { messages.push(String(message)); },
  updateStatus() {}
};

vm.runInNewContext(source, context, { filename: 'physicalBridge.js' });

(async () => {
  await context.togglePhysicalESP32();
  assert.strictEqual(context.physicalBridge.connected, true, 'bridge did not connect');
  assert.strictEqual(port.opened, true, 'port was not opened');

  await context.setPhysicalLED(true);
  await context.setPhysicalBrightness(128);
  assert.deepStrictEqual(writer.writes, ['PING\n', 'LED_PWM 255\n', 'LED_PWM 128\n']);

  await context.disconnectPhysicalESP32();
  assert.strictEqual(context.physicalBridge.connected, false, 'bridge did not disconnect');
  assert.strictEqual(context.physicalBridge.port, null, 'dropped port was not cleared');
  assert.strictEqual(port.closed, true, 'port was not closed');

  console.log('Physical bridge mock tests passed.');
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
