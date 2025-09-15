/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const morseCodeBlinkChallenge: Challenge = {
  type: 'grid',
  instruction: "Select the square blinking SOS in Morse code.",
  generator: (grid, createGridItem) => {
    for (let i = 0; i < 9; i++) {
      const item = createGridItem!(i);
      item.classList.add('blinking-item');
      const duration = Math.random() * 0.5 + 0.3;
      const delay = Math.random() * 0.5;
      item.style.animationDuration = `${duration}s`;
      item.style.animationDelay = `${delay}s`;
      grid.appendChild(item);
    }
    return [-1]; // Impossible
  },
};