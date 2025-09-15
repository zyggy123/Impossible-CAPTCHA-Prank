/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const quantumStateChallenge: Challenge = {
  type: 'grid',
  instruction: "Select the square in a state of quantum superposition.",
  generator: (grid, createGridItem) => {
    for (let i = 0; i < 9; i++) {
      const item = createGridItem!(i);
      item.style.background = 'linear-gradient(45deg, #ccc, #eee, #ccc)';
      grid.appendChild(item);
    }
    return [-1]; // Impossible
  },
};