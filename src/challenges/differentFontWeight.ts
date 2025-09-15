/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const differentFontWeightChallenge: Challenge = {
  type: 'grid',
  instruction: "Select the letter with the different font weight.",
  generator: (grid, createGridItem) => {
    const outlierIndex = Math.floor(Math.random() * 9);
    for (let i = 0; i < 9; i++) {
      const item = createGridItem!(i);
      item.classList.add('char-item');
      item.textContent = 'O';
      item.style.fontWeight = i === outlierIndex ? '500' : '400';
      grid.appendChild(item);
    }
    return [outlierIndex];
  },
};