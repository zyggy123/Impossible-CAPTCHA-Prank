/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const imperceptibleBorderChallenge: Challenge = {
  type: 'grid',
  instruction: "Select the square with the almost invisible border.",
  generator: (grid, createGridItem) => {
    const outlierIndex = Math.floor(Math.random() * 9);
    for (let i = 0; i < 9; i++) {
      const item = createGridItem!(i);
      item.style.backgroundColor = '#fdfdfd';
      if (i === outlierIndex) {
        item.style.border = '1px solid #fcfcfc';
      } else {
        item.style.border = '1px solid #fdfdfd';
      }
      grid.appendChild(item);
    }
    return [outlierIndex];
  },
};