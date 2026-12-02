// Simulated ESP32 Wi-Fi library.
// This models local connection state only; it never uses real credentials or internet access.
var simulatedWifiIp = '192.168.4.' + (Math.floor(Math.random() * 180) + 20);

class WiFiLibrary {
  constructor() {
    this.connected = false;
    this.network = '';
    this.ip = simulatedWifiIp;
    this.pendingChecks = 0;
    this.signal = 0;
    this.connectionMode = 'WIFI_STA';
  }

  begin(ssid, password) {
    this.network = String(ssid || 'SensorsHub-Demo');
    this.signal = -(45 + Math.floor(Math.random() * 31));
    this.connected = false;
    // Simulate a short, variable connection delay instead of always taking one check.
    this.pendingChecks = Math.floor(Math.random() * 4) + 4;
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

  mode(value) {
    this.connectionMode = String(value || 'WIFI_STA');
    return this.connectionMode;
  }

  RSSI() {
    return this.connected ? this.signal : 0;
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
