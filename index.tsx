/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SOLVABLE_CHALLENGES, IMPOSSIBLE_CHALLENGES } from './src/challenges';
import type { Challenge } from './src/challenges/challenge.types';
import { initAudio, playClickSound, playFailureSound, playSliderGrabSound, playSliderReleaseSound, playSuccessSound } from './src/sounds';

// --- DOM Element References ---
const downloadBtn = document.getElementById('downloadBtn') as HTMLButtonElement;
const initialCard = document.getElementById('initialCard') as HTMLDivElement;
const loadingScreen = document.getElementById('loadingScreen') as HTMLDivElement;
const progressBar = document.getElementById('progressBar') as HTMLDivElement;
const successMessageContainer = document.getElementById('successMessageContainer') as HTMLDivElement;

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

// Share Elements
const copyLinkBtn = document.getElementById('copyLinkBtn') as HTMLButtonElement;
const shareLinkInput = document.getElementById('shareLink') as HTMLInputElement;

// --- Settings Modal Elements ---
const settingsTrigger = document.getElementById('settingsTrigger') as HTMLAnchorElement;
const settingsOverlay = document.getElementById('settingsOverlay') as HTMLDivElement;
const settingsForm = document.getElementById('settingsForm') as HTMLFormElement;
const closeSettingsBtn = document.getElementById('closeSettingsBtn') as HTMLButtonElement;
const logoTextInput = document.getElementById('logoTextInput') as HTMLInputElement;
const fileNameInput = document.getElementById('fileNameInput') as HTMLInputElement;
const fileDescriptionInput = document.getElementById('fileDescriptionInput') as HTMLInputElement;
const uploaderNameInput = document.getElementById('uploaderNameInput') as HTMLInputElement;
const fileSizeInput = document.getElementById('fileSizeInput') as HTMLInputElement;

// --- Prank Modal Elements ---
const helpLink = document.getElementById('helpLink') as HTMLAnchorElement;
const prankOverlay = document.getElementById('prankOverlay') as HTMLDivElement;
const closePrankBtn = document.getElementById('closePrankBtn') as HTMLButtonElement;

// --- Page Content Elements to Customize ---
const logoTextEl = document.getElementById('logoText') as HTMLAnchorElement;
const fileNameEl = document.getElementById('fileName') as HTMLHeadingElement;
const fileDescriptionEl = document.getElementById('fileDescription') as HTMLParagraphElement;
const uploaderNameEl = document.getElementById('uploaderName') as HTMLSpanElement;
const fileSizeEl = document.getElementById('fileSize') as HTMLSpanElement;


// Populate the share link input with the current page's URL
if (shareLinkInput) {
    shareLinkInput.value = window.location.href;
}

// --- State ---
let progress = 0;
let captchaTimerInterval: number | undefined;
let currentCorrectAnswer: any;
let isCaptchaOpen = false;
let currentChallenge: Challenge | null = null;
let isDragging = false;
let audioInitialized = false;
let solvableSuccessCount = 0;
let impossibleChallengeThreshold = 4 + Math.floor(Math.random() * 3); // 4, 5, or 6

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

  // Select a challenge from the appropriate pool
  let challengePool: Challenge[];
  if (solvableSuccessCount >= impossibleChallengeThreshold) {
    challengePool = IMPOSSIBLE_CHALLENGES;
  } else {
    challengePool = SOLVABLE_CHALLENGES;
  }
  currentChallenge = challengePool[Math.floor(Math.random() * challengePool.length)];
  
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
        solvableSuccessCount = 0; // Reset counter
        impossibleChallengeThreshold = 4 + Math.floor(Math.random() * 3); // Get a new threshold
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
    solvableSuccessCount++;
    updateProgressBar();
    
    spinner.classList.add('hidden');
    checkmark.classList.remove('hidden');
    recaptchaCheckbox.setAttribute('aria-checked', 'true');

    if (progress >= 100) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            successMessageContainer.classList.remove('hidden');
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

// --- Settings Modal Logic ---
const SETTINGS_KEY = 'prankAppSettings';

interface Settings {
    logoText: string;
    fileName: string;
    fileDescription: string;
    uploaderName: string;
    fileSize: string;
}

function applySettings(settings: Settings) {
    logoTextEl.textContent = settings.logoText;
    fileNameEl.textContent = settings.fileName;
    fileDescriptionEl.textContent = settings.fileDescription;
    uploaderNameEl.textContent = `Uploaded by: ${settings.uploaderName}`;
    fileSizeEl.textContent = `Size: ${settings.fileSize}`;
}

function populateForm(settings: Settings) {
    logoTextInput.value = settings.logoText;
    fileNameInput.value = settings.fileName;
    fileDescriptionInput.value = settings.fileDescription;
    uploaderNameInput.value = settings.uploaderName;
    fileSizeInput.value = settings.fileSize;
}

function saveSettings() {
    const settings: Settings = {
        logoText: logoTextInput.value,
        fileName: fileNameInput.value,
        fileDescription: fileDescriptionInput.value,
        uploaderName: uploaderNameInput.value,
        fileSize: fileSizeInput.value
    };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    applySettings(settings);
}

function loadSettings() {
    const savedSettings = localStorage.getItem(SETTINGS_KEY);
    if (savedSettings) {
        try {
            const settings = JSON.parse(savedSettings);
            applySettings(settings);
            populateForm(settings);
        } catch (error) {
            console.error("Failed to parse settings from localStorage", error);
        }
    } else {
        // If no settings saved, populate form with default values from the page
        populateForm({
            logoText: logoTextEl.textContent || '',
            fileName: fileNameEl.textContent || '',
            fileDescription: fileDescriptionEl.textContent || '',
            uploaderName: uploaderNameEl.textContent?.replace('Uploaded by: ', '') || '',
            fileSize: fileSizeEl.textContent?.replace('Size: ', '') || ''
        });
    }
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

copyLinkBtn.addEventListener('click', () => {
  if (!shareLinkInput || copyLinkBtn.classList.contains('copied')) return;

  navigator.clipboard.writeText(shareLinkInput.value).then(() => {
    const originalText = copyLinkBtn.textContent;
    copyLinkBtn.textContent = 'Copied!';
    copyLinkBtn.classList.add('copied');
    
    setTimeout(() => {
      copyLinkBtn.textContent = originalText;
      copyLinkBtn.classList.remove('copied');
    }, 2000);
  }).catch(err => {
    console.error('Failed to copy text: ', err);
  });
});

// Settings Modal Event Listeners
settingsTrigger.addEventListener('click', (e) => {
    e.preventDefault();
    settingsOverlay.classList.remove('hidden');
});

closeSettingsBtn.addEventListener('click', () => {
    settingsOverlay.classList.add('hidden');
});

settingsOverlay.addEventListener('click', (e) => {
    if (e.target === settingsOverlay) {
        settingsOverlay.classList.add('hidden');
    }
});

settingsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    saveSettings();
    settingsOverlay.classList.add('hidden');
});

// Prank Modal Event Listeners
helpLink.addEventListener('click', (e) => {
    e.preventDefault();
    prankOverlay.classList.remove('hidden');
});

closePrankBtn.addEventListener('click', () => {
    prankOverlay.classList.add('hidden');
});

prankOverlay.addEventListener('click', (e) => {
    if (e.target === prankOverlay) {
        prankOverlay.classList.add('hidden');
    }
});

// --- Initial Load ---
document.addEventListener('DOMContentLoaded', loadSettings);