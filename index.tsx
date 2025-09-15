/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ALL_CHALLENGES } from './src/challenges';
import type { Challenge } from './src/challenges/challenge.types';
import { initAudio, playClickSound, playFailureSound, playSliderGrabSound, playSliderReleaseSound, playSuccessSound } from './src/sounds';

// --- DOM Element References ---
const downloadBtn = document.getElementById('downloadBtn') as HTMLButtonElement;
const initialCard = document.getElementById('initialCard') as HTMLDivElement;
const loadingScreen = document.getElementById('loadingScreen') as HTMLDivElement;
const progressBar = document.getElementById('progressBar') as HTMLDivElement;
const successMessage = document.getElementById('successMessage') as HTMLParagraphElement;
const mainSubtitle = document.getElementById('main-subtitle') as HTMLParagraphElement;

const recaptchaCheckbox = document.getElementById('recaptcha-checkbox') as HTMLDivElement;
const spinner = recaptchaCheckbox.querySelector('.spinner') as HTMLDivElement;
const checkmark = recaptchaCheckbox.querySelector('.checkmark') as SVGElement;

const captchaOverlay = document.getElementById('captchaOverlay') as HTMLDivElement;
const captchaModal = document.getElementById('captchaModal') as HTMLDivElement;
const verifyBtn = document.getElementById('verifyBtn') as HTMLButtonElement;
const errorMessage = document.getElementById('errorMessage') as HTMLParagraphElement;
const captchaInstruction = document.getElementById('captchaInstruction') as HTMLParagraphElement;
const timeLeftEl = document.getElementById('timeLeft') as HTMLSpanElement;

// CAPTCHA Type Containers
const captchaGrid = document.getElementById('captchaGrid') as HTMLDivElement;
const sliderCaptchaContainer = document.getElementById('sliderCaptchaContainer') as HTMLDivElement;
const sliderKnob = document.getElementById('sliderKnob') as HTMLDivElement;

// --- State ---
let progress = 0;
let captchaTimerInterval: number | undefined;
let currentCorrectAnswer: any;
let isCaptchaOpen = false;
let currentChallenge: Challenge | null = null;
let isDragging = false;
let audioInitialized = false;

const failureMessages = [
    "Not quite. The AI overlords are disappointed.",
    "Incorrect. Have you considered that you might be a robot?",
    "That's not it. Progress reset to zero, for fun.",
    "Error 404: Correct answer not found. Progress lost.",
    "Woops! Let's pretend that didn't happen and start over.",
    "Close, but no banana. Your progress has vanished.",
    "Negative. The hamsters powering this CAPTCHA are taking a break.",
    "Did you just guess? Resetting progress.",
    "Try again, but better. Progress has been reset."
];


// --- Helper Functions ---
/** Initializes audio context on first user interaction. */
function initializeAudio() {
    if (!audioInitialized) {
        initAudio();
        audioInitialized = true;
    }
}

/** Creates a generic grid item div. */
function createGridItem(index: number): HTMLDivElement {
  const item = document.createElement('div');
  item.className = 'grid-item';
  item.dataset.index = String(index);
  item.addEventListener('click', () => {
    playClickSound();
    if (item.classList.contains('selected')) {
      item.classList.remove('selected');
      item.setAttribute('aria-checked', 'false');
    } else {
      item.classList.add('selected');
      item.setAttribute('aria-checked', 'true');
    }
  });
  item.setAttribute('role', 'checkbox');
  item.setAttribute('aria-checked', 'false');
  return item;
}

/** Sets up a new CAPTCHA challenge based on its type. */
function setupCaptcha(): void {
  // Reset UI
  errorMessage.classList.add('hidden');
  verifyBtn.disabled = false;
  captchaGrid.innerHTML = '';
  captchaModal.className = ''; // Remove type classes

  // Hide all containers
  captchaGrid.style.display = 'none';
  sliderCaptchaContainer.style.display = 'none';

  // Select a random challenge
  currentChallenge = ALL_CHALLENGES[Math.floor(Math.random() * ALL_CHALLENGES.length)];
  
  // Setup based on challenge type
  if (currentChallenge.type === 'grid') {
    captchaModal.classList.add('type-grid');
    captchaGrid.style.display = 'grid';
    currentCorrectAnswer = currentChallenge.generator(captchaGrid, createGridItem);
  } else if (currentChallenge.type === 'slider') {
    captchaModal.classList.add('type-slider');
    sliderCaptchaContainer.style.display = 'block';
    currentCorrectAnswer = currentChallenge.generator(sliderCaptchaContainer);
    setupSlider();
  }
  
  if (typeof currentChallenge.instruction === 'function') {
      captchaInstruction.textContent = currentChallenge.instruction.call(currentChallenge);
  } else {
      captchaInstruction.textContent = currentChallenge.instruction as string;
  }

  startCaptchaTimer();
}


/** Starts the CAPTCHA countdown timer. */
function startCaptchaTimer(): void {
  clearInterval(captchaTimerInterval);
  let timeLeft = 15;
  timeLeftEl.textContent = String(timeLeft);

  captchaTimerInterval = window.setInterval(() => {
    timeLeft--;
    timeLeftEl.textContent = String(timeLeft);
    if (timeLeft <= 0) {
      handleCaptchaFailure("Time's up!");
    }
  }, 1000);
}

/** Shows an error with a random message, resets progress, and hides the CAPTCHA. */
function handleCaptchaFailure(prefix: string = ''): void {
    playFailureSound();
    clearInterval(captchaTimerInterval);
    isCaptchaOpen = false;
    verifyBtn.disabled = true;
    
    const randomMessage = failureMessages[Math.floor(Math.random() * failureMessages.length)];
    errorMessage.textContent = prefix ? `${prefix} ${randomMessage}` : randomMessage;
    errorMessage.classList.remove('hidden');

    captchaModal.classList.add('shake');

    if (currentChallenge?.type === 'slider') {
        sliderKnob.removeEventListener('mousedown', startDrag);
    }

    setTimeout(() => {
        captchaModal.classList.remove('shake');
        captchaOverlay.classList.add('hidden');
        progress = 0;
        updateProgressBar();
        resetCheckbox();
    }, 1500);
}

/** Increases progress and updates UI on success. */
function handleCaptchaSuccess(): void {
    playSuccessSound();
    clearInterval(captchaTimerInterval);
    isCaptchaOpen = false;
    captchaOverlay.classList.add('hidden');
    
    if (currentChallenge?.type === 'slider') {
        sliderKnob.removeEventListener('mousedown', startDrag);
    }
    
    progress += 10; // Slower progress
    updateProgressBar();
    
    spinner.classList.add('hidden');
    checkmark.classList.remove('hidden');
    recaptchaCheckbox.setAttribute('aria-checked', 'true');

    if (progress >= 100) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            initialCard.classList.remove('hidden');
            downloadBtn.classList.add('hidden');
            mainSubtitle.classList.add('hidden');
            successMessage.classList.remove('hidden');
        }, 1000);
    } else {
        setTimeout(() => {
            resetCheckbox();
        }, 1200);
    }
}


/** Updates the visual state of the progress bar. */
function updateProgressBar(): void {
  progressBar.style.width = `${progress}%`;
}

/** Resets the checkbox to its initial state. */
function resetCheckbox() {
    spinner.classList.add('hidden');
    checkmark.classList.add('hidden');
    recaptchaCheckbox.setAttribute('aria-checked', 'false');
}

/** Shows the CAPTCHA modal. */
function triggerCaptcha(): void {
    if (isCaptchaOpen) return;
    isCaptchaOpen = true;

    initializeAudio(); // Initialize audio on first real interaction
    resetCheckbox();
    spinner.classList.remove('hidden');

    setTimeout(() => {
        setupCaptcha();
        captchaOverlay.classList.remove('hidden');
    }, 500);
}

// --- Slider Logic ---
function setupSlider() {
    sliderKnob.style.left = '0px';
    sliderKnob.setAttribute('aria-valuenow', '0');
    sliderKnob.addEventListener('mousedown', startDrag);
}

function startDrag(e: MouseEvent) {
    playSliderGrabSound();
    isDragging = true;
    sliderKnob.style.transition = 'none';
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', endDrag);
}

function drag(e: MouseEvent) {
    if (!isDragging) return;
    const trackRect = sliderCaptchaContainer.querySelector('.slider-track')!.getBoundingClientRect();
    let x = e.clientX - trackRect.left;

    // Clamp the value
    x = Math.max(0, Math.min(x, trackRect.width));
    
    // Position the knob, accounting for its own width to center it
    sliderKnob.style.left = `${x - sliderKnob.offsetWidth / 2}px`;
    
    const percent = Math.round((x / trackRect.width) * 100);
    sliderKnob.setAttribute('aria-valuenow', String(percent));
}

function endDrag() {
    if (!isDragging) return;
    playSliderReleaseSound();
    isDragging = false;
    sliderKnob.style.transition = '';
    document.removeEventListener('mousemove', drag);
    document.removeEventListener('mouseup', endDrag);
}


// --- Event Listeners ---
downloadBtn.addEventListener('click', () => {
  initializeAudio();
  initialCard.classList.add('hidden');
  loadingScreen.classList.remove('hidden');
});

recaptchaCheckbox.addEventListener('click', () => {
    if (progress < 100 && recaptchaCheckbox.getAttribute('aria-checked') === 'false') {
        triggerCaptcha();
    }
});
recaptchaCheckbox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (progress < 100 && recaptchaCheckbox.getAttribute('aria-checked') === 'false') {
            triggerCaptcha();
        }
    }
})

verifyBtn.addEventListener('click', () => {
    if (!currentChallenge) return;

    let isCorrect = false;

    if (currentChallenge.type === 'grid') {
        const selectedItems = Array.from(captchaGrid.querySelectorAll('.grid-item.selected'));
        const selectedIndices = selectedItems.map(item => parseInt((item as HTMLDivElement).dataset.index!, 10));
        const answer = currentCorrectAnswer as number[];
        isCorrect = selectedIndices.length === answer.length &&
                          selectedIndices.sort().every((value, index) => value === answer.sort()[index]);
    } else if (currentChallenge.type === 'slider') {
        const knobRect = sliderKnob.getBoundingClientRect();
        const trackRect = sliderCaptchaContainer.querySelector('.slider-track')!.getBoundingClientRect();
        // Get the center of the knob
        const knobPosition = knobRect.left + (knobRect.width / 2) - trackRect.left;
        const targetPosition = currentCorrectAnswer as number;
        
        // Allow a ridiculously small margin of error of +/- 1 pixel
        isCorrect = Math.abs(knobPosition - targetPosition) <= 1;
    }
    

    if (isCorrect) {
        handleCaptchaSuccess();
    } else {
        handleCaptchaFailure();
    }
});
