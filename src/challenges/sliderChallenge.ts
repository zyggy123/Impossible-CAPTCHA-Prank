/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const sliderChallenge: Challenge = {
  type: 'slider',
  instruction: "Slide the knob to the exact target position.",
  generator: (container) => {
    const track = container.querySelector('.slider-track') as HTMLDivElement;
    const target = container.querySelector('.slider-target') as HTMLDivElement;
    
    // Position the target randomly, but not too close to the edges
    const trackWidth = track.offsetWidth;
    const randomPercent = Math.random() * 0.6 + 0.2; // 20% to 80%
    const targetPosition = trackWidth * randomPercent;

    target.style.left = `${targetPosition - (target.offsetWidth / 2)}px`;

    // Return the exact pixel value as the answer
    return targetPosition;
  },
};