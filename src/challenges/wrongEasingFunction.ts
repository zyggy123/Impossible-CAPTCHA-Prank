/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const wrongEasingFunctionChallenge: Challenge = {
  type: 'grid',
  instruction: "Select the square that moves differently.",
  generator: (grid, createGridItem) => {
    const outlierIndex = Math.floor(Math.random() * 9);
    for (let i = 0; i < 9; i++) {
      const item = createGridItem!(i);
      item.classList.add('bobbing');
      item.style.animationDuration = '2s';
      item.style.backgroundColor = `hsl(300, 50%, 80%)`;
      if (i === outlierIndex) {
        item.style.animationTimingFunction = 'linear';
      } else {
        item.style.animationTimingFunction = 'ease-in-out';
      }
      grid.appendChild(item);
    }
    return [outlierIndex];
  },
};