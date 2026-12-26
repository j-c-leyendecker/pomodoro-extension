# Pomodoro Timer Extension

A browser extension popup that runs a Pomodoro timer with customizable work and break durations. Works in Chrome and Edge.

## Features

- Countdown timer with work and break sessions
- Automatic switching between work and break when time reaches zero
- Customizable work duration (1–120 minutes)
- Customizable break duration (1–60 minutes)
- Settings saved automatically to your browser storage
- Start, pause, and reset controls

## Installing the Extension

### Chrome

1. Download or clone this project folder to your computer.
2. Open Chrome and go to `chrome://extensions`.
3. Turn on **Developer mode** using the toggle in the top-right corner.
4. Click the **Load unpacked** button that appears.
5. Select the folder containing `manifest.json`, `popup.html`, `popup.css`, and `popup.js`.
6. The Pomodoro Timer icon will appear in your toolbar. Click it to open the popup.

### Edge

1. Download or clone this project folder to your computer.
2. Open Edge and go to `edge://extensions`.
3. Turn on **Developer mode** using the toggle in the bottom-left corner.
4. Click the **Load unpacked** button that appears.
5. Select the folder containing `manifest.json`, `popup.html`, `popup.css`, and `popup.js`.
6. The Pomodoro Timer icon will appear in your toolbar. Click it to open the popup.

## Using the Timer

1. Click the extension icon to open the popup.
2. The timer starts in **Work** mode with your saved or default duration.
3. Click **Start** to begin the countdown. The button changes to **Pause** while running.
4. Click **Pause** to stop the countdown without changing the remaining time.
5. Click **Reset** to return to the full duration of the current mode and pause.
6. When the timer reaches zero, it automatically switches to the other mode (Work ↔ Break) and starts counting down.
7. To change durations, type new values into the **Work (min)** and **Break (min)** fields and press Enter or click outside the input. Values are saved automatically.

## File Structure

```
pomodoro-timer/
├── manifest.json
├── popup.html
├── popup.css
└── popup.js
```

## Notes

- The extension runs entirely inside the popup. Closing the popup pauses the timer.
- Durations are stored locally in your browser and persist between sessions.
- If you enter an invalid value, the input reverts to the last saved duration.
<<<FILE>>
