// Simulated ESP32 Wi-Fi library.
// This models local connection state only; it never uses real credentials or internet access.
class WiFiLibrary {
  constructor() {
    this.connected = false;
    this.network = '';
    this.ip = '192.168.4.2';
    this.pendingChecks = 0;
  }

  begin(ssid, password) {
    this.network = String(ssid || 'SensorsHub-Demo');
    this.connected = false;
    this.pendingChecks = 1;
    if (typeof serialWrite === 'function') serialWrite('Connecting...', true);
    return 'WL_CONNECTED';
  }

  status() {
    if (!this.connected && this.pendingChecks > 0) {
      this.pendingChecks -= 1;
      return 'WL_DISCONNECTED';
    }
    if (!this.connected) {
      this.connected = true;
      if (typeof serialWrite === 'function') {
        serialWrite('WiFi connected to "' + this.network + '" (simulated)', true);
      }
    }
    return this.connected ? 'WL_CONNECTED' : 'WL_DISCONNECTED';
  }

  localIP() {
    return this.connected ? this.ip : '0.0.0.0';
  }

  disconnect() {
    this.connected = false;
    this.pendingChecks = 0;
    if (typeof serialWrite === 'function') serialWrite('WiFi disconnected (simulated)', true);
    return true;
  }
}

if (typeof libraryRegistry !== 'undefined') {
  libraryRegistry.registerLibrary('WiFi', WiFiLibrary, { headerFile: 'WiFi.h' });
  if (typeof libraryRegistry.setGlobalInstance === 'function') {
    libraryRegistry.setGlobalInstance('WiFi', new WiFiLibrary());
  } else {
    libraryRegistry._instances.WiFi = new WiFiLibrary();
  }
}
