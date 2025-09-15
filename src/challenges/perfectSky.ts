/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const perfectSkyChallenge: Challenge = {
  type: 'grid',
  instruction: "Select the single cloud in the perfect sky.",
  generator: (grid, createGridItem) => {
    const cloudIndex = Math.floor(Math.random() * 9);
    const skyLightness = 98;
    const cloudLightness = 99; // Almost imperceptibly lighter

    for (let i = 0; i < 9; i++) {
      const item = createGridItem!(i);
      const lightness = i === cloudIndex ? cloudLightness : skyLightness;
      item.style.backgroundColor = `hsl(200, 100%, ${lightness}%)`;
      // Remove the default border to make it harder to distinguish
      item.style.border = '1px solid transparent'; 
      grid.appendChild(item);
    }
    return [cloudIndex];
  },
};