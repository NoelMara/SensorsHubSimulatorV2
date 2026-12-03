// USB Web Serial bridge for controlling a real ESP32 from SensorsHub.
var physicalBridge = { port: null, reader: null, buffer: '', connected: false, busy: false };
physicalBridge.ledOn = false;
physicalBridge.brightness = 255;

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
    if (led) led.disabled = !physicalBridge.connected;
  });
  var slider = document.getElementById('physical-brightness');
  if (slider) slider.disabled = !physicalBridge.connected;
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
    physicalBridge.buffer = '';
    updatePhysicalBridgeUI('ESP32 USB connected');
    readPhysicalESP32();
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
  await sendPhysicalCommand(physicalBridge.ledOn ? 'LED_ON' : 'LED_OFF');
  updatePhysicalBridgeUI('LED ' + (physicalBridge.ledOn ? 'on' : 'off'));
}
async function setPhysicalBrightness(value) {
  physicalBridge.brightness = Number(value);
  var output = document.getElementById('physical-brightness-value');
  if (output) output.value = Math.round(physicalBridge.brightness / 255 * 100) + '%';
  if (physicalBridge.connected) await sendPhysicalCommand('LED_PWM ' + physicalBridge.brightness);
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
      lines.forEach(function(line) { if (line.trim()) serialWrite('[ESP32] ' + line.trim(), true); });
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
async function sendPhysicalCommand(command) {
  if (!physicalBridge.connected || !physicalBridge.port || !physicalBridge.port.writable) {
    return updatePhysicalBridgeUI('Connect ESP32 first');
  }
  while (physicalBridge.busy) await new Promise(function(resolve) { setTimeout(resolve, 10); });
  physicalBridge.busy = true;
  var writer = physicalBridge.port.writable.getWriter();
  try {
    await writer.write(new TextEncoder().encode(command + '\n'));
    serialWrite('[USB → ESP32] ' + command, true);
  } catch (error) {
    physicalBridge.connected = false;
    updatePhysicalBridgeUI('ESP32 USB disconnected');
  } finally {
    writer.releaseLock();
    physicalBridge.busy = false;
  }
}
async function disconnectPhysicalESP32() {
  if (physicalBridge.busy) return;
  physicalBridge.connected = false;
  physicalBridge.buffer = '';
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
document.addEventListener('DOMContentLoaded', function() {
  var moreButton = document.getElementById('btn-physical-esp32');
  var hardwareSection = document.querySelector('.physical-hardware-section');
  if (moreButton && hardwareSection) hardwareSection.parentNode.insertBefore(moreButton, hardwareSection.nextSibling);
  if (moreButton) moreButton.onclick = function() { togglePhysicalESP32(); closeMenus(); };
  updatePhysicalBridgeUI('');
});
