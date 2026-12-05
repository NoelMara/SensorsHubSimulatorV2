window.HELP_MODAL_HTML = `
<!-- ============================================================
     HELP MODAL
     ============================================================ -->
<div id="help-overlay" class="help-overlay help-hidden" onclick="closeHelpOutside(event)">
  <div class="help-modal" role="dialog" aria-modal="true" aria-label="How to use SensorsHub">

    <div class="help-header">
      <div class="help-title-block">
        <div class="help-modal-logo">Sensors<span>:Hub</span></div>
        <div class="help-modal-sub">Quick Start Guide - University of Eastern Pangasinan</div>
      </div>
      <button class="help-close-btn" onclick="closeHelp()" title="Close">&times;</button>
    </div>

    <div class="help-tabs" role="tablist">
      <button class="help-tab active" role="tab" onclick="switchHelpTab('beta',this)">&#129514; Beta</button>
      <button class="help-tab" role="tab" onclick="switchHelpTab('basics',this)">&#128640; Basics</button>
      <button class="help-tab" role="tab" onclick="switchHelpTab('wiring',this)">&#12336; Wiring</button>
      <button class="help-tab" role="tab" onclick="switchHelpTab('code',this)">{ } Code</button>
      <button class="help-tab" role="tab" onclick="switchHelpTab('reference',this)">&#128214; Reference</button>
      <button class="help-tab" role="tab" onclick="switchHelpTab('components',this)">&#128230; Components</button>
      <button class="help-tab" role="tab" onclick="switchHelpTab('shortcuts',this)">&#9000; Shortcuts</button>
      <button class="help-tab" role="tab" onclick="switchHelpTab('rules',this)">&#128203; Rules</button>
    </div>
    <div class="help-tab-hint" aria-hidden="true"><span>‹</span><span>Swipe tabs to explore</span><span>›</span></div>

    <div class="help-body">

      <div class="help-pane" id="help-pane-basics">
        <p class="help-intro">Welcome to <strong>SensorsHub</strong>. You can build a small circuit, connect the parts, write code, and test the project without physical hardware.</p>

        <div class="help-step">
          <div class="help-step-badge">1</div>
          <div class="help-step-content">
            <div class="help-step-title">Start with the correct microcontroller</div>
            <div class="help-step-desc">Open <em>Build Kit</em> and choose <strong>ESP32</strong> or <strong>Pico</strong>. Use ESP32 with <strong>Arduino</strong> code. Use Pico with <strong>MicroPython</strong> code. Start with only one board.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">2</div>
          <div class="help-step-content">
            <div class="help-step-title">Add sensors, lights, and peripherals</div>
            <div class="help-step-desc">Open <strong>Lights</strong>, <strong>Sensors</strong>, or <strong>Peripherals</strong>, then add the parts you need. Use the search box if you already know the part's name.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">3</div>
          <div class="help-step-content">
            <div class="help-step-title">Wire every required pin</div>
            <div class="help-step-desc">Choose <strong>Wire</strong>, click one pin, then click the pin you want to connect it to. Connect every required pin, including power, ground, and signal pins. Run is blocked until those pins are connected. A persistent banner names the missing part and pin.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">4</div>
          <div class="help-step-content">
            <div class="help-step-title">Write code in the matching mode</div>
            <div class="help-step-desc">Open <strong>More &rarr; { } Editor</strong> and change the example code, or write your own. Choose Arduino or MicroPython to match your board.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">5</div>
          <div class="help-step-content">
            <div class="help-step-title">Run the simulation and monitor output</div>
            <div class="help-step-desc">Press <strong>&#9654; Run</strong> to start. The same button changes to <strong>&#9632; Stop</strong> while the simulation is running. Open <strong>Serial</strong> to see messages printed by your code. The status pill shows whether the simulator is ready, running, or stopped.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">6</div>
          <div class="help-step-content">
            <div class="help-step-title">Save or load a project</div>
            <div class="help-step-desc">Open the <strong>📁 File</strong> menu, then choose <strong>Save project</strong> to download your components, wire routes, and code. Choose <strong>Load project</strong> to open that file later. Loading restores the project but does not start the simulation automatically.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">7</div>
          <div class="help-step-content">
            <div class="help-step-title">Change simulation speed</div>
            <div class="help-step-desc">Open the clock-marked <strong>Speed</strong> menu beside File and Lessons, then choose <strong>Slow</strong>, <strong>Normal</strong>, or <strong>Fast</strong>. Normal is selected by default.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">8</div>
          <div class="help-step-content">
            <div class="help-step-title">Control a real ESP32 over USB</div>
            <div class="help-step-desc">This desktop-only feature connects SensorsHub directly to a real ESP32 through USB. Open the matching lesson under <strong>Lessons → ESP32 USB Hardware</strong>, copy its code into Arduino IDE, and upload it. Close Arduino Serial Monitor, then open <strong>More → Physical hardware → Connect ESP32</strong>. The panel shows the GPIO reported by the ESP32 for the LED, buzzer, or button. It compares that pin with the simulator code and virtual wire. If they do not match, the control is disabled and the panel shows a pin mismatch. To use another GPIO, change the pin in the sketch, change the simulator code and virtual wire to the same GPIO, connect the real part there, and upload the sketch again. This uses USB Web Serial; it does not control simulator components and does not use Wi-Fi.</div>
          </div>
        </div>

        <div class="help-tip">
          &#128161; <strong>Quick tip:</strong> Open <strong>Lessons</strong> and choose <strong>ESP32 LED Blink</strong> to drop a wired starter project, or place an <strong>ESP32</strong>, wire an LED <strong>+</strong> pin to <code>D2</code>, connect the LED <strong>-</strong> pin to <code>GND</code>, then press <strong>&#9654; Run</strong>.
        </div>

      </div>

      <div class="help-pane" id="help-pane-wiring">
        <p class="help-intro">Wires connect the pins on your parts. SensorsHub automatically draws a clear horizontal or vertical path around the components. If two wires use the same space, the simulator separates them so you can tell them apart. It also checks whether each part has the power, ground, and signal connections it needs.</p>

        <div class="help-step">
          <div class="help-step-badge">&#12336;</div>
          <div class="help-step-content">
            <div class="help-step-title">Draw a wire - Wire tool</div>
            <div class="help-step-desc">Click <strong>&#12336; Wire</strong> or press <kbd>W</kbd>. Click a pin to start a wire, then click another pin to finish the connection.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#10021;</div>
          <div class="help-step-content">
            <div class="help-step-title">Move components - Move tool</div>
            <div class="help-step-desc">Click <strong>&#10021; Move</strong> or press <kbd>M</kbd>, then drag a component to reposition it. Automatic wires follow the part. A manually bent wire keeps its chosen route.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge bend-badge">&#8618;</div>
          <div class="help-step-content">
            <div class="help-step-title">Bend wires around components</div>
            <div class="help-step-desc">Drag a <strong>&#9670; diamond</strong> on a straight wire piece to slide it sideways; the wire adds the two corners for you. Click a <strong>&#9679; corner</strong> to select the wire, or double-click it to remove that bend (if the wire still needs a corner, it stays).</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#8869;</div>
          <div class="help-step-content">
            <div class="help-step-title">Show or hide wire controls</div>
            <div class="help-step-desc">Open the <strong>☰ More</strong> menu and choose <strong>&#8869; Show wire controls</strong> to show or hide bend <strong>&#9670; diamonds</strong> (draggable) and <strong>&#9679; corner</strong> markers (click to select). This changes only the display.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#10005;</div>
          <div class="help-step-content">
            <div class="help-step-title">Delete wires or components</div>
            <div class="help-step-desc">Click the red <strong>&#10005; Delete</strong> button or press <kbd>D</kbd>, then click a wire or component to remove it. Press <kbd>Ctrl+Z</kbd> if you want to undo the last change.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#8635;</div>
          <div class="help-step-content">
            <div class="help-step-title">Reset a wire route</div>
            <div class="help-step-desc">Select a wire in <strong>Wire</strong> or <strong>Move</strong> mode, open the <strong>☰ More</strong> menu, then choose <strong>Reset selected wire</strong>. This removes manual bends and creates a fresh automatic route without disconnecting the pins. Choose <strong>Reset all wire routes</strong> to do the same for every wire at once.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#9673;</div>
          <div class="help-step-content">
            <div class="help-step-title">Change a wire color</div>
            <div class="help-step-desc">Choose the <strong>Color</strong> tool or press <kbd>C</kbd>, then click the wire line or a <strong>&#9679; corner</strong> to select that wire. Use <strong>Choose color</strong> in the Selected Wire panel to change it. Use <strong>Reset color</strong> to restore the automatic default color. Route reset stays under <strong>More &rarr; Wiring tools</strong>.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#8617;</div>
          <div class="help-step-content">
            <div class="help-step-title">Undo and redo changes</div>
            <div class="help-step-desc">Use <strong>Undo</strong> to go back one step and <strong>Redo</strong> to restore it. These buttons are also available on mobile.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#128465;</div>
          <div class="help-step-content">
            <div class="help-step-title">Clear the entire canvas</div>
            <div class="help-step-desc">Open the <strong>☰ More</strong> menu and choose <strong>Clear all</strong> to remove every component and wire from the canvas.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#9673;</div>
          <div class="help-step-content">
            <div class="help-step-title">Show component state / Hide component state</div>
            <div class="help-step-desc">On desktop, <strong>Component State</strong> is visible by default. It displays live hardware values such as LED brightness, sensor readings, button state, servo angle, and whether a resistor is present. Open <strong>More</strong> and choose <strong>Show/Hide Component State</strong> to hide or show it. Use the arrow in the panel to switch to <strong>Code Variables</strong>, which shows values created by your sketch. On mobile, open it from <strong>More</strong> when you need it.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#10003;</div>
          <div class="help-step-content">
            <div class="help-step-title">Validate the circuit</div>
            <div class="help-step-desc">This is the <strong>Check the circuit</strong> action. Open the <strong>☰ More</strong> menu and choose <strong>Validate circuit</strong> to find components with missing required connections, such as power, ground, or signal wires.</div>
          </div>
        </div>

        <div class="help-tip">
          &#127912; <strong>Wire colors:</strong> the color is chosen automatically from the pin type &mdash; red is power, brown is ground, green is a signal, cyan is UART. Choose the <strong>Color</strong> tool, click a wire, then use <strong>Choose color</strong> in the Selected Wire panel.
        </div>

        <div class="help-tip">
          &#128161; <strong>Pin tooltip:</strong> Hover near a pin with the Wire tool active to view its details. If a component is missing one of its required wires, a warning banner appears at the top of the canvas.
        </div>
      </div>

      <div class="help-pane" id="help-pane-code">
        <p class="help-intro">The editor supports two beginner-friendly code choices: Arduino code for ESP32 and MicroPython code for Pico. You do not need to know every command at once—start with a lesson and change one line at a time.</p>

        <div class="help-step">
          <div class="help-step-badge">&#8644;</div>
          <div class="help-step-content">
            <div class="help-step-title">Switch between Arduino and MicroPython</div>
            <div class="help-step-desc">Use the editor toggle to switch languages. <strong>Arduino (.ino)</strong> runs with <strong>ESP32</strong>; <strong>MicroPython (.py)</strong> runs with <strong>Pico</strong>. Both modes save separately.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#9654;</div>
          <div class="help-step-content">
            <div class="help-step-title">Run and stop your sketch</div>
            <div class="help-step-desc">Press <strong>&#9654; Run</strong> in the toolbar or inside the editor panel. The toolbar button changes to <strong>&#9632; Stop</strong> while running. If the placed board and selected code mode do not match, the simulator warns you instead of starting.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#9000;</div>
          <div class="help-step-content">
            <div class="help-step-title">Serial monitor</div>
            <div class="help-step-desc">Click <strong>&#9000; Serial</strong> in the toolbar. Output from <code>Serial.println()</code> in Arduino or <code>print()</code> in MicroPython appears here.<br><br><strong>Controls:</strong> Use <strong>PAUSE</strong> to temporarily stop new messages from appearing. Use <strong>RESUME</strong> to display buffered messages. Use <strong>COPY</strong> to copy the log without the visual prompt symbols.<br><br><strong>Input:</strong> Type text and press <strong>SEND</strong> to feed input to a running sketch. Use <code>Serial.readStringUntil('\\n')</code> to read a line. Sent text is marked with <code>&lt;</code>; sketch output is marked with <code>&gt;</code>.<br><br><strong>Clear:</strong> Type <code>/clear</code> and press <strong>SEND</strong> to clear the monitor.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#9636;</div>
          <div class="help-step-content">
            <div class="help-step-title">Serial Plotter</div>
            <div class="help-step-desc">Open <strong>Serial &rarr; Serial Plotter</strong> to graph labeled numeric output. For example, print <code>Temperature: 25.5</code> and <code>Humidity: 60</code>. The Serial Plotter keeps separate series, limits the graph to the chart area, and shows arrows when more than one series is available. Use <strong>Clear</strong> to remove points or <strong>✕</strong> to close the Serial Plotter.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">{ }</div>
          <div class="help-step-content">
            <div class="help-step-title">Toggle the editor panel</div>
            <div class="help-step-desc">Open <strong>More &rarr; { } Editor</strong> to collapse the code panel and free more canvas space. Choose it again to bring the editor back. On mobile, use the bottom tab bar to switch between Studio and Code.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#10003;</div>
          <div class="help-step-content">
            <div class="help-step-title">Code basics</div>
            <div class="help-step-desc">Arduino code uses <code>setup()</code> once and <code>loop()</code> repeatedly. MicroPython code can start at the top and commonly repeats with <code>while True</code>. Both modes can read sensors, control lights and other parts, make decisions with <code>if</code>, repeat actions with loops, and print messages. Start with a lesson and change one small part at a time. If you use a command the simulator does not support, press <strong>Run</strong> and check the <strong>Serial</strong> monitor for a clear error message. The simulator reports the problem instead of silently ignoring the command.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#9776;</div>
          <div class="help-step-content">
            <div class="help-step-title">Code layout</div>
            <div class="help-step-desc">Write one statement per line, and put <code>{</code>, <code>}</code>, <code>else</code>, and <code>catch</code> on their own lines. Blocks written on a single line, such as <code>if (x) { y(); }</code> or <code>void setup() { ... }</code>, are not simulated and are reported as errors.</div>
          </div>
        </div>

        <div class="help-tip">
          &#128161; <strong>Libraries supported:</strong> This simulator includes built-in support for <code>DHT</code>, <code>Wire</code>, <code>Adafruit_SSD1306</code>, and <code>Servo</code>. Include them in Arduino mode just like normal sketches. Simple casts such as <code>(char)</code> and <code>(int)</code> are supported for serial-command examples.
        </div>
      </div>

      <div class="help-pane" id="help-pane-reference">
        <p class="help-intro">This tab is for exact command names. You can ignore it while learning the basics and return here when you want to check a command. <strong>Program structure</strong> tells code what runs once or repeats. <strong>Pin commands</strong> control LEDs and read buttons or sensors. <strong>Analog commands</strong> read changing values. <strong>PWM commands</strong> control brightness, speed, or servo position. <strong>Timing commands</strong> wait or measure distance. <strong>Libraries</strong> add support for parts such as DHT22, OLED displays, and servos.</p>

        <div class="help-step">
          <div class="help-step-badge">&#9881;</div>
          <div class="help-step-content">
            <div class="help-step-title">Arduino / ESP32 commands</div>
            <div class="help-step-desc"><strong>Program structure:</strong> <code>setup()</code> runs once at startup; <code>loop()</code> repeats; <code>#define</code> gives a name to a value.<br><br><strong>Values:</strong> <code>int</code> stores whole numbers, <code>float</code> stores decimal numbers, <code>bool</code> stores true/false, and <code>String</code> stores text.<br><br><strong>Pins:</strong> <code>pinMode</code> prepares a pin, <code>digitalRead</code> reads ON/OFF, <code>digitalWrite</code> controls ON/OFF, <code>analogRead</code> reads a changing value, and <code>analogWrite</code> controls output strength.<br><br><strong>Timing and serial:</strong> <code>delay</code> waits, <code>millis()</code> and <code>micros()</code> measure running time, <code>pulseIn</code> measures a pulse, and <code>Serial</code> prints messages.<br><br><strong>Logic:</strong> <code>if</code>/<code>else</code> makes decisions, <code>for</code> and <code>while</code> repeat actions, and <code>switch</code>/<code>case</code> chooses between values.<br><br><strong>Math:</strong> <code>abs</code> finds distance from zero, <code>min</code>/<code>max</code> find smaller or larger values, <code>round</code>/<code>floor</code>/<code>ceil</code> change decimals to whole numbers, <code>sqrt</code> finds a square root, <code>pow</code> raises a number to a power, and <code>random</code> creates a random number.<br><br><strong>Libraries:</strong> <code>DHT</code> reads temperature and humidity, <code>Wire</code> communicates with I2C parts, <code>Adafruit_SSD1306</code> controls the OLED, and <code>Servo</code> controls servo angles.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#128187;</div>
          <div class="help-step-content">
            <div class="help-step-title">MicroPython / Pico commands</div>
            <div class="help-step-desc"><strong>Pin input/output:</strong> <code>machine.Pin</code> represents a physical pin. <code>Pin.IN</code> reads a button or sensor, <code>Pin.OUT</code> controls an LED, and <code>Pin.value()</code> reads or changes its 0/1 value. <code>Pin.PULL_UP</code> and <code>Pin.PULL_DOWN</code> keep an unpressed button reading stable.<br><br><strong>Analog and PWM:</strong> <code>machine.ADC</code> and <code>ADC.read_u16()</code> read changing sensor levels. <code>machine.PWM</code> creates a fast signal, <code>PWM.freq()</code> sets its speed, and <code>PWM.duty_u16()</code> controls how long it stays ON for brightness or servo position.<br><br><strong>Timing and output:</strong> <code>time.sleep()</code>, <code>time.sleep_ms()</code>, and <code>time.sleep_us()</code> wait; <code>print()</code> shows messages; <code>time_pulse_us()</code> measures a pulse for distance sensors.<br><br><strong>Sensors and display:</strong> <code>dht.measure()</code> takes a new reading, then <code>temperature()</code> and <code>humidity()</code> return the results; <code>ssd1306.SSD1306_I2C</code> controls the OLED.<br><br><strong>Logic:</strong> <code>if</code>/<code>elif</code>/<code>else</code> makes decisions, <code>while</code> repeats while a condition is true, <code>for</code> with <code>range</code> repeats a set number of times, and <code>try</code>/<code>except</code> handles supported errors.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">&#8644;</div>
          <div class="help-step-content">
            <div class="help-step-title">Same goal, different code</div>
            <div class="help-step-desc">Both boards can do the same kind of job, but the commands look different.<br><br><strong>1. Show a message</strong><br><strong>Arduino / ESP32:</strong> <code>Serial.println("Hello")</code><br><strong>MicroPython / Pico:</strong> <code>print("Hello")</code><br><br><strong>2. Make a decision</strong><br><strong>Arduino / ESP32:</strong> <code>if (buttonState) { }</code><br><strong>MicroPython / Pico:</strong> <code>if button.value():</code><br>MicroPython puts the code for that decision on the next indented line.<br><br><strong>3. Repeat work</strong><br><strong>Arduino / ESP32:</strong> put repeating code inside <code>loop()</code>.<br><strong>MicroPython / Pico:</strong> commonly use <code>while True:</code>.<br><br>Use the Arduino commands with ESP32 and the MicroPython commands with Pico.</div>
          </div>
        </div>

        <div class="help-tip">&#128161; <strong>Important:</strong> These are the commands SensorsHub currently understands. It is not a full Arduino or MicroPython interpreter. Unsupported commands are reported in Serial instead of being silently skipped.</div>
      </div>

      <div class="help-pane" id="help-pane-components">
        <p class="help-intro">Not sure what a part does? Find it below to see what it measures, which pins to connect, and how to use it in code.</p>

        <div class="help-comp-section-title">Microcontrollers</div>
        <div class="help-comp-grid">
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128187;</span><strong>ESP32</strong></div>
            <span>Use this board when your code is in <code>Arduino (.ino)</code> mode. Connect LEDs, buttons, and sensors to digital pins such as <code>D2</code>, <code>D4</code>, <code>D5</code>, <code>D21</code>, <code>D22</code>, and <code>D23</code>. Use <code>D32</code> to <code>D35</code> for analog sensors.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#129744;</span><strong>Raspberry Pi Pico</strong></div>
            <span>Use this board when your code is in <code>MicroPython (.py)</code> mode. Connect parts to <code>GP</code> pins such as <code>GP0</code>, <code>GP1</code>, and <code>GP2</code>. Use <code>GP26</code>, <code>GP27</code>, and <code>GP28</code> for analog sensors.</span>
          </div>
        </div>

        <div class="help-comp-section-title">Lights</div>
        <div class="help-comp-grid">
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128308;</span><strong>Red LED</strong></div>
            <span>A simple output light. Connect <code>+</code> to a GPIO pin and <code>-</code> to <code>GND</code>. Use <code>digitalWrite(pin, HIGH)</code> to turn it on and <code>digitalWrite(pin, LOW)</code> to turn it off.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128994;</span><strong>Green LED</strong></div>
            <span>Works like the red LED. Connect <code>+</code> to a GPIO pin and <code>-</code> to <code>GND</code>. Use it for success, ready, or safe-status messages in your project.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128309;</span><strong>Blue LED</strong></div>
            <span>Works like the other LEDs. Connect <code>+</code> to a GPIO pin and <code>-</code> to <code>GND</code>. Good for showing a mode, signal, or connection state.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128993;</span><strong>Yellow LED</strong></div>
            <span>Works like the other LEDs. Connect <code>+</code> to a GPIO pin and <code>-</code> to <code>GND</code>. Good for warnings, waiting states, or simple traffic-light projects.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#9881;</span><strong>LED safety</strong></div>
            <span>Use <code>GPIO &#8594; resistor &#8594; LED +</code>, then connect LED <code>-</code> to <code>GND</code>. Without a resistor, the simulated LED can overheat and burn out.</span>
          </div>
        </div>

        <div class="help-comp-section-title">Sensors</div>
        <div class="help-comp-grid">
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128225;</span><strong>HC-SR04</strong></div>
            <span>Measures distance. Connect <code>VCC</code> and <code>GND</code> for power, <code>Trig</code> to the trigger pin in your code, and <code>Echo</code> to the echo pin. In Arduino, use <code>pulseIn()</code>. In MicroPython, use <code>time_pulse_us()</code>. Move the distance slider to simulate an object.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#127777;</span><strong>DHT22</strong></div>
            <span>Measures temperature and humidity. Connect power, ground, and the data pin. The drawing may show <code>+</code>, <code>OUT</code>, and <code>-</code>; these match <code>VCC</code>, <code>Data</code>, and <code>GND</code>. Use the sliders to change the readings. Arduino supports <code>readTemperature()</code> and <code>readHumidity()</code>. MicroPython supports <code>measure()</code>, <code>temperature()</code>, and <code>humidity()</code>.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128680;</span><strong>HC-SR501</strong></div>
            <span>Detects motion. Connect <code>VCC</code>, <code>GND</code>, and <code>OUT</code>. Read <code>OUT</code> with <code>digitalRead()</code>. It reads <code>HIGH</code> when motion is detected and <code>LOW</code> when idle. Click the sensor dome to turn motion on or off.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#127774;</span><strong>KY-018</strong></div>
            <span>Measures light level. Connect <code>VCC</code>, <code>GND</code>, and signal pin <code>S</code>. Read <code>S</code> with <code>analogRead()</code>. Higher values mean brighter light. Use the slider to change the simulated light.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128293;</span><strong>KY-026</strong></div>
            <span>Detects flame or strong infrared light. Connect <code>VCC</code>, <code>GND</code>, digital output <code>DO</code>, and optional analog output <code>AO</code>. <code>DO</code> reads <code>LOW</code> when flame is detected. Read <code>AO</code> with <code>analogRead()</code> for flame strength. Click the sensor or use the slider to change the flame level.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128680;</span><strong>HW-201</strong></div>
            <span>Detects a nearby obstacle. Connect <code>VCC</code>, <code>GND</code>, and <code>OUT</code>. It reads <code>LOW</code> when an obstacle is detected and <code>HIGH</code> when clear. Click the sensor to toggle obstacle detection.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128243;</span><strong>SW-420</strong></div>
            <span>Detects shaking or vibration. Connect <code>VCC</code>, <code>GND</code>, and digital output <code>DO</code>. Read <code>DO</code> with <code>digitalRead()</code>. It reads <code>HIGH</code> when vibration is detected and <code>LOW</code> when stable. Click the sensor body to toggle vibration.</span>
          </div>
        </div>

        <div class="help-comp-section-title">Inputs</div>
        <div class="help-comp-grid">
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128280;</span><strong>Button</strong></div>
            <span>A pressable input. Connect one side to a GPIO pin and the other side to <code>GND</code>. With <code>INPUT_PULLUP</code>, <code>digitalRead()</code> returns <code>LOW</code> while pressed and <code>HIGH</code> when released. Hold the canvas button to keep it pressed.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128433;</span><strong>KY-023</strong></div>
            <span>Gives left/right and up/down movement. Connect <code>VCC</code>, <code>GND</code>, <code>VRX</code>, <code>VRY</code>, and <code>SW</code>. Read <code>VRX</code> and <code>VRY</code> with <code>analogRead()</code>. Click the joystick cap to press the switch; <code>SW</code> reads <code>LOW</code> when pressed.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#127897;</span><strong>KY-004</strong></div>
            <span>A small push button module. Connect <code>VCC</code>, <code>GND</code>, and signal pin <code>S</code>. Read <code>S</code> with <code>digitalRead()</code>. It reads <code>LOW</code> when pressed and <code>HIGH</code> when released. Click the cap to toggle it.</span>
          </div>
        </div>

        <div class="help-comp-section-title">Peripherals</div>
        <div class="help-comp-grid">
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#9881;</span><strong>SG90</strong></div>
            <span>Rotates to an angle. Connect <code>VCC</code>, <code>GND</code>, and signal pin <code>PWM</code>. In Arduino mode, use the <code>Servo</code> library and <code>servo.write(angle)</code> from <code>0</code> to <code>180</code>. In MicroPython, PWM duty changes the displayed angle. The horn rotates on the canvas.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128276;</span><strong>Buzzer</strong></div>
            <span>Makes a beep sound in projects. Connect <code>+</code> to a GPIO pin and <code>-</code> to <code>GND</code>. Open <code>More → Sound</code> to enable audio, then use <code>tone(pin, frequency)</code> to play and <code>noTone(pin)</code> to stop.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#128223;</span><strong>SSD1306</strong></div>
            <span>Shows text or simple graphics. Connect <code>VCC</code>, <code>GND</code>, <code>SCL</code>, and <code>SDA</code>. In Arduino mode, use <code>Wire</code> and <code>Adafruit_SSD1306</code>; in MicroPython, use <code>ssd1306.SSD1306_I2C</code>. On ESP32, the common wiring is <code>SCL</code> to <code>D22</code> and <code>SDA</code> to <code>D21</code>. The screen updates while your sketch runs.</span>
          </div>
          <div class="help-comp-card">
            <div class="help-comp-top"><span class="help-comp-icon">&#12336;</span><strong>Resistor</strong></div>
            <span>A small safety component for LEDs. Connect one end to the GPIO and the other end to LED <code>+</code>. Either resistor direction works.</span>
          </div>
        </div>

        <div class="help-tip">
          &#128161; <strong>Simulator tip:</strong> The output logic shown above describes SensorsHub behavior. Real modules can vary by manufacturer, so check your datasheet or test the physical module before assuming <code>HIGH</code> or <code>LOW</code>.
        </div>
      </div>

      <div class="help-pane" id="help-pane-shortcuts">
        <p class="help-intro">Use these shortcuts and gestures to work faster on desktop and mobile.</p>

        <div class="help-shortcut-section">Desktop</div>
        <div class="help-shortcut-table">
          <div class="help-shortcut-row"><div class="help-shortcut-keys"><kbd>W</kbd></div><div class="help-shortcut-label">Activate Wire tool</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys"><kbd>M</kbd></div><div class="help-shortcut-label">Activate Move tool</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys"><kbd>D</kbd></div><div class="help-shortcut-label">Activate Delete tool</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys"><kbd>C</kbd></div><div class="help-shortcut-label">Activate Color tool</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys"><kbd>Ctrl</kbd> + <kbd>Z</kbd></div><div class="help-shortcut-label">Undo last action</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys"><kbd>Ctrl</kbd> + <kbd>Y</kbd></div><div class="help-shortcut-label">Redo the last undone action</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys"><kbd>Esc</kbd></div><div class="help-shortcut-label">Cancel the current wire or close the help modal</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys"><kbd>Scroll</kbd></div><div class="help-shortcut-label">Zoom in / out on the canvas</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys">Hover near pin</div><div class="help-shortcut-label">Show pin tooltip with name, type, and connection status</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys">Click wire</div><div class="help-shortcut-label">Select a wire to change its color or reset its route</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys">Drag &#9670; diamond</div><div class="help-shortcut-label">Slide a straight wire piece to bend it</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys">Double-click &#9679; corner</div><div class="help-shortcut-label">Remove a bend (kept if the wire needs a corner)</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys">Hold panel header</div><div class="help-shortcut-label">After about half a second, drag Serial Monitor, Serial Plotter, or Component State on desktop. Positions reset after refresh. The ESP32 Control Panel stays fixed.</div></div>
        </div>

        <div class="help-shortcut-section">Mobile</div>
        <div class="help-shortcut-table">
          <div class="help-shortcut-row"><div class="help-shortcut-keys">&#128204; Studio tab</div><div class="help-shortcut-label">Switch to canvas view - tap the Build Kit panel to add components</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys">{ } Code tab</div><div class="help-shortcut-label">Switch to code editor view</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys">Pinch gesture</div><div class="help-shortcut-label">Zoom in / out on the canvas</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys">Tap a pin, then wait</div><div class="help-shortcut-label">Show pin details after 0.8 seconds; quick taps remain available for wiring</div></div>
          <div class="help-shortcut-row"><div class="help-shortcut-keys">Drag &#9670; diamond</div><div class="help-shortcut-label">Slide a straight wire piece to bend it</div></div>
        </div>

        <div class="help-tip">
          &#128161; <strong>Tip:</strong> Press <kbd>Esc</kbd> any time to cancel a wire you started drawing or to close this help modal.
        </div>
      </div>

      <div class="help-pane" id="help-pane-rules">
        <p class="help-intro">SensorsHub is a learning simulator, not a full replacement for real ESP32 or Pico hardware. Follow these rules to get the most reliable results.</p>

        <div class="help-step">
          <div class="help-step-badge">1</div>
          <div class="help-step-content">
            <div class="help-step-title">Match the board to the code mode</div>
            <div class="help-step-desc">Use <strong>ESP32</strong> with <strong>Arduino (.ino)</strong> mode. Use <strong>Pico</strong> with <strong>MicroPython (.py)</strong> mode. If the board and language do not match, the simulator will not run and a warning will appear.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">2</div>
          <div class="help-step-content">
            <div class="help-step-title">Wire every required pin</div>
            <div class="help-step-desc">Do not connect only the signal pin. Most parts also need <strong>VCC</strong> and <strong>GND</strong>. If one required wire is missing, the component shows a <strong>&#9888; NOT WIRED</strong> warning on the canvas and may stay inactive or always read <code>0</code>.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">3</div>
          <div class="help-step-content">
            <div class="help-step-title">Verify your module's output logic</div>
            <div class="help-step-desc">Each component card in the <strong>&#128230; Components</strong> tab shows how that part behaves inside this simulator. Real modules may differ depending on the manufacturer, so always test your physical hardware separately.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">4</div>
          <div class="help-step-content">
            <div class="help-step-title">Test one component at a time first</div>
            <div class="help-step-desc">Before building a bigger project, confirm that each LED, button, sensor, or motor works by itself. This makes wiring mistakes and pin mismatches much easier to find and fix.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">5</div>
          <div class="help-step-content">
            <div class="help-step-title">Keep MicroPython code simple</div>
            <div class="help-step-desc">You can write MicroPython directly at the top level; <code>setup()</code> and <code>loop()</code> functions are optional. Use one main <code>while True:</code> loop, one statement per line, and basic <code>if / elif / else</code> logic. Basic <code>try/except</code> is supported for simulator/runtime errors, including inside simple <code>if</code> blocks. Simple helper functions without arguments are supported. Avoid classes and functions with parameters unless you have tested them in this simulator.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">6</div>
          <div class="help-step-content">
            <div class="help-step-title">Use simulator-supported commands</div>
            <div class="help-step-desc">For MicroPython, begin with <code>Pin</code> and <code>value()</code> for buttons and LEDs, <code>ADC.read_u16()</code> for analog sensors, <code>PWM.freq()</code> and <code>PWM.duty_u16()</code> for PWM parts, <code>time.sleep()</code> for waiting, <code>print()</code> for messages, and <code>time_pulse_us()</code> for distance sensors. These are simulator commands, not a complete replacement for every MicroPython library.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">7</div>
          <div class="help-step-content">
            <div class="help-step-title">Interact with the parts on the canvas</div>
            <div class="help-step-desc">Some components have sliders or clickable areas on the canvas that let you simulate input during a running sketch. Check each component card in the <strong>&#128230; Components</strong> tab to see how to interact with it.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">8</div>
          <div class="help-step-content">
            <div class="help-step-title">Run again after code or wiring changes</div>
            <div class="help-step-desc">If you edit code, move wires, or replace parts while the simulation is running, press the toolbar's <strong>&#9632; Stop</strong>, then <strong>&#9654; Run</strong> again so the simulator reloads the current circuit and program state cleanly.</div>
          </div>
        </div>

        <div class="help-tip">
          &#128161; <strong>Quick reminder:</strong> If a reading always stays at <code>0</code>, first check the board mode, then check the exact pin numbers, then confirm that every required wire for that component is connected. If readings seem inverted, your physical module may use different output logic than SensorsHub - check the datasheet for your specific module.
        </div>
      </div>


      <div class="help-pane active" id="help-pane-beta">
        <p class="help-intro"><strong>Beta notice:</strong> SensorsHub is still a prototype for learning and classroom practice. It is useful for testing beginner circuits and code, but it may not match real hardware perfectly in every situation.</p>

        <div class="help-step">
          <div class="help-step-badge">B1</div>
          <div class="help-step-content">
            <div class="help-step-title">Built for beginner project patterns</div>
            <div class="help-step-desc">SensorsHub focuses on common Arduino and MicroPython lessons: LEDs, buttons, sensors, serial input, simple conditions, loops, and basic component control. Advanced C++ syntax, complex Python structures, custom classes, and unusual library behavior may not be fully simulated yet.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">B2</div>
          <div class="help-step-content">
            <div class="help-step-title">Some features are still being improved</div>
            <div class="help-step-desc">Serial input, MicroPython conversion, sensor timing, and library behavior are being improved as more student examples are tested. If a simple sketch behaves differently from real hardware, it may be a simulator limitation rather than a mistake in your code.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">B3</div>
          <div class="help-step-content">
            <div class="help-step-title">Wiring warnings are learning guides</div>
            <div class="help-step-desc">If a placed component is missing required pins, Run does not start and a banner stays on screen until you fix the wiring, press Stop, or dismiss it. If no matching component is placed at all, writing to that pin may stay silent, similar to real hardware where the board cannot know what is connected externally.</div>
          </div>
        </div>

        <div class="help-step">
          <div class="help-step-badge">B4</div>
          <div class="help-step-content">
            <div class="help-step-title">Always final-check on real hardware</div>
            <div class="help-step-desc">Use SensorsHub to learn, debug wiring logic, and test beginner code quickly. Before submitting, presenting, or building a final project, test again on the actual ESP32 or Pico with your real modules.</div>
          </div>
        </div>

        <div class="help-tip">
          &#128161; <strong>Helpful feedback:</strong> If a beginner project works on real hardware but not in SensorsHub, note the component, wiring, and exact code pattern. Those reports help make the simulator better.
        </div>
      </div>

    </div>

    <div class="help-footer">
      <div class="help-footer-left">
        <span class="help-footer-brand">SensorsHub</span>
        <span class="help-footer-uni">University of Eastern Pangasinan</span>
      </div>
      <button class="btn green help-footer-btn" onclick="closeHelp()">Got it &#10003;</button>
    </div>

  </div>
</div>
`;
