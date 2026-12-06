// ==========================================
// STARTER LESSONS - lessons.js
// ==========================================

var STARTER_LESSONS = {
  blink: {
    title: 'ESP32 LED Blink',
    fileMode: 'ino',
    ino: '#define LED_PIN 2\n\nvoid setup() {\n  pinMode(LED_PIN, OUTPUT);\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  digitalWrite(LED_PIN, HIGH);\n  delay(500);\n  digitalWrite(LED_PIN, LOW);\n  delay(500);\n  Serial.println("Blink!");\n}',
    py: '',
    build: function() {
      var mcu = placeLessonComponent('esp32', 70, 36);
      var resistor = placeLessonComponent('resistor', 320, 190);
      var led = placeLessonComponent('led_red', 470, 190);
      connectLessonPins(resistor, 'A', mcu, 'D2');
      connectLessonPins(led, '+', resistor, 'B');
      connectLessonPins(led, '-', mcu, 'GND');
    }
  },
  usb_companion: {
    title: 'ESP32 USB LED Control',
    fileMode: 'ino',
    ino: '// SensorsHub USB Companion\n// Upload this sketch to an ESP32, then close Arduino Serial Monitor.\n// SensorsHub sends these commands over USB to control the real LED.\n#define LED_PIN 15\n\nvoid setup() {\n  pinMode(LED_PIN, OUTPUT);\n  digitalWrite(LED_PIN, LOW);\n  Serial.begin(115200);\n  Serial.println("SensorsHub ESP32 ready");\n}\n\nvoid loop() {\n  if (Serial.available()) {\n    // Read one command sent by the SensorsHub control panel.\n    String command = Serial.readStringUntil(\'\\n\');\n    command.trim();\n\n    if (command == "LED_ON") {\n      digitalWrite(LED_PIN, HIGH);\n      Serial.println("STATE LED ON");\n    } else if (command == "LED_OFF") {\n      digitalWrite(LED_PIN, LOW);\n      Serial.println("STATE LED OFF");\n    } else if (command.startsWith("LED_PWM ")) {\n      // LED_PWM uses a value from 0 (off) to 255 (full brightness).\n      int brightness = command.substring(8).toInt();\n      brightness = constrain(brightness, 0, 255);\n      analogWrite(LED_PIN, brightness);\n      Serial.print("STATE LED PWM ");\n      Serial.println(brightness);\n    }\n  }\n}',
    py: '',
    build: function() {
      var mcu = placeLessonComponent('esp32', 70, 36);
      var resistor = placeLessonComponent('resistor', 320, 190);
      var led = placeLessonComponent('led_red', 470, 190);
      connectLessonPins(resistor, 'A', mcu, 'D15');
      connectLessonPins(led, '+', resistor, 'B');
      connectLessonPins(led, '-', mcu, 'GND');
    }
  },
  usb_buzzer: {
    title: 'ESP32 USB Buzzer',
    fileMode: 'ino',
    ino: '// SensorsHub USB Buzzer\n// Upload this sketch to an ESP32, then close Arduino Serial Monitor.\n// Connect a buzzer signal pin to GPIO 26 and its GND pin to ESP32 GND.\n#define BUZZER_PIN 26\n\nvoid setup() {\n  pinMode(BUZZER_PIN, OUTPUT);\n  Serial.begin(115200);\n  Serial.println("SensorsHub ESP32 buzzer ready");\n}\n\nvoid loop() {\n  if (Serial.available()) {\n    String command = Serial.readStringUntil(\'\\n\');\n    command.trim();\n\n    if (command.startsWith("BUZZER ")) {\n      int separator = command.indexOf(\' \', 8);\n      int frequency = command.substring(8, separator).toInt();\n      int duration = command.substring(separator + 1).toInt();\n      frequency = constrain(frequency, 100, 5000);\n      duration = constrain(duration, 50, 2000);\n      tone(BUZZER_PIN, frequency, duration);\n      Serial.print("STATE BUZZER ");\n      Serial.print(frequency);\n      Serial.print("Hz ");\n      Serial.print(duration);\n      Serial.println("ms");\n    }\n  }\n}',
    py: '',
    build: function() {
      var mcu = placeLessonComponent('esp32', 70, 36);
      var buzzer = placeLessonComponent('buzzer', 350, 190);
      connectLessonPins(buzzer, '+', mcu, 'D26');
      connectLessonPins(buzzer, '-', mcu, 'GND');
    }
  },
  led_resistor: {
    title: 'ESP32 LED Fade',
    fileMode: 'ino',
    ino: 'const int LED_PIN = 2;\n\nvoid setup() {\n  pinMode(LED_PIN, OUTPUT);\n}\n\nvoid loop() {\n  analogWrite(LED_PIN, 40);\n  delay(1000);\n  analogWrite(LED_PIN, 220);\n  delay(1000);\n  analogWrite(LED_PIN, 0);\n  delay(1000);\n}',
    py: '',
    build: function() {
      var mcu = placeLessonComponent('esp32', 70, 36);
      var resistor = placeLessonComponent('resistor', 320, 190);
      var led = placeLessonComponent('led_red', 470, 190);
      connectLessonPins(resistor, 'A', mcu, 'D2');
      connectLessonPins(led, '+', resistor, 'B');
      connectLessonPins(led, '-', mcu, 'GND');
    }
  },
  pico_blink: {
    title: 'Pico LED Blink',
    fileMode: 'py',
    ino: '',
    py: 'from machine import Pin\nimport time\n\nled = Pin(2, Pin.OUT)\n\nwhile True:\n    led.on()\n    time.sleep(0.5)\n    led.off()\n    time.sleep(0.5)',
    build: function() {
      var mcu = placeLessonComponent('pico', 70, 36);
      var resistor = placeLessonComponent('resistor', 320, 190);
      var led = placeLessonComponent('led_red', 470, 190);
      connectLessonPins(resistor, 'A', mcu, 'GP2');
      connectLessonPins(led, '+', resistor, 'B');
      connectLessonPins(led, '-', mcu, 'GND_0');
    }
  },
  pico_fade: {
    title: 'Pico LED Fade',
    fileMode: 'py',
    ino: '',
    py: 'from machine import Pin, PWM\nimport time\n\npwm = PWM(Pin(2))\npwm.freq(1000)\n\nwhile True:\n    for duty in range(0, 65536, 2048):\n        pwm.duty_u16(duty)\n        time.sleep(0.02)\n    for duty in range(65535, -1, -2048):\n        pwm.duty_u16(duty)\n        time.sleep(0.02)',
    build: function() {
      var mcu = placeLessonComponent('pico', 70, 36);
      var resistor = placeLessonComponent('resistor', 320, 190);
      var led = placeLessonComponent('led_red', 470, 190);
      connectLessonPins(resistor, 'A', mcu, 'GP2');
      connectLessonPins(led, '+', resistor, 'B');
      connectLessonPins(led, '-', mcu, 'GND_0');
    }
  },
  pico_dht: {
    title: 'Pico DHT22 Temperature',
    fileMode: 'py',
    ino: '',
    py: 'from machine import Pin\nimport dht\nimport time\n\nsensor = dht.DHT22(Pin(4))\n\nwhile True:\n    sensor.measure()\n    print("Temperature:", sensor.temperature(), "C")\n    print("Humidity:", sensor.humidity(), "%")\n    time.sleep(2)',
    build: function() {
      var mcu = placeLessonComponent('pico', 70, 36);
      var sensor = placeLessonComponent('dht', 360, 170);
      connectLessonPins(sensor, 'VCC', mcu, '3V3');
      connectLessonPins(sensor, 'GND', mcu, 'GND_0');
      connectLessonPins(sensor, 'Data', mcu, 'GP4');
    }
  },
  pico_dht_for_loop: {
    title: 'Pico DHT22 For Loop Test',
    fileMode: 'py',
    ino: '',
    py: 'from machine import Pin\nimport dht\nimport time\n\nsensor = dht.DHT22(Pin(4))\n\nfor sample in range(3):\n    sensor.measure()\n    temperature = sensor.temperature()\n    print("Sample", sample + 1)\n\n    if temperature > 25:\n        print("Temperature is warm")\n    else:\n        print("Temperature is normal")\n\n    print("Temperature:", temperature, "C")\n    time.sleep(0.5)\n\nprint("Finished 3 samples")',
    build: function() {
      var mcu = placeLessonComponent('pico', 70, 36);
      var sensor = placeLessonComponent('dht', 360, 170);
      connectLessonPins(sensor, 'VCC', mcu, '3V3');
      connectLessonPins(sensor, 'GND', mcu, 'GND_0');
      connectLessonPins(sensor, 'Data', mcu, 'GP4');
    }
  },
  pico_button: {
    title: 'Pico Button Input',
    fileMode: 'py',
    ino: '',
    py: 'from machine import Pin\nimport time\n\nbutton = Pin(15, Pin.IN, Pin.PULL_UP)\n\nwhile True:\n    if not button.value():\n        print("Button pressed")\n    else:\n        print("Button released")\n    time.sleep(0.2)',
    build: function() {
      var mcu = placeLessonComponent('pico', 70, 36);
      var button = placeLessonComponent('button', 360, 190);
      connectLessonPins(button, 'P1', mcu, 'GP15');
      connectLessonPins(button, 'P2', mcu, 'GND_0');
    }
  },
  pico_nested_loops: {
    title: 'Pico PIR Nested Loops Test',
    fileMode: 'py',
    ino: '',
    py: 'from machine import Pin\nimport time\n\npir = Pin(15, Pin.IN, Pin.PULL_DOWN)\n\nwhile True:\n    for sample in range(3):\n        print("Sample", sample + 1)\n\n        if pir.value():\n            print("Motion detected")\n        else:\n            print("No motion")\n\n        time.sleep(0.5)\n\n    print("Batch complete")\n    time.sleep(1)',
    build: function() {
      var mcu = placeLessonComponent('pico', 70, 36);
      var pir = placeLessonComponent('pir', 360, 170);
      connectLessonPins(pir, 'OUT', mcu, 'GP15');
      connectLessonPins(pir, 'VCC', mcu, '3V3');
      connectLessonPins(pir, 'GND', mcu, 'GND_0');
    }
  },
  pico_oled: {
    title: 'Pico OLED Hello World',
    fileMode: 'py',
    ino: '',
    py: 'from machine import Pin, I2C\nimport ssd1306\nimport time\n\ni2c = I2C(0, sda=Pin(4), scl=Pin(5), freq=400000)\noled = ssd1306.SSD1306_I2C(128, 64, i2c)\noled.fill(0)\noled.text("Hello Pico!", 0, 0)\noled.text("SensorsHub", 0, 16)\noled.show()\n\nwhile True:\n    time.sleep(1)',
    build: function() {
      var mcu = placeLessonComponent('pico', 70, 36);
      var oled = placeLessonComponent('ssd1306', 360, 190);
      connectLessonPins(oled, 'VCC', mcu, '3V3');
      connectLessonPins(oled, 'GND', mcu, 'GND_0');
      connectLessonPins(oled, 'SDA', mcu, 'GP4');
      connectLessonPins(oled, 'SCL', mcu, 'GP5');
    }
  },
  dht: {
    title: 'ESP32 DHT22 Read',
    fileMode: 'ino',
    ino: '#include <DHT.h>\n#define DHTPIN 4\n#define DHTTYPE DHT22\n\nDHT dht(DHTPIN, DHTTYPE);\n\nvoid setup() {\n  Serial.begin(115200);\n  dht.begin();\n}\n\nvoid loop() {\n  float t = dht.readTemperature();\n  float h = dht.readHumidity();\n  Serial.print("Temp: ");\n  Serial.println(t);\n  Serial.print("Hum: ");\n  Serial.println(h);\n  delay(1000);\n}',
    py: '',
    build: function() {
      var mcu = placeLessonComponent('esp32', 70, 36);
      var dht = placeLessonComponent('dht', 340, 170);
      connectLessonPins(dht, 'VCC', mcu, '3V3');
      connectLessonPins(dht, 'GND', mcu, 'GND');
      connectLessonPins(dht, 'Data', mcu, 'D4');
    }
  },
  wifi: {
    title: 'ESP32 Wi-Fi Simulation',
    fileMode: 'ino',
    ino: '#include <WiFi.h>\n\n#define WIFI_SSID "SensorsHub-Demo"\n#define WIFI_PASSWORD "demo-password"\n\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.mode(WIFI_STA);\n  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);\n\n  while (WiFi.status() != WL_CONNECTED) {\n    delay(500);\n    Serial.println("Connecting...");\n  }\n\n  Serial.println("Wi-Fi connected!");\n  Serial.print("IP address: ");\n  Serial.println(WiFi.localIP());\n  Serial.print("RSSI: ");\n  Serial.println(WiFi.RSSI());\n}\n\nvoid loop() {\n  delay(1000);\n}',
    py: '',
    build: function() {
      placeLessonComponent('esp32', 190, 150);
    }
  },
  ultrasonic: {
    title: 'ESP32 HC-SR04 Distance',
    fileMode: 'ino',
    ino: '#define TRIG_PIN 5\n#define ECHO_PIN 18\n\nvoid setup() {\n  pinMode(TRIG_PIN, OUTPUT);\n  pinMode(ECHO_PIN, INPUT);\n  Serial.begin(115200);\n}\n\nvoid loop() {\n  digitalWrite(TRIG_PIN, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG_PIN, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG_PIN, LOW);\n  long duration = pulseIn(ECHO_PIN, HIGH);\n  float distance = duration * 0.0343 / 2;\n  Serial.print("Distance: ");\n  Serial.println(distance);\n  delay(300);\n}',
    py: '',
    build: function() {
      var mcu = placeLessonComponent('esp32', 70, 36);
      var sensor = placeLessonComponent('ultrasonic', 360, 180);
      connectLessonPins(sensor, 'VCC', mcu, '3V3');
      connectLessonPins(sensor, 'GND', mcu, 'GND');
      connectLessonPins(sensor, 'Trig', mcu, 'D5');
      connectLessonPins(sensor, 'Echo', mcu, 'D18');
    }
  },
  servo: {
    title: 'ESP32 Servo Sweep',
    fileMode: 'ino',
    ino: '#include <Servo.h>\n\nServo servo;\nconst int SERVO_PIN = 13;\n\nvoid setup() {\n  servo.attach(SERVO_PIN);\n}\n\nvoid loop() {\n  for (int angle = 0; angle <= 180; angle += 10) {\n    servo.write(angle);\n    delay(50);\n  }\n  for (int angle = 180; angle >= 0; angle -= 10) {\n    servo.write(angle);\n    delay(50);\n  }\n}',
    py: '',
    build: function() {
      var mcu = placeLessonComponent('esp32', 70, 36);
      var servo = placeLessonComponent('servo', 360, 170);
      connectLessonPins(servo, 'PWM', mcu, 'D13');
      connectLessonPins(servo, 'VCC', mcu, 'VIN');
      connectLessonPins(servo, 'GND', mcu, 'GND');
    }
  },
  buzzer: {
    title: 'ESP32 Buzzer Tone',
    fileMode: 'ino',
    ino: 'const int BUZZER_PIN = 25;\n\nvoid setup() {\n  pinMode(BUZZER_PIN, OUTPUT);\n}\n\nvoid loop() {\n  tone(BUZZER_PIN, 440);\n  delay(500);\n  noTone(BUZZER_PIN);\n  delay(500);\n}',
    py: '',
    build: function() {
      var mcu = placeLessonComponent('esp32', 70, 36);
      var buzzer = placeLessonComponent('buzzer', 360, 190);
      connectLessonPins(buzzer, '+', mcu, 'D25');
      connectLessonPins(buzzer, '-', mcu, 'GND');
    }
  },
  pir: {
    title: 'ESP32 PIR Motion Alert',
    fileMode: 'ino',
    ino: 'const int PIR_PIN = 27;\n\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(PIR_PIN, INPUT);\n}\n\nvoid loop() {\n  if (digitalRead(PIR_PIN) == HIGH) {\n    Serial.println("Motion detected");\n  } else {\n    Serial.println("No motion");\n  }\n  delay(500);\n}',
    py: '',
    build: function() {
      var mcu = placeLessonComponent('esp32', 70, 36);
      var pir = placeLessonComponent('pir', 360, 170);
      connectLessonPins(pir, 'OUT', mcu, 'D27');
      connectLessonPins(pir, 'VCC', mcu, '3V3');
      connectLessonPins(pir, 'GND', mcu, 'GND');
    }
  },
  button_for_loop: {
    title: 'ESP32 PIR For Loop Test',
    fileMode: 'ino',
    ino: 'const int PIR_PIN = 27;\n\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(PIR_PIN, INPUT);\n}\n\nvoid loop() {\n  for (int sample = 0; sample < 3; sample++) {\n    Serial.print("Sample ");\n    Serial.println(sample + 1);\n\n    if (digitalRead(PIR_PIN) == HIGH) {\n      Serial.println("Motion detected");\n    }\n    else {\n      Serial.println("No motion");\n    }\n\n    delay(500);\n  }\n\n  Serial.println("Finished 3 samples");\n  delay(2000);\n}',
    py: '',
    build: function() {
      var mcu = placeLessonComponent('esp32', 70, 36);
      var pir = placeLessonComponent('pir', 360, 170);
      connectLessonPins(pir, 'OUT', mcu, 'D27');
      connectLessonPins(pir, 'VCC', mcu, '3V3');
      connectLessonPins(pir, 'GND', mcu, 'GND');
    }
  },
  esp32_nested_loops: {
    title: 'ESP32 PIR Nested Loops Test',
    fileMode: 'ino',
    ino: 'const int PIR_PIN = 27;\n\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(PIR_PIN, INPUT);\n}\n\nvoid loop() {\n  while (true) {\n    for (int sample = 0; sample < 3; sample++) {\n      Serial.print("Sample ");\n      Serial.println(sample + 1);\n\n      if (digitalRead(PIR_PIN) == HIGH) {\n        Serial.println("Motion detected");\n      }\n      else {\n        Serial.println("No motion");\n      }\n\n      delay(500);\n    }\n\n    Serial.println("Batch complete");\n    delay(1000);\n  }\n}',
    py: '',
    build: function() {
      var mcu = placeLessonComponent('esp32', 70, 36);
      var pir = placeLessonComponent('pir', 360, 170);
      connectLessonPins(pir, 'OUT', mcu, 'D27');
      connectLessonPins(pir, 'VCC', mcu, '3V3');
      connectLessonPins(pir, 'GND', mcu, 'GND');
    }
  }
};

['usb_companion', 'usb_buzzer'].forEach(function(id) {
  var usbLesson = STARTER_LESSONS[id];
  if (!usbLesson) return;
  var capability = id === 'usb_companion' ? 'LED' : 'BUZZER';
  var pinName = id === 'usb_companion' ? 'LED_PIN' : 'BUZZER_PIN';
  if (id === 'usb_buzzer') {
    usbLesson.ino = usbLesson.ino.replace("indexOf(' ', 8)", "indexOf(' ', 7)");
    usbLesson.ino = usbLesson.ino.replace('substring(8, separator)', 'substring(7, separator)');
  }
  usbLesson.ino = usbLesson.ino.replace(
    '    command.trim();\n\n    if',
    '    command.trim();\n\n    if (command == "PING") {\n      Serial.println("PONG");\n      Serial.print("CAP ' + capability + ' GPIO ");\n      Serial.println(' + pinName + ');\n    } else if'
  );
  usbLesson.ino = usbLesson.ino.replace(
    '  Serial.println("SensorsHub ESP32 ' + (id === 'usb_companion' ? 'ready' : 'buzzer ready') + '");',
    '  Serial.println("SensorsHub ESP32 ' + (id === 'usb_companion' ? 'ready' : 'buzzer ready') + '");\n  Serial.print("CAP ' + capability + ' GPIO ");\n  Serial.println(' + pinName + ');'
  );
});

STARTER_LESSONS.usb_button = {
  title: 'ESP32 USB Button',
  fileMode: 'ino',
  ino: '// SensorsHub ESP32 USB Button\n// Change BUTTON_PIN and the physical button wiring together.\n#define BUTTON_PIN 4\n\nint lastReading = HIGH;\n\nvoid setup() {\n  pinMode(BUTTON_PIN, INPUT_PULLUP);\n  Serial.begin(115200);\n  Serial.println("SensorsHub ESP32 button ready");\n}\n\nvoid loop() {\n  if (Serial.available()) {\n    String command = Serial.readStringUntil(\'\\n\');\n    command.trim();\n    if (command == "PING") {\n      Serial.println("PONG");\n    }\n  }\n\n  int reading = digitalRead(BUTTON_PIN);\n  if (reading != lastReading) {\n    Serial.println(reading == LOW ? "Button pressed" : "Button released");\n    lastReading = reading;\n  }\n  delay(20);\n}',
  py: '',
  build: function() {
    var mcu = placeLessonComponent('esp32', 70, 36);
    var button = placeLessonComponent('button', 350, 190);
    connectLessonPins(button, 'P1', mcu, 'D4');
    connectLessonPins(button, 'P2', mcu, 'GND');
  }
};
STARTER_LESSONS.usb_button.ino = STARTER_LESSONS.usb_button.ino.replace(
  'Serial.println(reading == LOW ? "Button pressed" : "Button released");',
  'Serial.println(reading == LOW ? "Button pressed" : "Button released");'
);
STARTER_LESSONS.usb_button.ino = STARTER_LESSONS.usb_button.ino.replace(
  'int lastReading = HIGH;',
  'int lastReading = -1;'
);
STARTER_LESSONS.usb_button.ino = STARTER_LESSONS.usb_button.ino.replace(
  '  Serial.println("SensorsHub ESP32 button ready");',
  '  Serial.println("SensorsHub ESP32 button ready");\n  Serial.print("CAP BUTTON GPIO ");\n  Serial.println(BUTTON_PIN);'
);
STARTER_LESSONS.usb_button.ino = STARTER_LESSONS.usb_button.ino.replace(
  '      Serial.println("PONG");',
  '      Serial.println("PONG");\n      Serial.print("CAP BUTTON GPIO ");\n      Serial.println(BUTTON_PIN);'
);
STARTER_LESSONS.usb_button.ino = STARTER_LESSONS.usb_button.ino.replace(
  '    Serial.println(reading == LOW ? "Button pressed" : "Button released");',
  '    if (reading == LOW) {\n      Serial.println("Button pressed");\n    } else {\n      Serial.println("Button released");\n    }'
);

function findLessonPin(comp, pinName) {
  if (!comp || !comp.pins) return null;
  for (var i = 0; i < comp.pins.length; i++) {
    if (comp.pins[i].name === pinName) return comp.pins[i];
  }
  return null;
}

function placeLessonComponent(type, x, y) {
  var comp = null;
  if (type === 'esp32') comp = createESP32(x, y);
  else if (type === 'pico') comp = createPico(x, y);
  else if (type === 'led_red') comp = createLED(x, y, '#ff3344', 'Red');
  else if (type === 'dht') comp = createDHT22(x, y);
  else if (type === 'ultrasonic') comp = createUltrasonic(x, y);
  else if (type === 'resistor') comp = createResistor(x, y);
  else if (type === 'servo') comp = createServo(x, y);
  else if (type === 'buzzer') comp = createBuzzer(x, y);
  else if (type === 'pir') comp = createPIR(x, y);
  else if (type === 'button') comp = createButton(x, y);
  else if (type === 'ssd1306') comp = createSSD1306(x, y);
  if (!comp) return null;
  components.push(comp);
  return comp;
}

function connectLessonPins(compA, pinAName, compB, pinBName) {
  var pinA = findLessonPin(compA, pinAName);
  var pinB = findLessonPin(compB, pinBName);
  if (!pinA || !pinB) return null;

  var pin1Id = compA.id + '_' + pinA.name;
  var pin2Id = compB.id + '_' + pinB.name;
  var color = '#7aa2f7';
  if (pinA.type === 'power' || pinB.type === 'power') color = '#f7768e';
  else if (pinA.type === 'gnd' || pinB.type === 'gnd') color = '#8b7355';
  else if (pinA.type === 'gpio' || pinB.type === 'gpio') color = '#9ece6a';

  var lane = typeof getAvailableWireLane === 'function' ? getAvailableWireLane() : 0;
  var waypoints = typeof buildWireWaypoints === 'function'
    ? buildWireWaypoints(pinA, pinB, [], 0, lane)
    : [{ x: pinA.x, y: pinA.y }, { x: pinB.x, y: pinB.y }];
  if (typeof simplifyWirePath === 'function') {
    waypoints = simplifyWirePath(waypoints);
  }

  var wire = {
    x1: pinA.x,
    y1: pinA.y,
    x2: pinB.x,
    y2: pinB.y,
    color: color,
    pin1Id: pin1Id,
    pin2Id: pin2Id,
    waypoints: waypoints,
    lane: lane,
    autoRoute: true
  };
  wires.push(wire);
  return wire;
}

function loadStarterLesson(id) {
  var lesson = STARTER_LESSONS[id];
  if (!lesson) {
    updateStatus('Unknown lesson');
    return false;
  }

  if (typeof running !== 'undefined' && running && typeof stopCode === 'function') {
    stopCode();
  }

  if (components.length > 0 || wires.length > 0) {
    if (typeof requestLessonLoad === 'function') {
      requestLessonLoad(id, lesson.title);
      return false;
    }
  }

  return loadStarterLessonNow(id);
}

function loadStarterLessonNow(id) {
  var lesson = STARTER_LESSONS[id];
  if (!lesson) return false;

  if (typeof running !== 'undefined' && running && typeof stopCode === 'function') stopCode();

  if (typeof saveState === 'function') saveState();
  components = [];
  wires = [];
  wireStart = null;

  if (typeof resizeCanvas === 'function') resizeCanvas();
  lesson.build();

  // Render once before routing because some component renderers (including
  // the LED) finalize their pin coordinates during draw().
  if (typeof draw === 'function') draw();

  if (typeof updateWireEndpointsFromPins === 'function') updateWireEndpointsFromPins();
  if (typeof rerouteAutomaticWires === 'function') rerouteAutomaticWires();
  if (typeof fixOffscreenComponents === 'function') fixOffscreenComponents();

  if (typeof _savedContent !== 'undefined') {
    _savedContent.ino = lesson.ino || '';
    _savedContent.py = lesson.py || '';
  }

  if (typeof applyLoadedMode === 'function') {
    applyLoadedMode(lesson.fileMode === 'py' ? 'py' : 'ino');
  } else if (typeof setEditorContent === 'function') {
    setEditorContent(lesson.ino || '');
  }

  if (typeof draw === 'function') draw();
  if (typeof scheduleRecoverySave === 'function') scheduleRecoverySave();
  updateStatus('Loaded: ' + lesson.title);
  if (typeof showConnectionToast === 'function') showConnectionToast('Loaded ' + lesson.title);
  return true;
}
