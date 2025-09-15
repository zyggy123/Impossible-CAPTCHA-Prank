/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const subtleRotationChallenge: Challenge = {
  type: 'grid',
  instruction: "Select the square with a slight rotation.",
  generator: (grid, createGridItem) => {
    const rotatedIndex = Math.floor(Math.random() * 9);
    for (let i = 0; i < 9; i++) {
      const item = createGridItem!(i);
      item.style.backgroundColor = `hsl(120, 30%, 80%)`;
      if (i === rotatedIndex) {
        item.style.transform = 'rotate(0.5deg)';
      }
      grid.appendChild(item);
    }
    return [rotatedIndex];
  },
};