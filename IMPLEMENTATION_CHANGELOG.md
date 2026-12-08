# SensorsHub Simulator — Implementation Changelog

This file records all implemented changes, tests, and browser testing instructions.

## Physical USB controls

- Fixed the ESP32 USB buzzer lesson so commands such as `BUZZER 1000 250` preserve the full frequency value instead of dropping its first digit.
- Kept LED and buzzer pin-mismatch details beside their affected controls instead of replacing the main USB connection status.

## Simulator loop safety

- Reset temporary `while`-loop execution state when starting or stopping a simulation.
- Added a safety limit and direction checks for preprocessing simple `for` loops so malformed or extremely large loops cannot freeze the browser.

## Simulator buzzer timing

- Added automatic stopping for `tone(pin, frequency, duration)` after the requested duration, with timers cleared by `noTone()` and Stop.

## ESP32 analog pins

- Added `VP`/`VN` aliases for ESP32 analog input reads (`GPIO 36`/`GPIO 39`) and their virtual wiring names.

## Circuit safety checks

- Added warnings for obvious power mistakes such as `VCC`/`3V3` connected to ground or to a signal pin, and blocked Run for those invalid connections.
- Added a simulator script cache version so circuit-safety updates load after a browser refresh.
- Made manual circuit validation use the same `Cannot run` wording as the Run safety check.
- Updated the successful validation message to confirm both pin completeness and power-connection checks.
- Added detection for ground pins incorrectly connected to GPIO or other signal pins.
- Changed the successful validation message to the beginner-friendly `No wiring problems found`.
- Changed the success toast to the shorter `Circuit is Ready` while keeping the detailed status text.

## Physical ESP32 GPIO documentation

- Clarified that GPIO15 is the default USB Companion LED pin, not a permanent requirement.
- Added instructions explaining how to change `LED_PIN`, move the physical LED, and upload the sketch again for another GPIO.

## Code Review Item 15 — Physical hardware menu structure

- Placed the Connect ESP32 button directly inside the Physical hardware menu section.
- Removed the startup script that moved the button and replaced its click handler after page load.
- Preserved the existing Connect/Disconnect behavior and menu appearance.

## Physical ESP32 buzzer control

- Added a buzzer control to the physical ESP32 panel with adjustable frequency and duration.
- Added a separate `ESP32 USB Buzzer` lesson so the original LED-only lesson remains unchanged.
- Added `BUZZER <frequency> <duration>` command handling to the buzzer lesson.

## USB lesson naming clarification

- Renamed the beginner-facing LED lesson from `ESP32 USB Companion` to `ESP32 USB LED Control`.
- Explained that the lesson code is uploaded to the ESP32 so the website can control the real LED over USB.
- Kept the internal lesson key unchanged so existing lesson loading continues to work.
- Replaced the LED-only connection instructions with reusable setup steps for the LED, buzzer, and future physical controls.

## ESP32 connection handshake

- The browser now sends `PING` after opening the USB port.
- The LED and buzzer USB lessons reply with `PONG`.
- LED and buzzer controls stay disabled until the expected reply is received.
- A clear status message appears when the correct SensorsHub lesson is not detected.

## ESP32 USB button input

- Added a separate `ESP32 USB Button` lesson using GPIO 4 with the internal pull-up resistor.
- Added live `BUTTON 1` / `BUTTON 0` parsing for the physical panel.
- The button state appears in the Serial Monitor and as `PRESSED` or `RELEASED` in the panel.
- Changed the button lesson output from numeric `0`/`1` values to beginner-friendly `PRESSED`/`RELEASED` text.
- Made the button lesson report its initial state, including when the button is already held during connection.
- Changed the panel from `Not connected` to `Waiting for button` after the USB handshake succeeds.
- Removed the duplicated capability summary so the actual control rows have more visible space.
- Uses GPIO 26 as the default buzzer pin and clamps values to safe demo ranges.

## Code Review Item 12 — Physical USB command queue

- Serialized ESP32 USB writes so only one Web Serial writer is active at a time.
- Coalesced pending `LED_PWM` slider commands so rapid dragging keeps only the newest brightness value.
- Added a 120 ms trailing debounce so continuous slider movement waits until the user pauses, then sends only the newest brightness value.
- Cleared pending commands when disconnecting to prevent stale writes after the ESP32 is unplugged.

## Code Review Item 13 — Unexpected ESP32 USB disconnect

- Added a Web Serial disconnect listener for unplugging the ESP32 while idle.
- Reused the bridge cleanup behavior to clear the port, reader, pending commands, and connected status.
- Kept the controls disabled and reconnectable without refreshing the page.

## Code Review Item 14 — Physical LED brightness synchronization

- Changed the physical ON/OFF controls to use `LED_PWM` consistently.
- ON now uses the current brightness slider value, while OFF sends PWM 0.
- Prevented the physical LED from jumping to full brightness when the slider is set lower.

## Code Review Item 11 — Help documentation sync

- Updated the Help instructions to point beginners to `More → { } Editor`.
- Clarified that Component State is visible by default on desktop and can be shown or hidden from More.
- Clarified that Serial Monitor, Serial Plotter, and Component State can be dragged on desktop, while the ESP32 Control Panel stays fixed.

## Code Review Item 10 — Servo pin initialization

- Initialized Servo PWM, VCC, and GND pin coordinates when the component is created, matching the drawn connector layout before the first canvas redraw.
- Prevented immediate wiring, hit testing, or project handling from seeing all Servo pins at the same temporary position.

## Code Review Item 9 — Runtime input Undo isolation

- Stopped live sensor sliders, button presses, switch toggles, joystick input, and similar testing controls from creating Undo entries.
- Kept Undo history for permanent circuit edits such as moving components, wiring, deleting, and changing wire colors.

## Maintenance — ESP32 USB reconnect reliability

- Reset the Web Serial bridge state when the ESP32 disconnects unexpectedly.
- Close and clear a dropped port so the user can connect the ESP32 again without refreshing the page.
- Clear stale buffered serial text during a new connection or disconnect.
- Prevent overlapping connect, disconnect, and command writes from racing each other.
- Report failed LED commands as a USB disconnect instead of leaving the panel falsely marked as connected.
- Removed dragging from the large ESP32 Control Panel so it stays fixed and easier to use.
- Removed the leftover grab cursor from the fixed ESP32 Control Panel header.
- Added a mock Web Serial regression test covering connection, LED commands, brightness, disconnect, and port cleanup without physical hardware.
- Made wire color changes appear immediately while saving only one Undo entry for the complete color-picker action.
- Delayed wire-bend Undo history until the diamond handle actually moves, so clicking a wire diamond without moving it creates no Undo entry.
- Delayed component-move Undo history until the component actually moves, so clicking a component without moving it creates no Undo entry.
- Made Code Variables dashboard names and values render as literal text, so values such as `<hello>` no longer disappear as HTML.
- Made Component State rows use safe text nodes and event listeners while preserving click and keyboard focus behavior.

## Maintenance — LED burnout timing consistency

- Matched the LED drawing warning threshold to the simulator's 8-second burnout timer.
- Prevented an unsafe LED from being shown as burned out at 3 seconds while the execution engine still treated it as active until 8 seconds.
- Fixed the SW-420 Component State display to use its actual `triggered` vibration state instead of the unrelated `detected` field.
- Changed the HW-201 red IR pulse and receiver animation to appear only when the sensor is triggered, not while it is clear.
- Stopped an active simulation before clearing the canvas, restoring recovery data, or loading a project file.
- Reset temporary component activity when loading a project while preserving the circuit, code, and adjustable sensor values.
- Made `#define` ignore trailing `//` comments and ignore commented-out definitions when extracting replacement values.
- Made `analogWrite()` and `ledcWrite()` evaluate arithmetic expressions such as `255 - brightness` and `value / 2`.

## Prototype — USB Web Serial ESP32 Control

### Changes

- Added `device-bridge/physicalBridge.js` for browser-to-ESP32 USB communication using Web Serial.
- Added a **Connect ESP32** action inside the More menu.
- Added a glass Physical ESP32 control panel with connection status, LED toggle, and brightness control.
- Added a clear panel title and beginner instruction explaining the USB Companion lesson.
- Kept the ESP32 USB lesson in the desktop-only USB lesson tab and hid that tab on mobile devices.
- Kept the menu roles separate: More contains Connect ESP32 and ESP32 Control Panel under Physical hardware.
- Added a complete beginner instruction inside the control panel.
- Matched the ESP32 Control Panel glass styling to Component State, including transparency, blur, border, header, and shadow.
- Matched Serial Monitor and Serial Plotter to the same Component State glass styling.
- Made the ESP32 Control Panel toggle open/closed from More and draggable by its header on desktop.
- Added a desktop-only USB lesson tab for the ESP32 USB Companion sketch and upload instructions.
- Moved the ESP32 Control Panel into a Physical hardware section below Connect ESP32 in More.
- Moved Connect ESP32 into the same Physical hardware section as the control panel.
- Removed the control panel from the Serial menu and compacted its content into a two-column desktop layout.
- Replaced the state-dependent LED toggle with separate explicit LED ON and LED OFF buttons.
- Made LED ON restore full brightness when the slider is at 0%, and made ON/OFF use PWM consistently.
- Added an **ESP32 USB Companion** lesson containing the same uploadable sketch for copying.
- Added beginner comments to the USB Companion sketch explaining upload, USB commands, and PWM brightness values.
- Made the USB Companion lesson automatically place and wire an ESP32, resistor, and red LED on GPIO 15.
- Added `LED_PWM` support for changing the real LED brightness.
- Changed the physical companion LED pin from GPIO 2 to GPIO 15.
- Added serial feedback for commands sent to the board and replies from the ESP32.
- This USB version does not require an IP address, Wi-Fi bridge, or Blynk.

### First test

1. Open **Lessons → ESP32 USB Companion** and copy its code into Arduino IDE.
2. Close Arduino Serial Monitor before connecting the browser.
3. Open SensorsHub in Chrome or Edge.
4. Open **More → Connect ESP32**, choose the ESP32 port, then use the LED commands.

## Batch 22 — PIR `for` Loop Test Lesson

### Changes

- Added an `ESP32 PIR For Loop Test` starter lesson with the PIR component already placed and wired to GPIO 27.
- Added ready-to-run code that samples the PIR three times, prints the sample number, reports motion state, and prints `Finished 3 samples`.
- Added a focused runtime regression test for `for` loop continuation across a simulated delay.
- Kept `for` loops containing `delay()` in structured runtime execution instead of pre-expanding them, preserving the current iteration when the simulator resumes.

## Batch 01 — Core Correctness Fixes

**Date:** 2026-11-30

### Changes

- Guarded the try/catch executor so a bare `try {}` cannot reference an undefined catch block.
- Replaced the fixed 1,000-iteration `while` and `for` safety cap with a 50 ms execution budget.
- Added a serial/status warning when a condition cannot be evaluated.
- Added confirmation before loading a starter lesson over an existing project.
- Added PWM brightness state to LEDs and updated the LED renderer to display partial brightness.
- Confirmed that const-style declarations use the existing shared variable bucket and resolve named pins correctly.

### Verified audit items

- The reported duplicate quote-detection block was not present in the current `parseContent` implementation.
- The joystick reader already resolves VRX and VRY independently for each requested MCU pin.

## Batch 02 — Large `for` Loop Fix

**Date:** 2026-11-30

### Problem

The sketch stopped at `999` because simple `for` loops were expanded before execution, and that preprocessing step still had the old 1,000-iteration limit.

### Change

Removed the outdated preprocessing limit so this sketch can reach `4999`:

```cpp
for (int i = 0; i < 5000; i++) {
  Serial.println(i);
}
```

## Batch 03 — LED Visual Redesign

**Date:** 2026-11-30

### Changes

- Replaced the simple circular LED graphic with a rounded glass-dome body.
- Added powered and unpowered glass gradients.
- Added a brightness-scaled colored glow.
- Added a glass highlight and lower rim detail.
- Improved the metal leg connection points while preserving `+` and `-` labels.
- Changed the status text from only `ON/OFF` to a brightness percentage when powered.
- Preserved existing pin positions, wiring behavior, component state, and simulator logic.

### Reference refinement

- Reviewed real 5 mm through-hole LED references.
- Refined the body into a curved clear-dome silhouette with a flat lower edge.
- Added a reflector-style highlight and more realistic lead proportions.
- Kept the component as code-drawn artwork so it remains scalable and color-aware.
- Adjusted the glass opacity so low PWM values visibly produce a dim LED body instead of only a slightly weaker glow.

## Files changed across these batches

- `simulator.js`
- `drawing.js`
- `lessons.js`
- `tests/simulator_fixes.test.js`

## Tests

Run from the project folder:

```powershell
node tests/simulator_fixes.test.js
```

Also run JavaScript syntax checks:

```powershell
node --check simulator.js
node --check drawing.js
node --check lessons.js
```

## Browser testing

For the LED redesign:

1. Add an ESP32 and LED.
2. Connect LED `+` to `D2`.
3. Connect LED `-` to `GND`.
4. Run code using `analogWrite(2, 40)`, `analogWrite(2, 220)`, and `analogWrite(2, 0)`.
5. Confirm the LED changes between dim, bright, and off states.

For the large loop fix, run the 5,000-count sketch described in Batch 02 and confirm output continues beyond `999`.

## Batch 04 — Resistor Component

**Date:** 2026-11-30

### Changes

- Added a single fixed-value resistor component to the Peripherals palette.
- Added two wireable passive pins: `A` and `B`.
- Added a code-drawn resistor body with leads, color bands, value label, and wiring state.
- Kept the first version visual and wireable; electrical resistance behavior and automatic LED resistor validation remain future work.

### Browser test

1. Open the Peripherals category.
2. Add `Resistor`.
3. Place it between an ESP32 GPIO and an LED `+` pin.
4. Connect the LED `-` pin to GND.
5. Confirm both resistor ends can be wired and the `Resistor` label is visible.

### Resistor size and design adjustment

- Reduced the component footprint to `64 × 24`.
- Reworked the drawn resistor as a compact axial body measuring `34 × 12`.
- Reduced the bands, label, and lead lengths for more natural proportions.
- Kept both wire pins aligned with the resized component.

## Batch 05 — LED Resistor Connection Safety

**Date:** 2026-11-30

### Problem fixed

The simulator originally recognized only a direct `MCU pin → LED +` wire. When a resistor was placed between them, the LED did not light because the connection path was not understood.

### Changes

- Added support for the educational series path: `MCU pin → resistor → LED +`.
- Direct GPIO-to-LED connections now show a protection warning and keep the LED off.
- Added a visible `FAULT` state to the LED when it is missing a series resistor.
- A resistor is currently treated as a visual safety component; current and resistance calculations are not yet simulated.

### Browser test

Correct circuit:

```text
ESP32 D2 → Resistor A
Resistor B → LED +
LED − → ESP32 GND
```

This should allow the LED to light.

Incorrect circuit:

```text
ESP32 D2 → LED +
LED − → ESP32 GND
```

This should show a protection warning and keep the LED off.

## Batch 06 — Delayed Unsafe LED Burnout

**Date:** 2026-11-30

### Changes

- Direct GPIO-to-LED wiring now allows the LED to light briefly instead of failing immediately.
- Added a three-second simulated overheating period.
- During overheating, the LED gradually dims and shows `HOT`.
- After the timer expires, the LED becomes permanently `BURNED` for that component.
- The program continues running; only the unsafe LED stops working.
- Safe resistor wiring clears the temporary overheating state for an undamaged LED.
- The renderer also advances the burnout timer while the sketch is waiting in `delay()`, so the failure is visible even without another `digitalWrite()` call.
- Fixed the renderer so the temporary overheating warning does not turn the LED off immediately.
- Slowed the burnout period from 3 seconds to 8 seconds so the dimming effect is easier to observe.
- Restored visible `HOT` and `BURNED` labels beneath the LED body, with yellow and red status colors.
- Moved the `HOT`/`BURNED` status text to the right side of the LED so it no longer overlaps the metal legs or pin labels.

### Browser test

1. Connect `D2 → LED +` and `LED − → GND` without a resistor.
2. Run a sketch that keeps `D2` HIGH.
3. Confirm the LED lights, dims over about three seconds, then shows `BURNED`.
4. Confirm a warning recommends adding a `200 Ω` resistor.
5. Reset or replace the LED, then use `D2 → resistor → LED +` to verify normal operation.

## Batch 07 — Compact LED Safety Help

**Date:** 2026-11-30

### Changes

- Added a short `LED safety` card to the Help button’s Components tab.
- Added a short `Resistor` card explaining its two-sided connection.
- Kept the guidance next to the existing LED and component information instead of adding a long separate lesson.

### Browser test

Open **Help → Components** and confirm the LED safety and resistor cards are visible.

## Batch 11 — Simplified Resistor and Fade Lesson Naming

**Date:** 2026-11-30

### Changes

- Changed the visible component name to `Resistor`.
- Changed the stored resistor value to `200 Ω`.
- Updated the resistor color bands for the 200 Ω value.
- Renamed the fade lesson to `ESP32 LED Fade`.
- Updated the Lessons menu and Help cards to use the simpler names.
- Updated the Peripherals palette label to `Resistor`.

### Browser test

Confirm the palette shows `Resistor`, the component label shows `Resistor`, and the Lessons menu shows `ESP32 LED Fade`.

## Batch 09 — Safe LED Fade Starter Lesson

**Date:** 2026-11-30

### Changes

- Added the `Safe LED Fade with Resistor` starter lesson.
- Added it to the Lessons menu.
- Automatically places an ESP32, resistor, and red LED.
- Automatically wires `D2 → resistor → LED +` and `LED − → GND`.
- Includes a simple PWM example using values `40`, `220`, and `0`.

### Browser test

Open **Lessons → ESP32 LED Fade (Arduino)**, press **Run**, and confirm the LED changes brightness without overheating or burning out.

## Batch 10 — Safe Blink Lesson

**Date:** 2026-11-30

### Changes

- Updated the original Blink lesson to `ESP32 Safe LED Blink`.
- Added a 200 Ω resistor to its automatic circuit.
- Changed its wiring to `D2 → resistor → LED +` and `LED − → GND`.
- Kept the original blink code and learning goal.

### Browser test

Open **Lessons → ESP32 Safe LED Blink**, press **Run**, and confirm the LED blinks without showing an overheating warning.

## Batch 08 — Stop Simulation Cooling Fix

**Date:** 2026-11-30

### Problem fixed

Stopping the sketch left an overheating LED timer active, so an LED could burn after the code had already stopped.

### Changes

- Stopping the simulation now removes power from LEDs.
- An overheating but undamaged LED cools down and its burnout timer resets.
- A fully burned LED remains damaged until it is replaced or the project is reset.

### Browser test

1. Run an unsafe direct GPIO-to-LED circuit.
2. Stop the sketch while the LED is still `HOT`.
3. Run it again and confirm the timer starts over instead of burning based on the previous run.

## Batch 12 — Pico MicroPython Starter Lesson

**Date:** 2026-11-30

### Changes

- Added a `Pico LED Blink (MicroPython)` lesson to the Lessons menu.
- The lesson switches the editor to MicroPython mode and uses `Pin(2, Pin.OUT)` with `time.sleep()`.
- It automatically places a Pico, resistor, and LED.
- It automatically wires `GP2 → resistor → LED +` and `LED − → GND_0`.

### Browser test

Open **Lessons → Pico LED Blink (MicroPython)**, press **Run**, and confirm the LED blinks safely. The editor should show Python code instead of Arduino code.

## Batch 13 — Pico MicroPython LED Fade Lesson

**Date:** 2026-11-30

### Changes

- Added a `Pico LED Fade (MicroPython)` lesson.
- The lesson uses Pico PWM with `PWM(Pin(2))`, `freq()`, and `duty_u16()`.
- It automatically uses the same safe `GP2 → resistor → LED +` circuit as the Pico blink lesson.

### Browser test

Open **Lessons → Pico LED Fade (MicroPython)**, press **Run**, and confirm the LED gradually becomes brighter and dimmer. The editor should show MicroPython code.

## Batch 14 — Lesson Naming and More ESP32 Lessons

**Date:** 2026-11-30

### Changes

- Standardized the four original ESP32 lesson names with the `(Arduino)` format.
- Added `ESP32 Servo Sweep (Arduino)`.
- Added `ESP32 Buzzer Tone (Arduino)`.
- Added `ESP32 PIR Motion Alert (Arduino)`.
- Added automatic component placement and wiring for each new lesson.

### Browser test

Open each new lesson from the **Lessons** menu, press **Run**, and confirm the servo moves, the buzzer produces a tone, and the PIR lesson prints motion status in Serial. Use the PIR component control to change its motion state.

## Batch 15 — More Pico MicroPython Lessons

**Date:** 2026-11-30

### Changes

- Added `Pico DHT22 Temperature (MicroPython)` with automatic power, ground, and GP4 data wiring.
- Added `Pico Button Input (MicroPython)` using GP15 and a pull-down input.
- Added both lessons to the Lessons menu with automated checks.

### Browser test

Open each new Pico lesson, press **Run**, and use the DHT22 or button control on the canvas. Confirm the readings or button state appear in Serial.

## Batch 17 — Pico OLED Hello World Lesson

**Date:** 2026-11-30

### Changes

- Added `Pico OLED Hello World (MicroPython)`.
- The lesson uses the simulator's SSD1306 MicroPython support.
- It automatically wires OLED power, ground, SDA to GP4, and SCL to GP5.
- Added the lesson to the menu and automated tests.

### Browser test

Open **Lessons → Pico OLED Hello World (MicroPython)**, press **Run**, and confirm the OLED displays `Hello Pico!` and `SensorsHub`.

## Batch 18 — Organized Lesson Selection

**Date:** 2026-11-30

### Changes

- Grouped lessons under `ESP32 · Arduino` and `Raspberry Pi Pico · MicroPython` headings.
- Kept all existing lessons available.
- Added scrolling to the Lessons menu so the list remains usable as more lessons are added.
- Added automated checks for both lesson groups.

### Browser test

Open the **Lessons** menu and confirm the ESP32 and Pico lessons appear under separate headings. Scroll the menu and confirm every lesson remains selectable.

## Batch 16 — Custom Lesson Confirmation Popup

**Date:** 2026-11-30

### Changes

- Reused the existing Restore dialog design for lesson loading confirmation.
- Replaced the browser `window.confirm()` dialog with a themed popup.
- Added **Load lesson** and **Keep current** actions.
- Kept the existing Restore dialog behavior working after the lesson popup closes.

### Browser test

Place any component, then choose a lesson. Confirm the custom popup appears. Choose **Keep current** to cancel, then choose the lesson again and choose **Load lesson**.

## Batch 19 — Board Lesson Selector

**Date:** 2026-11-30

### Changes

- Added two board choices at the top of the Lessons menu: `ESP32` and `Pico`.
- Only the selected board's lessons are shown.
- Added active button styling and accessibility state with `aria-pressed`.
- Kept the full lesson list available through the two choices.

### Browser test

Open **Lessons** and confirm ESP32 lessons appear first. Click **Pico** and confirm only Pico lessons appear. Click **ESP32** again to switch back.

## Batch 20 — Optional Component State Dashboard

**Date:** 2026-11-30

### Changes

- Added a live Component State Dashboard for the simulator canvas.
- Added readable state summaries for LEDs, resistors, sensors, inputs, servos, buzzers, joysticks, and the OLED display.
- Added a toggle under **More** so the dashboard can be shown or hidden without covering the workspace.
- Made the dashboard hidden by default on every startup, including mobile devices.
- Added a translucent glass style with blur so the canvas remains visible behind the panel.
- Matched the dashboard menu icon and spacing with the existing More-menu controls.
- Added regression checks for the dashboard, toggle behavior, mobile hiding, and styling.

### Browser test

1. Refresh the simulator and confirm the dashboard is not visible initially.
2. Open **More** and choose **◉ Show component state**.
3. Add components and run a lesson; confirm their live states appear in the dashboard.
4. Open **More** again and choose **◉ Hide component state**.
5. Repeat on a narrow mobile viewport and confirm the dashboard does not block the canvas unless enabled.


### Verification

- `node tests/simulator_fixes.test.js` passes.
- JavaScript syntax checks pass.
- Staged diff whitespace checks pass.

## Batch 21 — Crowded Wire Route Warning

**Date:** 2026-11-30

### Changes

- Added a final validation pass for automatically routed wires.
- Checks the complete wire path against component obstacles after routing and re-routing.
- Excludes the wire’s own start and end components from collision checks.
- Stores a route warning on wires that still cross a component after all routing attempts.
- Shows a clear toast recommending that the user move components or bend the wire manually.
- Clears the warning automatically when a later route becomes clear.
- Added regression checks for the route validator and warning text.

### Browser test

1. Place several components close together.
2. Connect pins so an automatic route must pass through a crowded area.
3. Confirm a warning appears if the final route still crosses a component.
4. Move a component or manually bend the wire.
5. Confirm the warning clears when the route becomes clear.

## Batch 22 — Constant Declarations and Escaped Serial Strings

**Date:** 2026-11-30

### Changes

- Added support for `constexpr` integer and array declarations alongside `const` declarations.
- Fixed quoted string parsing so escaped newlines, quotes, and backslashes are decoded.
- Updated the Serial Monitor to display decoded embedded newlines as separate output rows.
- Added regression checks for `constexpr` declarations, duplicate string parsing, escape decoding, and Serial line rendering.
- Tested the joystick dual-axis audit item; both `VRX` and `VRY` already resolve correctly, so no joystick code change was required.

### Browser test

1. Run a sketch using `constexpr int LED_PIN = 2;` and confirm the pin resolves.
2. Print strings containing `\n`, `\"`, and `\\`.
3. Confirm escaped newlines appear as separate Serial Monitor rows and escaped quotes/backslashes display correctly.

## Enhancement 01 — Serial Monitor Line Limit

**Date:** 2026-11-30

### Changes

- Limited the Serial Monitor to the newest 500 rendered rows.
- Automatically removes the oldest rows when the limit is exceeded.
- Applies to both sketch output and messages sent through the Serial input.
- Preserves scrolling to the newest output.
- Added regression checks for the 500-row limit and oldest-row removal.

### Browser test

1. Run a sketch that prints 510 numbered messages.
2. Confirm the visible range starts around `Message 10` and ends at `Message 509`.
3. Confirm the Serial Monitor remains positioned near the newest output.

## Enhancement 02 — Escape Cancels Wire Drawing

**Date:** 2026-11-30

### Changes

- Confirmed that pressing **Escape** clears an in-progress wire connection.
- Redraws the canvas immediately after cancellation so the temporary wire preview disappears.
- Documented the shortcut in the Help screen and keyboard shortcut list.
- Added regression checks for the keyboard handler and Help text.

### Browser test

1. Choose the Wire tool and click a component pin.
2. Move the pointer without clicking a second pin.
3. Press **Escape**.
4. Confirm the temporary wire preview disappears and no wire is created.

## Enhancement 03 — Undo/Redo History Indicators

**Date:** 2026-11-30

### Changes

- Added visible history counts to the Undo and Redo toolbar buttons.
- Disabled each button when its corresponding history is empty.
- Added clearer tooltips such as `Undo (3)` and `Nothing to redo`.
- Refreshes the counts after saving a state, undoing, and redoing.
- Added regression checks for button counts, disabled states, and styling.

### Browser test

1. Refresh the simulator and confirm Undo and Redo are disabled with count `0`.
2. Add or move a component and confirm the Undo count increases.
3. Click Undo and confirm the Redo count increases.
4. Click Redo and confirm the counts update again.

## Enhancement 04 — Help Menu Guidance and Sound Styling

**Date:** 2026-11-30

### Changes

- Added simulation speed guidance as step 7 in **Help → Basics**.
- Placed the Speed instruction directly after “Save or load a project” and before the Quick tip.
- Removed the duplicate Speed instruction from the Wiring tab.
- Styled **More → Sound** with the same code-style background and accent color used by `tone(pin, frequency)`.
- Kept the Buzzer help instructions aligned with the Sound control in the More menu.

### Browser test

1. Open Help → Basics and confirm the order is steps 4, 5, 6, 7, then Quick tip.
2. Open Help → Wiring and confirm Speed is not listed there.
3. Open Help → Components and confirm **More → Sound** matches the code styling of `tone(pin, frequency)`.

## Enhancement 05 — Mobile Help Tab Navigation

**Date:** 2026-11-30

### Changes

- Made Help tabs horizontally scrollable on narrow screens without shrinking the tab buttons.
- Added native touch scrolling so the tab row follows the user’s finger continuously.
- Centered the selected Help tab automatically after a tab is chosen or changed by swiping the Help content.
- Added a compact `‹ Swipe tabs to explore ›` cue below the tabs so users can discover the hidden tabs.
- Blended the cue into the same glass tab-bar background instead of creating a separate panel.
- Kept vertical Help-content scrolling separate from horizontal tab navigation.

### Browser test

1. Open Help on a narrow mobile viewport.
2. Drag the tab row left and right and confirm it follows the finger continuously.
3. Select a tab near either edge and confirm it scrolls into view.
4. Swipe the Help content left or right and confirm the previous or next tab opens.
5. Confirm the `‹ Swipe tabs to explore ›` cue does not cover the tab buttons.

## Enhancement 06 — Component State Row Focus

**Date:** 2026-12-01

### Changes

- Made each Component State dashboard row focusable and clickable.
- Clicking or tapping a row highlights the matching component on the canvas with a temporary blue outline.
- Added a short focus status message and automatic highlight timeout.
- Made repeated fast clicks replace the previous focus reliably.
- Added keyboard activation with Enter or Space for accessibility.

### Browser test

1. Open **More → Show component state** if the dashboard is hidden.
2. Add multiple components to the canvas.
3. Click or tap different dashboard rows and confirm the matching component is highlighted.
4. Click another row before the previous highlight disappears and confirm the new component becomes highlighted.
5. Focus a row with the keyboard and press Enter or Space.

## Enhancement 07 — Component State Status Styling

**Date:** 2026-12-01

### Changes

- Removed the inconsistent text icons from Component State dashboard rows.
- Kept one compact wiring-status badge per row: green **Ready** or yellow **Needs wiring**.
- Added a subtle rounded badge background and border so the status remains readable without taking much space.
- Added regression checks confirming icons stay removed and both wiring states remain styled.

### Browser test

1. Open the Component State dashboard.
2. Confirm components show no text icons.
3. Confirm wired components show a green **Ready** badge.
4. Confirm incomplete wiring shows a yellow **Needs wiring** badge.

## Enhancement 08 — Simplified Generic Resistor

**Date:** 2026-12-01

### Changes

- Removed the fixed `200 Ω` value from the resistor component state.
- Kept the resistor as one simple visual and wireable safety component.
- Changed the Component State reading to **PRESENT** instead of showing a resistance number.
- Changed the LED safety warning to request a resistor without prescribing a value.
- Updated the help text and regression tests to match the simplified design.

### Browser test

1. Add a **Resistor** from the Peripherals palette.
2. Confirm Component State shows **PRESENT**, not an ohm value.
3. Connect the resistor in series with an LED and confirm the safe circuit works.
4. Connect an LED directly to GPIO and confirm the warning says to add a resistor without mentioning `200 Ω`.

## Enhancement 10 — Code Error Line Highlighting

**Date:** 2026-12-01

### Changes

- Added a red background highlight to the editor line reported by syntax or runtime errors.
- Added a red gutter marker beside the error line.
- The editor now scrolls to and focuses the reported line.
- Unexpected runtime errors now highlight the last executed source line too.
- The red error marker stays visible while execution highlighting moves and while the code is edited; a new run clears previous markers before checking the updated code.
- Multiple reported error lines can now remain marked together instead of replacing the first marker.
- Unsupported statements now stop the simulation after reporting the first invalid line instead of continuing with misleading output.
- Restored MicroPython source-line mapping so `if`, `else`, and branch statements receive execution highlighting.
- Added highlighting for the branch header itself and enabled Arduino `INPUT_PULLDOWN` parsing.
- Added a branch marker so the selected `if`, `else if`, or `else` remains visible even when its body immediately reaches `delay()` or `time.sleep()`.
- Updated the branch marker to use the same blue execution style and keep the selected branch visible until the next branch evaluation or simulation stop.
- Kept the branch marker independent from the moving execution marker so highlighting the body or delay line no longer removes the selected branch highlight.
- Differentiated the two blue states: the current line is brighter, while the selected branch remains a softer blue with a stronger left edge.
- Matched the branch marker width to the normal 2px execution marker and changed its color to a subtle purple for clearer distinction.
- Changed the branch marker to a subtle yellow, keeping blue for the current execution line and making the two states easier to understand.
- Increased the yellow branch highlight contrast so it remains visible on the dark editor background.
- Fixed unsupported statements inside executed `if`/`else` branches so they now stop the simulation and show the correct red error marker instead of allowing later lines such as `delay()` to continue.
- Added pre-run validation for accidental trailing text such as `Serial.println("Motion detected");s`, including when the malformed line is inside a branch that has not been selected yet.
- Extended that validation to catch trailing numbers such as `Serial.println("Motion detected");123` as well.
- Added the same pre-run trailing-text validation for Pico MicroPython statements such as `print("Button released")s` and `print("Button released")123`.
- Propagated execution errors through `switch`, `try/catch`, `while`, and `for` blocks so invalid statements in those structures stop the simulator consistently.
- Added a short execution trail for fast structured blocks so lines such as `Serial.println()` inside `while` remain visibly highlighted instead of appearing skipped.
- Anchored execution tracing to the actual statement executor, ensuring fast block highlights use the executed source line rather than only the parser's planned line.
- Increased the execution-trail contrast so rapidly executed statements are visibly blue instead of appearing unhighlighted.
- Changed the actual executed-line trail to yellow so it is clearly separate from the blue current-line marker, including fast `while` body statements.
- Kept the execution trail blue and separated its cleanup from the moving current-line marker; fast `while` statements are no longer cleared when the next line becomes active.
- Changed the fast execution trail to display one queued line at a time instead of leaving several recently executed lines highlighted simultaneously.
- Reused the single blue current-line marker for queued steps so the editor no longer shows two blue execution highlights at once.
- Refactored `while` execution to retain its body position and advance one statement per simulator tick, including delay continuation and error propagation.
- Fixed nested `for` + `if/else` delay continuation so the outer branch no longer overwrites the inner loop position and repeats the first sensor sample.
- Temporarily disabled the yellow branch marker during execution-highlight testing so only the single blue marker is visible.
- Removed the unused yellow branch marker after confirming the single blue execution marker is sufficient.
- Repeated errors replace the previous marker, and clearing the error removes the highlight.
- Fixed structured execution highlighting so nested `for`/`if` branches use their original editor line numbers only once; simple `if/else` lines no longer jump to an unrelated line after loop preprocessing.
- Fixed delayed nested blocks so a `for` loop resumes after the completed `if/else` block instead of reopening its header or executing a stray closing brace.
- Isolated slow-speed execution tracing so stale queued highlights are cleared without changing normal-speed highlighting.
- Made a structured `if/else` block consume its own execution step inside a `for` body, so the selected print line remains visible before the following delay line.
- Changed the ESP32 `for`-loop test lesson from a button input to a PIR motion sensor, including the sensor wiring and `Motion detected`/`No motion` branch output.
- Corrected the Pico button lesson for its GND wiring by using `PULL_UP` and active-low pressed detection; the existing Pico button lesson remains the `while + if/else` test.
- Added an ESP32 PIR nested-loop test lesson with `while(true)` containing a three-sample `for` loop and sensor `if/else` output.
- Added the matching Pico PIR nested-loop lesson using MicroPython `while True`, a three-sample `for` loop, and sensor `if/else` output.
- Fixed MicroPython multi-value `print()` formatting so arithmetic expressions such as `sample + 1` are evaluated as one value instead of printing `Sample 01`.
- Grouped arithmetic arguments generated for MicroPython `print()` calls so sample counters are not split into separate concatenated values.
- Evaluated grouped arithmetic print arguments so parenthesized values are displayed as numbers instead of literal expression text.
- Evaluated each separated print argument after expression splitting, completing the fix for `Sample 1`/`Sample 2`/`Sample 3` output.
- Added Serial Monitor Pause/Resume with buffering, plus a Copy button for the visible serial log; the existing `/clear` command remains supported.
- Updated Serial Monitor Copy to omit the visual `>` and `<` prompt prefixes from copied text.
- Updated the Help panel to document Serial Monitor Pause, Resume, Copy, and `/clear` behavior.
- Split the Code help section's supported-syntax description into separate Arduino, MicroPython, and unsupported-code paragraphs for readability.
- Split the Serial Monitor help into separate output, controls, input, and clear sections.
- Converted the Code layout guidance from a tip strip into a standard Help card matching the Libraries supported section.
- Changed the Code layout badge to a `☷` layout icon so it is distinct from the general `{ }` Code icon.
- Added a compact dashboard view switch so Component State and live Code Variables share the same panel space.
- Made either dashboard arrow switch between the two views and added a short reduced-motion-aware transition.
- Simplified the dashboard header to one toggle arrow because only two views are available.
- Fixed boolean negation assignments such as `ledOn = !ledOn` so Code Variables shows the evaluated `true`/`false` value instead of the literal expression.
- Added a compact Serial Monitor/Plotter tab switch with a 120-point rolling numeric graph.
- Added a separate top-toolbar Plotter button, removed the crowded in-panel tabs, and contained the graph in a padded plot box with a thinner line.
- Tightened Plotter canvas sizing and clipped the graph to an inner safe boundary so the line cannot spill outside its box.
- Made the Serial and Plotter toolbar buttons deterministic: each opens the panel in its own view instead of only toggling visibility.
- Separated Plotter into its own independent panel with its own close and clear controls, so it no longer changes the Serial Monitor panel.
- Added a dedicated clipped chart viewport and raised Plotter overlay stacking so its graph and close button remain inside and clickable.
- Replaced the Plotter text close control with a real button and applied strict canvas/container clipping.
- Extended Plotter parsing to keep separate colored series for labeled values such as DHT22 Temperature and Humidity.
- Added dynamic previous/next arrows for selecting one detected Plotter series at a time, including multiple labeled values on a single line such as joystick X/Y output.
- Preserved the selected Plotter series label when a new simulation run clears and rebuilds the serial data.
- Hide Plotter series arrows until at least two labeled series are available.
- Made the Serial and Plotter toolbar buttons independently toggle their own panels open or closed.
- Combined Serial Monitor and Plotter into one toolbar Serial menu with separate Monitor and Plotter choices.
- Moved the Editor toggle into the More menu and gave the More toolbar control a clear label.
- Grouped More actions into Primary, Wiring, and Project sections, with short purpose hints and hover descriptions for beginners.
- Simplified More section names to Quick access, Wiring tools, and Checks & cleanup, removed the different primary background, and renamed Check circuit to Validate circuit.
- Distinguished wire color controls from route reset actions with clearer labels and color-specific styling.
- Added a separate Wire appearance section so color actions are not confused with wire route resets.
- Matched the wire color rows to the standard menu-item styling for a consistent appearance.
- Added consistent section headings to the File, Serial, and Speed menus.
- Moved wire color actions from More into a contextual Selected wire card showing the active wire endpoints and controls.
- Added a separate Color tool beside Wire, Move, and Delete; Color mode selects wires only for recoloring without starting, moving, or deleting connections.
- Limited the Selected Wire color panel to Color mode so it does not appear while using Wire, Move, or Delete.
- Kept route reset actions in More → Wiring tools and limited Color mode to color selection and color reset.
- Replaced the small Speed text glyph with a CSS-drawn clock icon that matches the toolbar styling on desktop and mobile.
- Replaced the ambiguous Color target glyph with a compact monochrome palette icon made in CSS.
- Removed the duplicate circular wire-color preview so the Selected Wire panel uses only the native rectangular color picker.
- Redesigned the Selected Wire color actions into two equal compact controls: Choose color and Reset color.
- Replaced the More button's plain ellipsis with a menu icon that remains recognizable when toolbar labels are hidden on mobile.
- Updated Help to document the Color tool, Selected Wire color panel, More route controls, Validate circuit naming, Code Variables dashboard, Serial Plotter, and the Color keyboard shortcut.
- Expanded the Help runtime guide with balanced Arduino and MicroPython feature lists, including GPIO, ADC, PWM, timing, sensors, displays, loops, and error-handling support.
- Simplified beginner Help wording and added plain-language explanations for GPIO, ADC, PWM, pin modes, sensor readings, and simulator command limits.
- Split the Code help into a short beginner-friendly Code basics section and an expandable Technical command reference.
- Added a visible Help → Reference tab for the exact Arduino and MicroPython command lists, keeping the Code tab focused on beginner guidance.
- Enlarged the Help modal and added plain-language purpose descriptions to the Reference command groups so beginners can understand when each group is used.
- Expanded the Reference tab so each major Arduino and MicroPython command group explains what the commands do and when to use them.
- Added spacing between Reference command groups so the technical explanations are easier to scan.
- Reduced the Reference tab's group spacing so it stays readable without excessive gaps.
- Reworked the shared Reference explanation into concrete “Same goal, different code” examples for printing, decisions, and repeating work.
- Widened the desktop Help modal to give the expanded tab row more room after adding Reference.
- Applied a stronger glass effect to the Serial Monitor and Serial Plotter while keeping their output and controls readable.
- Refined the Component Library styling after review: restored the original dark card contrast and spacing, keeping only a very subtle surface highlight so the library remains consistent with the previous design.
- Clarified the Help wording for Validate circuit by retaining the beginner-friendly “Check the circuit” description alongside the updated menu label.
- Made the Component Library category buttons glass-like, with a subtle active color for Microcontrollers, Lights, Sensors, Inputs, and Peripherals while leaving the original cards unchanged.
- Expanded the Serial menu labels from “Monitor” and “Plotter” to “Serial Monitor” and “Serial Plotter,” and updated the Help wording to use the full names consistently.
- Grouped the Serial Monitor and Serial Plotter Help sections next to each other in the Code tab for easier discovery.

## Enhancement 11 — Component State and Toolbar Visual Refinement

**Date:** 2026-12-02

### Changes

- Added a persistent Component State icon and separated its label updates so the icon remains visible when the panel is shown or hidden.
- Shortened the More-menu labels to “Show Comp State” and “Hide Comp State” while preserving full accessible labels.
- Made the Component State panel more compact on mobile, with a shorter list and larger touch targets for switching views.
- Replaced the visibility-style icon with a distinct live-status dot that does not resemble the Serial Plotter icon.
- Equalized Wire, Move, Delete, and Color tool-button widths, including compact icon-only sizing on mobile.
- Added subtle glass styling to the Serial, File, Lessons, Speed, More, Help, Undo, Redo, Run, and tool-group controls.
- Refined the Run control so its ready state uses neutral glass with a green play accent, while the red glass style appears only when it changes to Stop during an active simulation.

## Enhancement 12 — Simulated ESP32 Wi-Fi Lesson

Date: 2026-12-02

- Added `libraries/WiFi.js` with a local-only ESP32 Wi-Fi model.
- Added `WiFi.begin()`, `WiFi.status()`, `WiFi.localIP()`, and `WiFi.disconnect()` support.
- The simulator reports a clearly marked simulated connection and fixed demo IP; it does not use real credentials or internet access.
- Added the ESP32 Wi-Fi lesson to the Lessons menu with code and an ESP32 board ready to run.
- Updated the lesson to use the Arduino-style connection wait loop and simulated one connection check before reporting success.
- Added condition handling for `WiFi.status() != WL_CONNECTED` in the simulator.
- Fixed Wi-Fi status comparisons so they no longer produce a double-quoted condition warning.
- Fixed direct `WiFi.localIP()` output so Serial Monitor shows the simulated IP instead of the source expression.
- Added a visible simulated `Connecting...` message when `WiFi.begin()` starts.
- Updated the Wi-Fi lesson to define the SSID and password at the top, making the credentials easy to find and edit.

## Enhancement 13 — Expanded Simulated ESP32 Wi-Fi Lesson

Date: 2026-12-02

- Removed the temporary physical-device bridge prototype from the simulator workflow.
- Added simulated `WiFi.mode()` and `WiFi.RSSI()` support.
- Updated the Wi-Fi lesson to demonstrate station mode, connection status, IP address, and signal strength.
- The simulated IP remains stable during the same page session, matching a device keeping its local network address.
- Simulated RSSI is refreshed when `WiFi.begin()` starts each run to represent changing signal strength.
- Simulated connection startup now takes a random 4–7 status checks before becoming connected.

## Bug fix — Wi-Fi connection retry loop

Date: 2026-12-02

- Fixed delayed `while (WiFi.status() != WL_CONNECTED)` loops so the status condition is not consumed twice while resuming after `delay(500)`.
- Wi-Fi connection attempts now match the configured 4–7 retry checks instead of appearing shorter than configured.

## Enhancement 14 — Consistent toolbar and More-menu alignment

Date: 2026-12-02

- Added fixed icon slots for Show Comp State and Sound so their labels align consistently with the More menu.
- Added fixed-width history icon slots so Undo and Redo arrows align consistently beside their counters.
- Reduced the More-menu icon gap and placed the Undo counter before its arrow while keeping Redo's counter after its arrow.
- Kept More-menu labels and helper text on one line by giving the menu enough width and preventing row wrapping.
- Tightened the marker-to-label spacing for `{ }Editor`, Show Comp State, and Sound.
- Redesigned the three quick-access rows as compact icon-and-label buttons without trailing helper text.
- Applied the same compact icon-and-label design to all More-menu wiring, validation, reset, and cleanup actions.
- Preserved the compact icon-and-label layout when toggling Hide/Show wire controls.
- Removed redundant `(Arduino)` and `(MicroPython)` suffixes from lesson titles because the lesson board tabs already identify the language.

## Enhancement 15 — Temporary desktop panel dragging

Date: 2026-12-02

- Added a 450 ms hold-to-drag interaction to the Serial Monitor, Serial Plotter, and Component State panel headers on desktop.
- Dragging is bounded inside the simulator area and does not move panels on mobile.
- Panel positions are kept only in memory and reset to their default positions after refresh.
- Added beginner-friendly Help instructions for holding and dragging the panels in the Shortcuts tab.

### Browser test

1. Enter code with an unsupported function or invalid syntax.
2. Press **Run**.
3. Confirm the editor jumps to the reported line.
4. Confirm that line has a red background and red gutter marker.
5. Correct the code and run again; confirm the marker disappears.
- Updated the ESP32 USB button lesson to print beginner-friendly `Button pressed` and `Button released` messages. The panel no longer presents GPIO 4 as a required default; the pin must match the uploaded sketch and physical wiring.
- Clarified the complete physical ESP32 panel: LED, buzzer, and button controls operate on real USB-connected hardware, do not detect pins automatically, and do not change simulator components.
- Added a button capability message so the ESP32 reports the GPIO configured in its sketch; the panel displays that reported GPIO while still reminding users to match the physical wiring.
- Added a GPIO mismatch warning when the connected ESP32 button pin differs from the simulator button sketch pin.
- Made mismatched ESP32 button readings invalid in the website: the panel keeps `Pin mismatch` and does not display or forward the physical button state as a valid result.
- Made the button sketch resend its configured GPIO after every `PING`, so the website can identify the pin even when the ESP32 was powered on before connection.
- Made the GPIO comparison refresh immediately when the simulator code changes, so users do not need to reload or reconnect after editing `BUTTON_PIN`.
- Extended the comparison to include the simulator button's actual virtual wire, not only its `BUTTON_PIN` code value.
- Added live virtual-wire checking while the ESP32 is connected, so moving the simulator button wire updates the mismatch state without a page refresh.
- Treats a removed or missing simulator button wire as disconnected instead of allowing the physical reading through.
- Prevented the live pin checker from repeatedly writing the same mismatch status message.
- Added GPIO capability reports for the physical LED and buzzer lessons and displayed their reported pins in the control panel.
- Added LED and buzzer code/wiring mismatch checks; their physical controls are disabled when the reported GPIO does not match the simulator.
- Fixed LED GPIO matching through the normal `MCU GPIO → resistor → LED` safety path, so the default USB LED lesson is recognized as correctly wired.
- Updated the physical-panel and Help instructions to explain reported GPIOs, simulator-versus-real hardware separation, and mismatch behavior for LED, buzzer, and button controls.
- Added per-control status text in the physical panel: LED and buzzer show `Ready` or `Pin mismatch`, while the button shows `Ready`, `PRESSED`, `RELEASED`, or `Pin mismatch`.
- Changed the simulator button lesson to use explicit `if/else` output so it prints `Button pressed` and `Button released` instead of numeric `0`/`1`.
