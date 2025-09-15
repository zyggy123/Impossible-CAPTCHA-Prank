/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const darkestSquareChallenge: Challenge = {
  type: 'grid',
  instruction: "Select the darkest square.",
  generator: (grid, createGridItem) => {
    const lightnessValues: number[] = [];
    for (let i = 0; i < 9; i++) {
      // Much harder, barely perceptible difference
      const lightness = Math.random() * 2 + 10; // 10% to 12%
      lightnessValues.push(lightness);
      const item = createGridItem!(i);
      item.style.backgroundColor = `hsl(220, 10%, ${lightness}%)`;
      grid.appendChild(item);
    }
    const minLightness = Math.min(...lightnessValues);
    return [lightnessValues.indexOf(minLightness)];
  },
};