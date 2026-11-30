# SensorsHub Simulator — Proposed Enhancements & New Features
**Date:** November 21, 2026
**Project:** SensorsHub Simulator (V16-Debugging)
**University:** University of Eastern Pangasinan

> This document covers **brand-new features and enhancements** beyond bug fixes.
> For bugs and existing-feature improvements, see [SIMULATOR_AUDIT.md](./SIMULATOR_AUDIT.md).

---

## Table of Contents
1. [🧠 Debugger & Developer Tools](#-debugger--developer-tools)
2. [📊 Data Visualization](#-data-visualization)
3. [🧩 New Components](#-new-components)
4. [🌐 Connectivity Simulation](#-connectivity-simulation)
5. [🏫 Classroom & Teacher Features](#-classroom--teacher-features)
6. [🎨 Canvas & Workspace Improvements](#-canvas--workspace-improvements)
7. [📦 Project & Code Management](#-project--code-management)
8. [♿ Accessibility & Inclusivity](#-accessibility--inclusivity)
9. [Implementation Priority Table](#implementation-priority-table)

---

## 🧠 Debugger & Developer Tools

### Feature 1 — Live Variable Watch Panel
**What it is:** A collapsible side panel that displays all current variable values in real time while the simulation is running — just like a real IDE debugger.

**Why it matters:** Right now, students have no way to observe what's happening inside their code without spamming `Serial.println()`. A watch panel eliminates the guesswork and teaches proper debugging habits from day one.

**How it would work:**
- Shows every declared variable and its current value, updated every loop tick.
- Highlights variables that changed in the last tick with a subtle flash.
- Supports Arduino (`int`, `float`, `bool`, `String`) and MicroPython types.
- Filter/search box to find a specific variable by name.

**Example UI:**
```
┌─ Variables ──────────────────┐
│ ledState     true       ↑    │
│ distance     23.4 cm         │
│ temperature  28.5 °C         │
│ counter      142        ↑    │
└──────────────────────────────┘
```

---

### Feature 2 — Step-Through Debugger with Breakpoints
**What it is:** A proper step-over / step-into debugger with clickable breakpoints in the code editor gutter.

**Why it matters:** Students learning programming for the first time struggle to understand *why* their code doesn't work. Seeing execution pause line-by-line is the single most effective teaching tool in any IDE.

**How it would work:**
- Click the gutter number in the code editor to set a red breakpoint dot.
- Hit Run — simulation pauses when it reaches a breakpoint.
- Toolbar gains: **⏸ Pause**, **→ Step**, **⏭ Continue** buttons.
- Current line is highlighted in yellow while paused.
- Variable Watch Panel auto-opens when paused.
- Works for both Arduino and MicroPython sketches.

---

### Feature 3 — Pin State Live Overlay on the Board
**What it is:** While a simulation runs, each GPIO pin on the MCU graphic shows its live state — a small colored dot or value badge directly on the board image.

**Why it matters:** Students always ask "is pin 2 HIGH or LOW right now?" Currently there is no visual answer unless they add `Serial.println()`. This makes the board feel alive.

**How it would work:**
- Digital OUTPUT pins: green dot (HIGH) / dark dot (LOW).
- Digital INPUT pins: show the current read value.
- Analog/ADC pins: show the raw value (e.g. `2048`).
- PWM pins: show the duty cycle percentage (e.g. `50%`).
- Toggle on/off with a "Show Pin States" button in the toolbar.

---

### Feature 4 — Timing / Signal Diagram (Mini Oscilloscope)
**What it is:** A panel at the bottom of the screen that graphs selected GPIO pins over time — showing HIGH/LOW pulses, PWM waveforms, and sensor readings as a live scrolling chart.

**Why it matters:** Concepts like PWM duty cycle, debounce timing, and sensor polling intervals are invisible in text output. Seeing the waveform instantly explains what `analogWrite(pin, 128)` actually does to a signal.

**How it would work:**
- Right-click a wire or pin → "Add to signal diagram".
- Diagram panel shows up to 4 channels simultaneously.
- Each channel is color-coded to match the wire color.
- Time axis scrolls automatically during simulation.
- Pause button freezes the diagram for inspection.

---

## 📊 Data Visualization

### Feature 5 — Serial Plotter
**What it is:** A graph panel that reads numeric `Serial.println()` output and plots it as a live scrolling line chart — identical to the Arduino IDE Serial Plotter.

**Why it matters:** Sensor data (temperature, distance, light level) is far more meaningful as a graph than as a stream of numbers. This is one of the most-used features in the real Arduino IDE.

**How it would work:**
- Auto-detects numeric `Serial.println()` output.
- Supports multiple labeled series separated by commas: `Serial.println("Temp:" + t + ",Hum:" + h)`.
- Toggle between Serial Monitor and Serial Plotter with a tab at the top of the serial panel.
- Adjustable Y-axis scale and scroll speed.

---

### Feature 6 — Component State Dashboard
**What it is:** A compact panel (or overlay) that lists every placed component and its current simulated state in one place.

**Why it matters:** When a student has 5+ components, hunting around the canvas to see if the LED is on or the servo angle is correct is tedious. A dashboard gives a full project snapshot at a glance.

**Example:**
```
┌─ Component States ───────────────────┐
│ 🔴 Red LED        OFF                │
│ 🌡️ DHT22          28.5°C  65% RH     │
│ 📡 HC-SR04        23.4 cm            │
│ ⚙️ SG90 Servo     90°                │
│ 🔔 Buzzer         OFF                │
└──────────────────────────────────────┘
```

---

## 🧩 New Components

### Feature 7 — Resistor Component
**Priority: Very High** (see Audit Weakness 4)

A simple visual resistor component (colorful band graphic) that students drag between an LED's cathode and GND. Even if it's purely visual with no electrical simulation, it teaches correct physical wiring habits.

- Shows resistance value as a label (e.g. `220Ω`, `10kΩ`).
- Dropdown to select common values: 220Ω, 470Ω, 1kΩ, 10kΩ.
- Shows a wiring warning if LED is connected without one.

---

### Feature 8 — Potentiometer (Variable Resistor)
**What it is:** A knob component that outputs an analog value (0–4095) when the student drags the knob, simulating a physical rotary potentiometer.

**Why it matters:** Potentiometers are in every beginner electronics kit. They teach `analogRead()` in a highly intuitive way — turn the knob, see the number change.

**How it would work:**
- Drag a slider or rotate a knob UI element on the canvas.
- Outputs an analog value on its signal pin, read via `analogRead()`.
- Useful for controlling LED brightness, servo position, buzzer pitch interactively.

---

### Feature 9 — NeoPixel / WS2812B RGB LED Strip
**What it is:** A chain of 1–8 individually addressable RGB LEDs on the canvas, controlled by the FastLED or Adafruit NeoPixel library.

**Why it matters:** NeoPixels are extremely popular in beginner projects. They teach arrays, loops, and color mixing in a visually rewarding way.

**How it would work:**
- Drag a "NeoPixel Strip" component with a configurable LED count (1–8).
- Supports `FastLED` and `Adafruit_NeoPixel` library calls.
- Each LED in the strip shows its current RGB color in real time.

---

### Feature 10 — LCD 16×2 Display
**What it is:** A common 16-character × 2-row LCD display, the most popular display in beginner kits.

**Why it matters:** The SSD1306 OLED is already supported, but the LCD 1602 (with LiquidCrystal library) is used in far more beginner tutorials. Its absence is a notable gap.

**How it would work:**
- Simulates `LiquidCrystal` and `LiquidCrystal_I2C` libraries.
- Shows text, cursor position, and scrolling on the canvas.
- Two variants: 4-pin parallel (GPIO) and I2C backpack.

---

### Feature 11 — 7-Segment Display
**What it is:** A single-digit 7-segment display showing numbers 0–9 and basic letters.

**Why it matters:** Teaching binary/decimal encoding with a 7-segment is a classic lab exercise in every electronics course. Students learn how bits map to physical segments.

---

### Feature 12 — DC Motor with Motor Driver (L298N / L9110)
**What it is:** A DC motor component (animated spinning arrow) with a companion motor driver module.

**Why it matters:** Robotics projects are extremely motivating for students. Even a simple "spin motor left/right" project teaches `digitalWrite` direction and PWM speed control in context.

---

### Feature 13 — Breadboard
**What it is:** A visual breadboard on the canvas with shared-row connections, where students can plug component pins into rows.

**Why it matters:** A breadboard teaches the shared-node connection concept that all physical kits use. Without it, students moving from the simulator to real hardware don't understand how rows work.

**How it would work:**
- Drag a breadboard onto the canvas.
- Plug component "legs" into breadboard rows — connections are made automatically between pins in the same row.
- Power rails (red/blue) auto-connect to VCC/GND when wired.

---

## 🌐 Connectivity Simulation

### Feature 14 — Wi-Fi Simulation (ESP32)
**What it is:** Simulate the ESP32's Wi-Fi stack with mock `WiFi.begin()`, `WiFi.status()`, and simple HTTP GET/POST calls returning configurable dummy JSON responses.

**Why it matters:** Wi-Fi is a core ESP32 feature and many beginner IoT projects depend on it. Currently there is no way to simulate any network code, so an entire category of sketches cannot be tested.

**How it would work:**
- A "Wi-Fi Config" panel where the student sets an SSID/password and simulates connection success or failure.
- `WiFi.begin()` triggers a 1-second simulated connection delay.
- `WiFi.status()` returns `WL_CONNECTED`.
- `HTTPClient.GET("url")` returns a user-configured mock JSON string shown in the serial monitor.
- A small Wi-Fi strength badge appears on the ESP32 component when connected.

---

### Feature 15 — EEPROM / Persistent Storage Simulation
**What it is:** Simulate `EEPROM.read()`, `EEPROM.write()`, and `EEPROM.commit()` so values persist between simulation runs (stored in `localStorage`).

**Why it matters:** Data logging, settings storage, and counter-across-reboot are common beginner projects that currently cannot be tested because every simulation run starts fresh.

---

### Feature 16 — Hardware Interrupt Simulation
**What it is:** Simulate `attachInterrupt(pin, ISR, RISING/FALLING/CHANGE)` for buttons, PIR sensors, and other digital inputs.

**Why it matters:** Interrupts are introduced early in embedded programming courses. Currently all input is polled in the loop — interrupt-driven code simply doesn't work in the simulator.

---

## 🏫 Classroom & Teacher Features

### Feature 17 — Challenge / Quiz Mode
**What it is:** A mode where the student is given a goal ("Make the LED blink every 500ms" or "Display the DHT22 temperature on the OLED") and the simulator automatically verifies if they achieved it.

**Why it matters:** This turns the simulator into a self-grading exercise tool — students get instant feedback and teachers can assign challenges without manual review.

**How it would work:**
- Teacher defines a challenge: component layout, expected pin behavior over time, expected serial output pattern.
- Student builds and runs their circuit.
- Simulator compares observed behavior against the challenge spec.
- Shows a **✓ Challenge Complete!** toast with a score, or **✗ Not quite — LED blinked at 1000ms** with a hint.

---

### Feature 18 — Teacher Dashboard (Share Code)
**What it is:** A shareable project URL that encodes the full project state (components, wires, code) in a compressed URL hash or generates a short code.

**Why it matters:** Teachers could share pre-wired starter projects with students by just pasting a link, instead of distributing JSON files. Students could share their completed work with teachers for review.

**How it would work:**
- "Share Project" button generates a URL like `sensorshub.tech/?p=abc123`.
- Opening that URL restores the full project state automatically.
- Works as a read-only view or editable fork.

---

### Feature 19 — Simulation Recording & Playback
**What it is:** Record a full simulation run (component states, pin values, serial output, component interactions) and play it back later.

**Why it matters:** Teachers can record a "correct answer" demonstration and show it in class. Students can record their project running and submit it as evidence of completion without the teacher needing to run the sketch themselves.

---

### Feature 20 — Project Gallery / Template Library
**What it is:** A built-in gallery of community-contributed or professor-approved project templates beyond the current 3 starter lessons.

**Why it matters:** A richer starting point library reduces the "blank canvas anxiety" that beginners feel. Categories like "Lighting", "Sensors", "Display", "IoT", "Robotics" make it easy to explore.

---

## 🎨 Canvas & Workspace Improvements

### Feature 21 — Canvas Grid & Component Snap-to-Grid
**What it is:** An optional grid overlay on the canvas with snap-to-grid alignment for components.

**Why it matters:** Neatly aligned components produce cleaner wire routes and are easier to read and share. Right now, components can be placed at any pixel position, often producing messy-looking diagrams.

---

### Feature 22 — Component Grouping & Locking
**What it is:** Select multiple components, right-click → "Group" to move them together as a unit. Right-click → "Lock" to prevent accidental moves.

**Why it matters:** Large projects are painful to rearrange because components and wires must be moved individually. Grouping is essential for organizing a complex canvas.

---

### Feature 23 — Canvas Annotations (Sticky Notes)
**What it is:** A text note component that students can place anywhere on the canvas with a custom label (e.g. "Connect this to 3.3V", "Signal wire", "Don't forget GND").

**Why it matters:** Teachers can annotate partially-built projects to give instructions. Students can annotate their own work to explain their design decisions.

---

### Feature 24 — Export Canvas as Image (PNG / SVG)
**What it is:** A "Export Circuit Image" button that renders the current canvas to a PNG or SVG file for submission, documentation, or printing.

**Why it matters:** Students often need to include a circuit diagram in a lab report. Currently they can only screenshot manually. A proper export function would produce a clean, full-resolution image.

---

### Feature 25 — Wire Labels / Signal Names
**What it is:** Double-click a wire to give it a signal name label (e.g. "DATA", "CLK", "TRIG") that floats above the wire on the canvas.

**Why it matters:** In complex circuits with many wires, labels help both the student and the teacher understand which wire carries which signal — a standard practice in real schematic design.

---

## 📦 Project & Code Management

### Feature 26 — Code Snippets / Template Insertion
**What it is:** A snippet panel in the code editor with one-click insertable code blocks for common patterns.

**Why it matters:** Beginners spend a lot of time looking up syntax for `Serial.begin()`, `analogRead()`, `dht.readTemperature()` etc. A snippet panel eliminates copy-paste errors and speeds up learning.

**Example snippets:**
- `Setup Serial` → inserts `Serial.begin(115200);`
- `Read DHT22` → inserts full temperature/humidity read block
- `Blink LED` → inserts full blink loop
- `Servo Sweep` → inserts servo sweep loop

---

### Feature 27 — Code Auto-Complete (Basic IntelliSense)
**What it is:** While typing in the editor, show a dropdown of completions for known Arduino/MicroPython functions, variable names, and library methods.

**Why it matters:** Auto-complete dramatically reduces typos and teaches API names as students work. Even a lightweight implementation covering `Serial.`, `pinMode`, `digitalWrite`, `analogRead`, `delay` would have a large impact.

---

### Feature 28 — Project Version History
**What it is:** Auto-saved snapshots of the project at key moments (every 5 minutes, or every Run press) stored in `localStorage`, browsable as a timeline.

**Why it matters:** Students frequently break working code and want to go back. The current 50-step undo history covers canvas changes but not code changes over a session.

---

## ♿ Accessibility & Inclusivity

### Feature 29 — High Contrast / Color Blind Mode
**What it is:** A theme toggle that switches to a high-contrast palette and replaces color-coded wire types (red/green/blue) with distinct patterns or labels.

**Why it matters:** Red-green color blindness affects ~8% of males. Currently the wire color system (red = VCC, green = GPIO, brown = GND) is invisible to colorblind students.

---

### Feature 30 — Keyboard-Only Navigation Mode
**What it is:** Full keyboard control for placing components, connecting wires, and running simulations — no mouse required.

**Why it matters:** Students using tablets with keyboards, assistive technologies, or low-precision touchscreens need an alternative to mouse-driven interactions.

---

### Feature 31 — Localization / Multi-language Support
**What it is:** UI language support beyond English, starting with Filipino (Tagalog) given the university context.

**Why it matters:** As a tool designed at the University of Eastern Pangasinan, Filipino-language support would make the simulator dramatically more accessible to students who are more comfortable in their native language. Help text, error messages, and component labels could all be translated.

---

## Implementation Priority Table

| Priority | # | Feature | Effort | Impact |
|----------|---|---------|--------|--------|
| 🔴 Must-have | 7 | Resistor component | Low | High |
| 🔴 Must-have | 1 | Live Variable Watch Panel | Medium | Very High |
| 🔴 Must-have | 5 | Serial Plotter | Medium | Very High |
| 🟠 High | 2 | Step-Through Debugger | High | Very High |
| 🟠 High | 3 | Pin State Overlay on Board | Medium | High |
| 🟠 High | 8 | Potentiometer Component | Low | High |
| 🟠 High | 10 | LCD 16×2 Display | Medium | High |
| 🟠 High | 26 | Code Snippets Panel | Low | High |
| 🟠 High | 24 | Export Canvas as PNG | Low | High |
| 🟠 High | 20 | Project Gallery / Template Library | Medium | High |
| 🟡 Medium | 4 | Timing / Signal Diagram | High | High |
| 🟡 Medium | 6 | Component State Dashboard | Low | Medium |
| 🟡 Medium | 9 | NeoPixel RGB Strip | Medium | High |
| 🟡 Medium | 12 | DC Motor + Driver | Medium | High |
| 🟡 Medium | 13 | Breadboard Component | High | Very High |
| 🟡 Medium | 14 | Wi-Fi Simulation (ESP32) | High | High |
| 🟡 Medium | 15 | EEPROM Simulation | Low | Medium |
| 🟡 Medium | 16 | Hardware Interrupt Simulation | Medium | High |
| 🟡 Medium | 17 | Challenge / Quiz Mode | High | Very High |
| 🟡 Medium | 18 | Shareable Project URL | Medium | High |
| 🟡 Medium | 21 | Canvas Grid + Snap-to-Grid | Low | Medium |
| 🟡 Medium | 22 | Component Grouping | Medium | Medium |
| 🟡 Medium | 23 | Canvas Sticky Note Annotations | Low | Medium |
| 🟡 Medium | 25 | Wire Labels / Signal Names | Low | Medium |
| 🟡 Medium | 27 | Code Auto-Complete | High | High |
| 🔵 Nice-to-have | 11 | 7-Segment Display | Medium | Medium |
| 🔵 Nice-to-have | 19 | Simulation Recording & Playback | High | Medium |
| 🔵 Nice-to-have | 28 | Project Version History | Medium | Medium |
| 🔵 Nice-to-have | 29 | High Contrast / Color Blind Mode | Low | Medium |
| 🔵 Nice-to-have | 31 | Filipino Language Support | Medium | High |
| 🔵 Nice-to-have | 30 | Keyboard-Only Navigation | High | Medium |

---

## Quick-Win Highlights (Low Effort, High Impact)

If you want to ship meaningful improvements fast, these 5 can each be done in a day or two:

1. **Resistor component** — purely visual, no logic needed, huge pedagogical value.
2. **Serial Plotter** — the serial output parser already exists; just add a canvas graph renderer.
3. **Code Snippets panel** — a static list of string templates with an insert button.
4. **Export Canvas as PNG** — `canvas.toDataURL('image/png')` already works in-browser.
5. **Component State Dashboard** — iterate `components[]` and display `comp.state` values in a sidebar.

---

*Enhancement proposals by Antigravity (Claude Sonnet 4.6 Thinking) — November 21, 2026*
*See also: [SIMULATOR_AUDIT.md](./SIMULATOR_AUDIT.md) for bugs and existing-feature improvements.*
