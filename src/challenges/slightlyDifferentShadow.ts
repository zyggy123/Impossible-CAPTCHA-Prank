/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const slightlyDifferentShadowChallenge: Challenge = {
  type: 'grid',
  instruction: "Select the square with the different shadow.",
  generator: (grid, createGridItem) => {
    const outlierIndex = Math.floor(Math.random() * 9);
    for (let i = 0; i < 9; i++) {
      const item = createGridItem!(i);
      item.style.backgroundColor = `hsl(0, 0%, 98%)`;
      const shadow = i === outlierIndex ? '0px 2px 5px 1px rgba(0,0,0,0.1)' : '0px 2px 5px 0px rgba(0,0,0,0.1)';
      item.style.boxShadow = shadow;
      grid.appendChild(item);
    }
    return [outlierIndex];
  },
};