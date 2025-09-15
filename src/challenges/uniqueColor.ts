/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const uniqueColorChallenge: Challenge = {
  type: 'grid',
  instruction: "Select the square with the unique color.",
  generator: (grid, createGridItem) => {
    const outlierIndex = Math.floor(Math.random() * 9);
    const commonHue = Math.random() * 360;
    const outlierHue = (commonHue + 5) % 360; // Extremely slight hue shift

    for (let i = 0; i < 9; i++) {
        const item = createGridItem!(i);
        const hue = i === outlierIndex ? outlierHue : commonHue;
        item.style.backgroundColor = `hsl(${hue}, 50%, 60%)`;
        grid.appendChild(item);
    }
    return [outlierIndex];
  }
};