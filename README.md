# SensorsHub Simulator

SensorsHub is a browser-based learning simulator for building and testing beginner electronics projects with ESP32 and Raspberry Pi Pico boards. It is designed for classroom practice, quick experiments, and debugging circuit logic before moving to physical hardware.

## What it does

- Build circuits by dragging boards, sensors, lights, buttons, displays, motors, and other components onto the canvas.
- Connect component pins with the Wire tool.
- Automatically route wires around components and preview a wire route while dragging.
- Move, bend, delete, and undo wiring changes.
- Search and organize components by category.
- Write and run beginner Arduino-style or MicroPython-style sketches.
- Simulate common inputs and outputs, including LEDs, buttons, analog values, distance, temperature, humidity, displays, servos, buzzers, and serial interaction.
- See wiring warnings when required power, ground, or signal connections are missing.
- Save a project to a file and load it again later.
- Use the built-in Help panel for wiring instructions, component behavior, examples, and troubleshooting.
- Open the Serial menu to use the Serial Monitor or Serial Plotter.
- Pause, resume, clear, and copy Serial Monitor output; `/clear` is also supported.
- Plot labeled numeric values such as temperature, humidity, or joystick readings.
- Switch the dashboard between Component State and Code Variables.
- Select a wire to see its endpoints, change its color, reset its color, or reset its route.

## Getting started

1. Open `index.html` in a modern browser, or serve this folder with any simple static web server.
2. Choose a board mode from the Studio interface.
3. Open the component palette and drag parts onto the canvas.
4. Select the Wire tool and connect the required pins, including VCC and GND where needed.
5. Open the Code panel, choose Arduino or MicroPython, and enter a sketch.
6. Run the simulation and interact with supported components on the canvas.

## Useful controls

- **File**: Save the current project or load a previously saved project.
- **Serial**: Open the Serial Monitor or Serial Plotter.
- **Speed**: Choose Slow, Normal, or Fast simulation speed. Normal is the default.
- **More**: Open the code editor, dashboard tools, wiring controls, and circuit validation.
- **Selected wire panel**: Select a wire in Wire or Move mode to change its color or reset its route.

The Serial Plotter recognizes labeled numeric output, for example:

```text
Temperature: 25.5
Humidity: 60
```

When multiple labels are available, use the plotter arrows to switch between series.

## Code and execution notes

Use one statement per line. Put `{`, `}`, `else`, and `catch` on their own lines. The simulator reports unsupported statements in the Serial Monitor and marks the related editor line instead of silently skipping it.

Arduino supports common beginner features such as `setup()`, `loop()`, GPIO and analog functions, timing functions, `Serial`, conditions, loops, `switch/case`, `try/catch`, arrays, helper functions, math helpers, and the supported DHT, Wire, SSD1306, and Servo libraries. MicroPython supports `machine.Pin`, `time.sleep`, `print`, `dht`, and `ssd1306`.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Main application layout, menus, editor, and project save/load actions |
| `style.css` | Application styling and responsive interface layout |
| `components.js` | Component definitions, palette behavior, placement, and component state |
| `drawing.js` | Canvas rendering, wires, previews, and visual interaction |
| `interaction.js` | Selection, dragging, wiring, editing, and keyboard interaction |
| `simulator.js` | Sketch execution and simulated component behavior |
| `LibraryRegistry.js` | Board and library metadata used by the simulator |
| `helpTemplate.js` | Built-in help, wiring guidance, and component documentation |
| `libraries/` | Supporting library files and simulator resources |

## Important note

SensorsHub is an educational prototype. Its simulated behavior is intentionally focused on common beginner projects and may not exactly match every real module or board. Always check the physical component datasheet and test the final project on real ESP32 or Pico hardware before relying on it.

## Deployment

This is a static web application and can be deployed to Vercel, GitHub Pages, or another static hosting service. The deployment should use the repository's `main` branch and serve the project root, where `index.html` is located.

## Credits

SensorsHub Simulator — University of Eastern Pangasinan.

