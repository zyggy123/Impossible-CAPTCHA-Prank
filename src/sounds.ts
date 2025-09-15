/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

let audioCtx: AudioContext | null = null;

/**
 * Initializes the AudioContext. Must be called from a user-initiated event.
 */
export function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
}

/**
 * Plays a simple sound with a given frequency, duration, and type.
 */
function playSound(frequency: number, duration: number, type: OscillatorType, volume: number = 0.3) {
  if (!audioCtx) return;

  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

  gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

  oscillator.start(audioCtx.currentTime);
  oscillator.stop(audioCtx.currentTime + duration);
}

/**
 * Plays a pleasant, rising two-tone sound for success.
 */
export function playSuccessSound() {
    if (!audioCtx) return;
    playSound(523.25, 0.15, 'sine', 0.2); // C5
    setTimeout(() => playSound(783.99, 0.2, 'sine', 0.2), 100); // G5
}

/**
 * Plays a dissonant, descending sound for failure.
 */
export function playFailureSound() {
    if (!audioCtx) return;
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.type = 'sawtooth';
    gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);

    oscillator.frequency.setValueAtTime(200, audioCtx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.3);
    
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.3);
}

/**
 * Plays a short, sharp click sound.
 */
export function playClickSound() {
    playSound(1200, 0.08, 'triangle', 0.15);
}

/**
 * Plays a low thud for grabbing the slider.
 */
export function playSliderGrabSound() {
    playSound(150, 0.05, 'square', 0.1);
}

/**
 * Plays a slightly higher thud for releasing the slider.
 */
export function playSliderReleaseSound() {
    playSound(200, 0.05, 'square', 0.1);
}
