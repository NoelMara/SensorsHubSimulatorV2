# SensorsHub Simulator — Full Audit Report
**Date:** November 21, 2026
**Project:** SensorsHub Simulator (V16-Debugging)
**University:** University of Eastern Pangasinan

> Analysis based on reading all source files: `index.html`, `simulator.js` (4,575 lines), `interaction.js` (2,332 lines), `drawing.js` (3,570 lines), `components.js` (923 lines), `lessons.js`, `LibraryRegistry.js`, `libraries/`, `style.css`, `helpTemplate.js`.

---

## Table of Contents
1. [🔴 Bugs That Affect Correctness](#-bugs-that-affect-correctness)
2. [🟠 Weaknesses / Missing Features](#-weaknesses--missing-features-high-impact)
3. [🟡 Polish / UX Improvements](#-polish--ux-improvements)
4. [🟢 What's Already Strong](#-whats-already-strong)
5. [Priority Order for Next Work](#priority-order-for-next-work)

---

## 🔴 Bugs That Affect Correctness

### Bug 1 — `while` / `for` loop cap is only 1,000 iterations (silent freeze risk)
- **File:** `simulator.js` ~Line 2061–2088
- **Severity:** High

Any beginner sketch that counts beyond 1,000 iterations hits the cap and throws a confusing runtime error mid-simulation instead of simply running.

`millis()`-based loops like `while(millis() < 5000)` will always fail because simulated `millis()` grows with real wall-clock time, not loop tick count — meaning the condition becomes true almost immediately.

**Fix:** Instead of counting iterations, check elapsed CPU time (e.g. `Date.now() - loopStart > 50ms`) so real infinite-blocking loops are still caught, but legitimate large counters are not.

---

### Bug 2 — `resolvePin` does not handle `const int` / `constexpr` variables
- **File:** `simulator.js` ~Line 436–456
- **Severity:** High

If `const int LED = 2;` is stored differently from plain `int` variables in the variable bucket, `resolvePin` returns `null` and `digitalWrite` silently does nothing — the LED never lights up and the student has no idea why.

**Fix:** Normalize `const int`, `const uint8_t`, `constexpr` etc. into the same variable bucket during sketch parsing.

---

### Bug 3 — `parseContent` has a double-quote detection block duplicated
- **File:** `simulator.js` ~Line 659–663
- **Severity:** Medium

The `startsWith('"') && endsWith('"')` check appears **twice** in the same function. The second run is unreachable in most paths and can shadow correct string slicing, potentially corrupting printed string values that contain escaped characters like `\n` or `\"`.

**Fix:** Remove the duplicate block and consolidate string detection into a single early-exit check.

---

### Bug 4 — `evalCondition` falls back to `false` on parse failure — no warning
- **File:** `simulator.js` ~Line 1539–1545
- **Severity:** High

If the regex whitelist (`[\d\s<>=!&|.()+\-*/%A-Za-z_"',\\]+`) doesn't match, `evalCondition` silently returns `false`. Conditions using valid Arduino operators like `^` (XOR), `~` (bitwise NOT), or complex multi-part expressions silently evaluate as false, causing infinite or completely skipped loops with no feedback to the student.

**Fix:** Emit a serial warning like `Warning: could not evaluate condition "<expr>"` before returning false.

---

### Bug 5 — `handleTryBlock` can crash the simulator tab on a bare `try` with no catch
- **File:** `simulator.js` ~Line 1969–1973
- **Severity:** Critical

The catch branch references `catchBlock.bodyIndices` but `catchBlock` is only assigned inside the `if (hasCatch)` block. A sketch that has `try { }` with no corresponding catch body reaches this code path and throws a JavaScript `ReferenceError`, crashing the **entire simulator tab** — the student loses all unsaved work.

**Fix:** Guard with `if (hasCatch && catchBlock)` before referencing `catchBlock.bodyIndices`.

---

### Bug 6 — `loadStarterLesson` wipes canvas with no confirmation
- **File:** `lessons.js` ~Line 103–146
- **Severity:** High

Clicking any lesson in the Lessons menu immediately wipes all current components and wires with no "Are you sure?" prompt. `saveState()` is called before the wipe, but students don't know their work survives only via undo history, and the status bar gives no indication.

**Fix:** Show a "Replace current project?" confirmation dialog when the canvas is non-empty, with Confirm / Cancel options.

---

### Bug 7 — Wire routing: 8-pass obstacle avoidance silently fails with crowded layouts
- **File:** `interaction.js` ~Line 301–345
- **Severity:** Medium

`computeAutoWaypoints` runs a maximum of 8 passes. With 3+ components packed closely together, the wire can exhaust its passes and still visually cross component bodies. No fallback warning is shown to the user — the wire appears valid but clips through hardware graphics.

---

### Bug 8 — Joystick dual-axis `analogRead` reads only the first axis match and breaks
- **File:** `simulator.js` ~Line 1030–1046
- **Severity:** Medium

`readAnalogPinValue` does `break` after finding a VRX match. If a sketch wires both VRX and VRY and reads them in one loop iteration, the second `analogRead(pin)` call returns 0. Multi-axis joystick sketches misbehave silently with no error.

**Fix:** Remove the early `break` after `vrxMatch` and let each `analogRead(pin)` call independently resolve the axis connected to that specific pin number.

---

## 🟠 Weaknesses / Missing Features (High Impact)

### Weakness 1 — Only 3 Starter Lessons, all ESP32-only, all Arduino
- **File:** `lessons.js`

The Lessons menu has only 3 entries: Blink, DHT22, HC-SR04. All are for ESP32, all use Arduino `.ino`. There are **zero** Pico lessons, **zero** MicroPython lessons, and **zero** lessons for Servo, Buzzer, Joystick, PIR, LDR, OLED, or Flame sensors — all of which are fully simulated and working. This is the most impactful gap for a classroom tool.

**Suggested additions:**
- Pico LED Blink (MicroPython)
- ESP32 Servo Sweep (Arduino)
- ESP32 Buzzer Tone (Arduino)
- ESP32 OLED "Hello World" (Arduino)
- ESP32 PIR Motion Alert (Arduino)
- ESP32 LDR Light Meter (Arduino)
- ESP32 Joystick Serial Monitor (Arduino)
- Pico DHT22 Temperature (MicroPython)

---

### Weakness 2 — No MicroPython starter lessons despite full runtime support
- **File:** `lessons.js`

Every lesson's `.py` field is an empty string `''`. The MicroPython runtime in `simulator.js` is fully implemented and supports `machine.Pin`, `machine.ADC`, `machine.PWM`, `dht`, `ssd1306`, and more — but students in MicroPython mode get no guided starting point whatsoever.

---

### Weakness 3 — Code editor has no line-error highlighting for most errors
The `updateExecutionHighlight` mechanism is wired up for execution tracing but runtime errors (wiring errors, unsupported calls, type errors) are reported only in the status bar or connection alert banner. The offending line in the editor is **not highlighted red**. For a beginner this is very confusing — they see an error message but have no idea which line caused it.

---

### Weakness 4 — No resistor component
Beginners learn LED circuits with a current-limiting resistor. The simulator omits it entirely, so students learn a wiring habit (LED directly to GPIO) that will **damage real LEDs** on physical hardware. Even a visual-only resistor component with a drag-to-place workflow and a wiring hint would be highly valuable.

---

### Weakness 5 — No breadboard / jumper visual
The canvas allows component-to-component direct wiring, but there is no breadboard to teach the shared-row connection concept that all beginner electronics kits use. Students moving from your simulator to real hardware won't understand why their physical circuit doesn't work.

---

### Weakness 6 — Simulation speed is not configurable
The execution interval is fixed (setInterval tick). Students who want to slow down the loop to watch each step execute, or speed it up for a timing-heavy sketch, have no control.

**Fix:** Add a **speed slider** (Slow / Normal / Fast) to the toolbar so students can step through their sketch at a comfortable pace during debugging.

---

### Weakness 7 — `analogWrite` / PWM duty cycle does not affect LED brightness
- **File:** `simulator.js` ~Line 1096–1148

`writePWMValue` correctly updates servo angle and buzzer state, but `updateLEDsOnPin` treats any duty > 0 as fully ON. LEDs connected via PWM pins (`analogWrite(pin, 128)`) appear full-brightness instead of half-brightness. A very common beginner project — the LED fade — produces visually incorrect output in the simulator.

---

### Weakness 8 — Multiple MCU placement silently breaks all simulation
- **File:** `simulator.js` ~Line 83–91

`getActiveMCUComponent()` returns `null` when 2 or more MCUs are on the canvas, and all pin resolution falls back silently to defaults or does nothing. No warning is shown when a second MCU is placed, leaving users completely confused why nothing works.

**Fix:** Show a toolbar warning badge like `⚠ Multiple MCUs — remove one to simulate` when more than one MCU is detected.

---

## 🟡 Polish / UX Improvements

| # | Area | Issue & Suggested Fix |
|---|------|-----------------------|
| 1 | **Serial Monitor** | No line limit — unbounded growth causes layout shift and performance drop on long runs. Add auto-scroll + a maximum of 500 lines (auto-trim oldest). |
| 2 | **Wire tool** | No documented way to cancel a wire-in-progress. The wire tip toast mentions bends and double-clicks but never mentions pressing **Escape** to abort. Add Escape handling and document it. |
| 3 | **Undo/Redo buttons** | No visual counter or greyed-out state when history is empty. Users don't know undo is available without pressing it. Show badge like `↩ 5`. |
| 4 | **Zoom** | No "Fit all" / zoom-to-fit button. Large projects drift off-screen and there is no quick way to re-center everything. |
| 5 | **Component labels** | Components can't be renamed by the user. If a student places 3 LEDs they all appear as "LED" in error messages — no way to distinguish them. Add a double-click to rename feature. |
| 6 | **Code panel** | The code/sim panel split is not user-resizable on desktop (no drag handle). The fixed 50/50 split wastes space on wide monitors and is too cramped on smaller ones. |
| 7 | **Canvas pan** | No dedicated pan mode (middle-mouse drag or two-finger swipe without pinch). Navigating large canvases requires repeated zoom-out/in. |
| 8 | **Project save** | No last-saved timestamp badge in the UI. All browser-downloaded files get the same filename, making version tracking difficult for students managing multiple project iterations. |
| 9 | **Mobile palette** | On touch devices, `addComponent()` fires on tap but components teleport to a default canvas position with no visual indicator of where they will land. |
| 10 | **Keyboard shortcuts** | Shortcuts like `W` (Wire), `M` (Move), `D` (Delete), `Ctrl+Z` (Undo) exist but are only discoverable via title attributes. A keyboard shortcut reference panel or overlay would help. |

---

## 🟢 What's Already Strong

- **Beautiful, polished dark UI** with mode-colour theming: Arduino = blue, MicroPython = green. The CSS variables and snake-light animations are professional-grade.
- **Sophisticated wire routing** — port-aware routing, grid-orthogonal fallback, lane staggering, wire nudge system, segment drag — far above typical student simulators.
- **Pin tooltips on hover** are detailed, well-formatted, and show connection status.
- **Library emulation** for DHT, Servo, SSD1306, Wire is well-structured and genuinely usable.
- **Auto-save / recovery dialog** is a great safety net for student work.
- **Spark canvas animation** when connecting wires adds satisfying visual feedback.
- **`try/catch` block execution** in the sketch interpreter is an impressive and rare feature.
- **Wiring validation** — the circuit check and missing-pin alerts are genuinely useful for beginners.
- **Mobile tab bar** (Studio / Code tabs) shows thoughtful consideration of tablet/phone use.

---

## Priority Order for Next Work

| Priority | # | Item | Effort |
|----------|---|------|--------|
| 🔴 Critical | Bug 5 | Fix bare `try {}` crash — guard `catchBlock` reference | Low |
| 🔴 High | Bug 1 | Fix `while`/`for` loop iteration cap → use elapsed-time guard | Low |
| 🔴 High | Bug 6 | Add canvas-wipe confirmation before lesson load | Low |
| 🟠 High | Bug 4 | Warn on unrecognized `evalCondition` expressions | Low |
| 🟠 High | Weak 1–2 | Add 5–7 more starter lessons, include Pico + MicroPython | Medium |
| 🟠 High | Weak 7 | PWM → LED brightness fade visual | Medium |
| 🟠 Medium | Weak 6 | Add simulation speed slider | Medium |
| 🟡 Medium | Bug 8 | Fix joystick dual-axis analogRead early `break` | Low |
| 🟡 Medium | Polish 1 | Serial monitor line cap + auto-scroll | Low |
| 🟡 Medium | Polish 4 | Zoom-to-fit button | Low |
| 🟡 Low | Weak 8 | Multiple MCU warning badge | Low |
| 🟡 Low | Weak 3 | Line-error highlighting in code editor | High |
| 🟡 Low | Polish 6 | Resizable code/sim panel split | Medium |

---

*Report generated by Antigravity (Claude Sonnet 4.6 Thinking) — November 21, 2026*

---

## See Also

📄 **[SIMULATOR_ENHANCEMENTS.md](./SIMULATOR_ENHANCEMENTS.md)** — Proposed new features and enhancements beyond bug fixes (31 features across Debugger Tools, New Components, Classroom Features, Connectivity Simulation, Canvas Improvements, and more).
