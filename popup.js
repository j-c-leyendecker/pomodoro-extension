// Pomodoro Timer Extension - popup.js
// Handles countdown logic, work/break switching, persistent settings, and display updates.

// Default durations in minutes
const DEFAULTS = {
  work: 25,
  break: 5
};

// Application state
const state = {
  mode: 'work',            // 'work' | 'break'
  timeLeft: 0,             // seconds remaining in current session
  isRunning: false,        // whether the countdown is active
  intervalId: null,        // setInterval reference
  workDuration: DEFAULTS.work,
  breakDuration: DEFAULTS.break
};

// DOM elements
const modeLabel = document.getElementById('mode-label');
const timerDisplay = document.getElementById('timer');
const startPauseBtn = document.getElementById('start-pause-btn');
const resetBtn = document.getElementById('reset-btn');
const workInput = document.getElementById('work-min');
const breakInput = document.getElementById('break-min');

/**
 * Load saved durations from Chrome storage and initialise the display.
 * Falls back to defaults if nothing is stored yet.
 */
function loadSettings() {
  chrome.storage.local.get({ work: DEFAULTS.work, break: DEFAULTS.break }, (result) => {
    state.workDuration = result.work;
    state.breakDuration = result.break;

    workInput.value = state.workDuration;
    breakInput.value = state.breakDuration;

    resetTimer();
  });
}

/**
 * Persist current durations to Chrome storage.
 */
function saveSettings() {
  chrome.storage.local.set({
    work: state.workDuration,
    break: state.breakDuration
  });
}

/**
 * Convert total seconds into an MM:SS string.
 */
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Refresh all UI elements to match the current state.
 */
function updateDisplay() {
  modeLabel.textContent = state.mode.charAt(0).toUpperCase() + state.mode.slice(1);
  timerDisplay.textContent = formatTime(state.timeLeft);
  startPauseBtn.textContent = state.isRunning ? 'Pause' : 'Start';
}

/**
 * Begin the countdown. If time has reached zero, reset to the current
 * mode's duration first so the timer starts from the full length.
 */
function startTimer() {
  if (state.timeLeft <= 0) {
    resetTimer();
  }

  state.isRunning = true;
  state.intervalId = setInterval(tick, 1000);
  updateDisplay();
}

/**
 * Stop the countdown without changing the remaining time.
 */
function pauseTimer() {
  state.isRunning = false;
  if (state.intervalId !== null) {
    clearInterval(state.intervalId);
    state.intervalId = null;
  }
  updateDisplay();
}

/**
 * Toggle between running and paused.
 */
function toggleTimer() {
  if (state.isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

/**
 * Reset the timer to the full duration of the current mode and pause it.
 */
function resetTimer() {
  pauseTimer();
  state.timeLeft = state.mode === 'work'
    ? state.workDuration * 60
    : state.breakDuration * 60;
  updateDisplay();
}

/**
 * Decrement the timer by one second. When it reaches zero, automatically
 * switch to the other mode (work <-> break) and start that session.
 */
function tick() {
  state.timeLeft--;

  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    switchMode();
  }

  updateDisplay();
}

/**
 * Switch between work and break, set the time for the new mode,
 * and begin counting down immediately.
 */
function switchMode() {
  pauseTimer();

  state.mode = state.mode === 'work' ? 'break' : 'work';
  state.timeLeft = state.mode === 'work'
    ? state.workDuration * 60
    : state.breakDuration * 60;

  startTimer();
  updateDisplay();
}

// Button listeners
startPauseBtn.addEventListener('click', toggleTimer);
resetBtn.addEventListener('click', resetTimer);

// Work duration input
workInput.addEventListener('change', () => {
  const value = parseInt(workInput.value, 10);

  if (Number.isInteger(value) && value >= 1 && value <= 120) {
    state.workDuration = value;
    saveSettings();

    // If not running and currently in work mode, refresh the display
    if (!state.isRunning && state.mode === 'work') {
      resetTimer();
    }
  } else {
    workInput.value = state.workDuration;
  }
});

// Break duration input
breakInput.addEventListener('change', () => {
  const value = parseInt(breakInput.value, 10);

  if (Number.isInteger(value) && value >= 1 && value <= 60) {
    state.breakDuration = value;
    saveSettings();

    // If not running and currently in break mode, refresh the display
    if (!state.isRunning && state.mode === 'break') {
      resetTimer();
    }
  } else {
    breakInput.value = state.breakDuration;
  }
});

// Initialise the popup
loadSettings();
