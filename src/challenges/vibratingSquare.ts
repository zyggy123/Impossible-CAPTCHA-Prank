/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const vibratingSquareChallenge: Challenge = {
  type: 'grid',
  instruction: "Select the subtly vibrating square.",
  generator: (grid, createGridItem) => {
    const outlierIndex = Math.floor(Math.random() * 9);
    for (let i = 0; i < 9; i++) {
      const item = createGridItem!(i);
      item.style.backgroundColor = `hsl(60, 40%, 70%)`;
      if (i === outlierIndex) {
        item.classList.add('vibrating');
      }
      grid.appendChild(item);
    }
    return [outlierIndex];
  },
};