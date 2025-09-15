/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const misalignedGridChallenge: Challenge = {
  type: 'grid',
  instruction: "Select the misaligned square.",
  generator: (grid, createGridItem) => {
    const misalignedIndex = Math.floor(Math.random() * 9);
    for (let i = 0; i < 9; i++) {
      const item = createGridItem!(i);
      item.style.backgroundColor = `hsl(240, 30%, 80%)`;
      if (i === misalignedIndex) {
        item.style.position = 'relative';
        item.style.left = '2px';
        item.style.top = '1px';
      }
      grid.appendChild(item);
    }
    return [misalignedIndex];
  },
};