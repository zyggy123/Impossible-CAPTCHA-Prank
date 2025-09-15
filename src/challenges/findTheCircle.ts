/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const findTheCircleChallenge: Challenge = {
  type: 'grid',
  instruction: "Select the circle.",
  generator: (grid, createGridItem) => {
    const circleIndex = Math.floor(Math.random() * 9);
    for (let i = 0; i < 9; i++) {
      const item = createGridItem!(i);
      if (i === circleIndex) {
        item.classList.add('circle');
      }
      item.style.backgroundColor = `hsl(${Math.random() * 360}, 5%, 85%)`;
      grid.appendChild(item);
    }
    return [circleIndex];
  },
};