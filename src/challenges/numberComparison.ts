/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const numberComparisonChallenge: Challenge = {
  type: 'grid',
  instruction: "Select all squares containing a number greater than 5.",
  generator: (grid, createGridItem) => {
    const correctIndices: number[] = [];
    for (let i = 0; i < 9; i++) {
      const item = createGridItem!(i);
      const number = Math.floor(Math.random() * 10); // 0-9
      
      item.classList.add('char-item'); // Reuse style for large characters
      item.textContent = String(number);

      if (number > 5) {
        correctIndices.push(i);
      }
      
      grid.appendChild(item);
    }
    return correctIndices;
  },
};