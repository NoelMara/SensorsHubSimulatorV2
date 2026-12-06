// USB Web Serial bridge for controlling a real ESP32 from SensorsHub.
var physicalBridge = { port: null, reader: null, buffer: '', connected: false, ready: false, busy: false, buttonPinMismatch: false, buttonPin: null, pinCheckTimer: null, lastPinMessage: '', capabilityPins: {}, capabilityMismatch: {} };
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
  var actionStatus = document.getElementById('physical-action-status');
  var isActionMessage = /^(?:LED|Buzzer)\b/i.test(String(message || ''));
  if (isActionMessage) {
    if (actionStatus) actionStatus.textContent = message;
  } else if (status) {
    status.textContent = message || (physicalBridge.connected ? 'Connected by USB' : 'Not connected');
  }
  if (!physicalBridge.connected && actionStatus) actionStatus.textContent = '';
  var connect = document.getElementById('physical-connect');
  if (connect) connect.textContent = physicalBridge.connected ? 'Disconnect ESP32' : 'Connect ESP32';
  ['physical-led-on', 'physical-led-off'].forEach(function(id) {
    var led = document.getElementById(id);
    if (led) led.disabled = !physicalBridge.connected || !physicalBridge.ready || physicalBridge.capabilityMismatch.LED;
  });
  var slider = document.getElementById('physical-brightness');
  if (slider) slider.disabled = !physicalBridge.connected || !physicalBridge.ready || physicalBridge.capabilityMismatch.LED;
  ['physical-buzzer-beep', 'physical-buzzer-frequency', 'physical-buzzer-duration'].forEach(function(id) {
    var control = document.getElementById(id);
    if (control) control.disabled = !physicalBridge.connected || !physicalBridge.ready || physicalBridge.capabilityMismatch.BUZZER;
  });
  var buttonStatus = document.getElementById('physical-button-status');
  if (buttonStatus && !physicalBridge.connected) buttonStatus.textContent = 'Not connected';
  var buttonPin = document.getElementById('physical-button-pin');
  if (buttonPin && !physicalBridge.connected) buttonPin.textContent = 'GPIO not reported';
  ['physical-led-pin', 'physical-buzzer-pin'].forEach(function(id) {
    var pin = document.getElementById(id);
    if (pin && !physicalBridge.connected) pin.textContent = 'GPIO not reported';
  });
  if (!physicalBridge.connected) {
    ['physical-led-status', 'physical-buzzer-status'].forEach(function(id) {
      var status = document.getElementById(id);
      if (status) status.textContent = 'Not connected';
    });
  }
  if (typeof updateStatus === 'function' && message) updateStatus(message);
}
function refreshPhysicalButtonPinMatch() {
  if (!physicalBridge.connected || !physicalBridge.buttonPin) return;
  var source = typeof getCode === 'function' ? getCode() : '';
  var simulatorPinMatch = String(source).match(/^\s*#define\s+BUTTON_PIN\s+(\d+)\s*$/mi);
  if (!simulatorPinMatch) return;
  var simulatorWiringPin = null;
  if (typeof components !== 'undefined' && typeof wires !== 'undefined') {
    var button = components.find(function(comp) { return comp.type === 'button'; });
    if (button) {
      var buttonPinId = button.id + '_P1';
      for (var i = 0; i < wires.length; i++) {
        var wire = wires[i];
        var otherPinId = wire.pin1Id === buttonPinId ? wire.pin2Id : wire.pin2Id === buttonPinId ? wire.pin1Id : '';
        var pinMatch = String(otherPinId).match(/_(?:D|GP)(\d+)$/i);
        if (pinMatch) {
          simulatorWiringPin = pinMatch[1];
          break;
        }
      }
    }
  }
  physicalBridge.buttonPinMismatch = simulatorPinMatch[1] !== String(physicalBridge.buttonPin) ||
    simulatorWiringPin !== simulatorPinMatch[1];
  if (physicalBridge.buttonPinMismatch) {
    var simulatorDetail = simulatorWiringPin === null
      ? 'simulator button wiring is missing'
      : 'simulator code GPIO ' + simulatorPinMatch[1] + ', wiring GPIO ' + simulatorWiringPin;
    var mismatchMessage = 'Pin mismatch: ' + simulatorDetail + ', ESP32 GPIO ' + physicalBridge.buttonPin;
    if (physicalBridge.lastPinMessage === mismatchMessage) return;
    physicalBridge.lastPinMessage = mismatchMessage;
    updatePhysicalBridgeUI(mismatchMessage);
    var status = document.getElementById('physical-button-status');
    if (status) status.textContent = 'Pin mismatch';
  } else if (physicalBridge.ready) {
    var matchMessage = 'Pins match: GPIO ' + physicalBridge.buttonPin;
    if (physicalBridge.lastPinMessage !== matchMessage) updatePhysicalBridgeUI(matchMessage);
    physicalBridge.lastPinMessage = matchMessage;
    var status = document.getElementById('physical-button-status');
    if (status && status.textContent === 'Pin mismatch') status.textContent = 'Waiting for button';
  }
  refreshPhysicalCapabilityMatches();
}
function refreshPhysicalCapabilityMatches() {
  if (!physicalBridge.connected || typeof getCode !== 'function') return;
  var source = String(getCode());
  var definitions = { LED: /#define\s+LED_PIN\s+(\d+)/i, BUZZER: /#define\s+BUZZER_PIN\s+(\d+)/i };
  var componentsByType = { LED: ['led'], BUZZER: ['buzzer'] };
  Object.keys(definitions).forEach(function(capability) {
    var reported = physicalBridge.capabilityPins[capability];
    var codeMatch = source.match(definitions[capability]);
    if (!reported || !codeMatch) return;
    var wiringPin = null;
    if (typeof components !== 'undefined' && typeof wires !== 'undefined') {
      var comp = components.find(function(item) { return componentsByType[capability].indexOf(item.type) !== -1; });
      if (comp) {
        var codePinName = 'D' + codeMatch[1];
        if (capability === 'LED' && typeof componentConnectedToMcuPin === 'function' && componentConnectedToMcuPin(comp, '+', codePinName)) {
          wiringPin = codeMatch[1];
        }
        var signalPin = capability === 'LED' ? '+' : '+';
        var compPinId = comp.id + '_' + signalPin;
        for (var i = 0; wiringPin === null && i < wires.length; i++) {
          var wire = wires[i];
          var other = wire.pin1Id === compPinId ? wire.pin2Id : wire.pin2Id === compPinId ? wire.pin1Id : '';
          var pinMatch = String(other).match(/_(?:D|GP)(\d+)$/i);
          if (pinMatch) { wiringPin = pinMatch[1]; break; }
        }
      }
    }
    var mismatch = String(reported) !== codeMatch[1] || wiringPin !== codeMatch[1];
    physicalBridge.capabilityMismatch[capability] = mismatch;
    if (mismatch) {
      updatePhysicalBridgeUI(capability + ' pin mismatch');
    }
    var statusElement = document.getElementById('physical-' + capability.toLowerCase() + '-status');
    if (statusElement) statusElement.textContent = mismatch ? 'Pin mismatch' : 'Ready';
  });
  updatePhysicalBridgeUI();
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
    physicalBridge.buttonPinMismatch = false;
    physicalBridge.buttonPin = null;
    physicalBridge.lastPinMessage = '';
    physicalBridge.capabilityPins = {};
    physicalBridge.capabilityMismatch = {};
    physicalBridge.buffer = '';
    updatePhysicalBridgeUI('USB connected; checking SensorsHub code...');
    readPhysicalESP32();
    sendPhysicalCommand('PING');
    if (typeof setInterval === 'function') {
      physicalBridge.pinCheckTimer = setInterval(function() {
        refreshPhysicalButtonPinMatch();
        refreshPhysicalCapabilityMatches();
      }, 250);
    }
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
          var buttonStatus = document.getElementById('physical-button-status');
          if (buttonStatus) buttonStatus.textContent = 'Waiting for button';
        }
        var buttonPinMatch = cleanLine.match(/^CAP\s+BUTTON\s+GPIO\s+(\d+)$/i);
        if (buttonPinMatch) {
          var buttonPin = document.getElementById('physical-button-pin');
          if (buttonPin) buttonPin.textContent = 'GPIO ' + buttonPinMatch[1];
          physicalBridge.buttonPin = buttonPinMatch[1];
          var source = typeof getCode === 'function' ? getCode() : '';
          var simulatorPinMatch = String(source).match(/^\s*#define\s+BUTTON_PIN\s+(\d+)\s*$/mi);
          physicalBridge.buttonPinMismatch = !!(simulatorPinMatch && simulatorPinMatch[1] !== buttonPinMatch[1]);
          if (physicalBridge.buttonPinMismatch) {
            updatePhysicalBridgeUI('Pin mismatch: simulator GPIO ' + simulatorPinMatch[1] + ', ESP32 GPIO ' + buttonPinMatch[1]);
            if (buttonStatus) buttonStatus.textContent = 'Pin mismatch';
          }
          var buttonStatus = document.getElementById('physical-button-status');
          if (buttonStatus) buttonStatus.textContent = physicalBridge.buttonPinMismatch ? 'Pin mismatch' : 'Ready';
          refreshPhysicalButtonPinMatch();
        }
        var capabilityMatch = cleanLine.match(/^CAP\s+(LED|BUZZER)\s+GPIO\s+(\d+)$/i);
        if (capabilityMatch) {
          var capabilityPin = document.getElementById('physical-' + capabilityMatch[1].toLowerCase() + '-pin');
          if (capabilityPin) capabilityPin.textContent = 'GPIO ' + capabilityMatch[2];
          physicalBridge.capabilityPins[capabilityMatch[1].toUpperCase()] = capabilityMatch[2];
          refreshPhysicalCapabilityMatches();
        }
        var buttonMatch = cleanLine.match(/^(?:BUTTON\s+)?(?:Button\s+)?(PRESSED|RELEASED|[01])$/i);
        if (buttonMatch) {
          var buttonStatus = document.getElementById('physical-button-status');
          if (!physicalBridge.buttonPinMismatch && buttonStatus) buttonStatus.textContent = /^(PRESSED|1)$/i.test(buttonMatch[1]) ? 'PRESSED' : 'RELEASED';
        }
        if (!buttonMatch || !physicalBridge.buttonPinMismatch) serialWrite('[ESP32] ' + cleanLine, true);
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
  if (physicalBridge.pinCheckTimer) clearInterval(physicalBridge.pinCheckTimer);
  physicalBridge.pinCheckTimer = null;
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
  if (physicalBridge.pinCheckTimer) clearInterval(physicalBridge.pinCheckTimer);
  physicalBridge.pinCheckTimer = null;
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
