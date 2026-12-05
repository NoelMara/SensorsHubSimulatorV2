// USB Web Serial bridge for controlling a real ESP32 from SensorsHub.
var physicalBridge = { port: null, reader: null, buffer: '', connected: false, ready: false, busy: false };
physicalBridge.ledOn = false;
physicalBridge.brightness = 255;
physicalBridge.commandQueue = [];
physicalBridge.commandPump = null;
physicalBridge.commandTimer = null;
physicalBridge.handshakeTimer = null;

function openPhysicalPanel() {
  var panel = document.getElementById('physical-control-panel');
  if (panel) panel.hidden = false;
}
function togglePhysicalPanel() {
  var panel = document.getElementById('physical-control-panel');
  if (panel) panel.hidden = !panel.hidden;
}
function closePhysicalPanel() {
  var panel = document.getElementById('physical-control-panel');
  if (panel) panel.hidden = true;
}
function updatePhysicalBridgeUI(message) {
  var button = document.getElementById('btn-physical-esp32');
  if (button) {
    button.innerHTML = '<span class="menu-item-icon" aria-hidden="true">' +
      (physicalBridge.connected ? '🔌' : '🔗') + '</span><span>' +
      (physicalBridge.connected ? 'Disconnect ESP32' : 'Connect ESP32') + '</span>';
    button.setAttribute('aria-pressed', physicalBridge.connected ? 'true' : 'false');
  }
  var status = document.getElementById('physical-status');
  if (status) status.textContent = message || (physicalBridge.connected ? 'Connected by USB' : 'Not connected');
  var connect = document.getElementById('physical-connect');
  if (connect) connect.textContent = physicalBridge.connected ? 'Disconnect ESP32' : 'Connect ESP32';
  ['physical-led-on', 'physical-led-off'].forEach(function(id) {
    var led = document.getElementById(id);
    if (led) led.disabled = !physicalBridge.connected || !physicalBridge.ready;
  });
  var slider = document.getElementById('physical-brightness');
  if (slider) slider.disabled = !physicalBridge.connected || !physicalBridge.ready;
  ['physical-buzzer-beep', 'physical-buzzer-frequency', 'physical-buzzer-duration'].forEach(function(id) {
    var control = document.getElementById(id);
    if (control) control.disabled = !physicalBridge.connected || !physicalBridge.ready;
  });
  if (typeof updateStatus === 'function' && message) updateStatus(message);
}
async function togglePhysicalESP32() {
  if (physicalBridge.busy) return;
  if (!('serial' in navigator)) return updatePhysicalBridgeUI('Web Serial needs Chrome or Edge');
  if (physicalBridge.connected) return disconnectPhysicalESP32();
  physicalBridge.busy = true;
  try {
    physicalBridge.port = await navigator.serial.requestPort();
    await physicalBridge.port.open({ baudRate: 115200 });
    physicalBridge.connected = true;
    physicalBridge.ready = false;
    physicalBridge.buffer = '';
    updatePhysicalBridgeUI('USB connected; checking SensorsHub code...');
    readPhysicalESP32();
    sendPhysicalCommand('PING');
    physicalBridge.handshakeTimer = setTimeout(function() {
      if (physicalBridge.connected && !physicalBridge.ready) updatePhysicalBridgeUI('USB connected, SensorsHub code not detected');
    }, 2000);
  } catch (error) {
    physicalBridge.connected = false;
    if (physicalBridge.port) {
      try { await physicalBridge.port.close(); } catch (_) {}
    }
    physicalBridge.port = null;
    if (error && error.name !== 'NotFoundError') updatePhysicalBridgeUI('ESP32 connection failed');
  } finally {
    physicalBridge.busy = false;
  }
}
async function setPhysicalLED(on) {
  physicalBridge.ledOn = !!on;
  if (physicalBridge.ledOn && physicalBridge.brightness === 0) {
    physicalBridge.brightness = 255;
    var slider = document.getElementById('physical-brightness');
    var output = document.getElementById('physical-brightness-value');
    if (slider) slider.value = '255';
    if (output) output.value = '100%';
  }
  await sendPhysicalCommand('LED_PWM ' + (physicalBridge.ledOn ? physicalBridge.brightness : 0));
  updatePhysicalBridgeUI('LED ' + (physicalBridge.ledOn ? 'on' : 'off'));
}
async function setPhysicalBrightness(value) {
  physicalBridge.brightness = Number(value);
  var output = document.getElementById('physical-brightness-value');
  if (output) output.value = Math.round(physicalBridge.brightness / 255 * 100) + '%';
  if (physicalBridge.connected) await sendPhysicalCommand('LED_PWM ' + physicalBridge.brightness);
}
async function beepPhysicalBuzzer() {
  var frequency = Number(document.getElementById('physical-buzzer-frequency').value);
  var duration = Number(document.getElementById('physical-buzzer-duration').value);
  frequency = Math.max(100, Math.min(5000, Math.round(frequency || 1000)));
  duration = Math.max(50, Math.min(2000, Math.round(duration || 250)));
  await sendPhysicalCommand('BUZZER ' + frequency + ' ' + duration);
  updatePhysicalBridgeUI('Buzzer ' + frequency + ' Hz for ' + duration + ' ms');
}
async function readPhysicalESP32() {
  if (!physicalBridge.port || !physicalBridge.port.readable) return;
  physicalBridge.reader = physicalBridge.port.readable.getReader();
  var decoder = new TextDecoder();
  try {
    while (physicalBridge.connected) {
      var result = await physicalBridge.reader.read();
      if (result.done) break;
      physicalBridge.buffer += decoder.decode(result.value, { stream: true });
      var lines = physicalBridge.buffer.split(/\r?\n/);
      physicalBridge.buffer = lines.pop() || '';
      lines.forEach(function(line) {
        var cleanLine = line.trim();
        if (!cleanLine) return;
        if (cleanLine === 'PONG') {
          physicalBridge.ready = true;
          if (physicalBridge.handshakeTimer) clearTimeout(physicalBridge.handshakeTimer);
          physicalBridge.handshakeTimer = null;
          updatePhysicalBridgeUI('SensorsHub code detected — controls ready');
        }
        serialWrite('[ESP32] ' + cleanLine, true);
      });
    }
  } catch (error) {
    if (physicalBridge.connected) {
      physicalBridge.connected = false;
      updatePhysicalBridgeUI('ESP32 USB disconnected');
    }
  } finally {
    if (physicalBridge.reader) physicalBridge.reader.releaseLock();
    physicalBridge.reader = null;
    if (!physicalBridge.connected) {
      if (physicalBridge.port) {
        try { await physicalBridge.port.close(); } catch (_) {}
      }
      physicalBridge.port = null;
    }
  }
}
function pumpPhysicalCommands() {
  if (physicalBridge.commandPump) return physicalBridge.commandPump;
  physicalBridge.commandPump = (async function() {
    while (physicalBridge.connected && physicalBridge.commandQueue.length) {
      var item = physicalBridge.commandQueue.shift();
      physicalBridge.busy = true;
      var writer = null;
      try {
        writer = physicalBridge.port.writable.getWriter();
        await writer.write(new TextEncoder().encode(item.command + '\n'));
        serialWrite('[USB] ' + item.command, true);
        item.resolve(true);
      } catch (error) {
        item.resolve(false);
        physicalBridge.connected = false;
        updatePhysicalBridgeUI('ESP32 USB disconnected');
      } finally {
        if (writer) writer.releaseLock();
        physicalBridge.busy = false;
      }
    }
    while (physicalBridge.commandQueue.length) physicalBridge.commandQueue.shift().resolve(false);
    physicalBridge.commandPump = null;
  })();
  return physicalBridge.commandPump;
}
function sendPhysicalCommand(command) {
  if (!physicalBridge.connected || !physicalBridge.port || !physicalBridge.port.writable) {
    updatePhysicalBridgeUI('Connect ESP32 first');
    return Promise.resolve(false);
  }
  return new Promise(function(resolve) {
    if (/^LED_PWM\s/.test(command)) {
      var pending = physicalBridge.commandQueue.find(function(item) { return /^LED_PWM\s/.test(item.command); });
      if (pending) {
        pending.command = command;
        pending.resolve(true);
      } else {
        physicalBridge.commandQueue.push({ command: command, resolve: resolve });
      }
    } else {
      physicalBridge.commandQueue.push({ command: command, resolve: resolve });
    }
    if (/^LED_PWM\s/.test(command)) {
      if (physicalBridge.commandTimer) clearTimeout(physicalBridge.commandTimer);
      physicalBridge.commandTimer = setTimeout(function() {
        physicalBridge.commandTimer = null;
        pumpPhysicalCommands();
      }, 120);
    } else {
      pumpPhysicalCommands();
    }
  });
}
function clearPhysicalCommandQueue() {
  if (physicalBridge.commandTimer) {
    clearTimeout(physicalBridge.commandTimer);
    physicalBridge.commandTimer = null;
  }
  while (physicalBridge.commandQueue.length) physicalBridge.commandQueue.shift().resolve(false);
}
async function disconnectPhysicalESP32() {
  if (physicalBridge.busy) return;
  physicalBridge.connected = false;
  physicalBridge.ready = false;
  physicalBridge.buffer = '';
  clearPhysicalCommandQueue();
  if (physicalBridge.handshakeTimer) clearTimeout(physicalBridge.handshakeTimer);
  physicalBridge.handshakeTimer = null;
  if (physicalBridge.reader) {
    try { await physicalBridge.reader.cancel(); } catch (_) {}
  }
  if (physicalBridge.port) {
    try { await physicalBridge.port.close(); } catch (_) {}
  }
  physicalBridge.reader = null;
  physicalBridge.port = null;
  updatePhysicalBridgeUI('ESP32 USB disconnected');
}
async function handleUnexpectedPhysicalDisconnect(event) {
  if (!physicalBridge.port || (event && event.port && event.port !== physicalBridge.port)) return;
  physicalBridge.connected = false;
  physicalBridge.ready = false;
  physicalBridge.buffer = '';
  clearPhysicalCommandQueue();
  if (physicalBridge.handshakeTimer) clearTimeout(physicalBridge.handshakeTimer);
  physicalBridge.handshakeTimer = null;
  if (physicalBridge.reader) {
    try { await physicalBridge.reader.cancel(); } catch (_) {}
  }
  if (physicalBridge.port) {
    try { await physicalBridge.port.close(); } catch (_) {}
  }
  physicalBridge.reader = null;
  physicalBridge.port = null;
  physicalBridge.busy = false;
  updatePhysicalBridgeUI('ESP32 USB disconnected');
}
document.addEventListener('DOMContentLoaded', function() {
  if (navigator.serial && navigator.serial.addEventListener) {
    navigator.serial.addEventListener('disconnect', handleUnexpectedPhysicalDisconnect);
  }
  updatePhysicalBridgeUI('');
});
