/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const outlierEmojiChallenge: Challenge = {
  type: 'grid',
  instruction: "Find the outlier emoji.",
  generator: (grid, createGridItem) => {
    const outlierIndex = Math.floor(Math.random() * 9);
    for (let i = 0; i < 9; i++) {
      const item = createGridItem!(i);
      item.classList.add('emoji-item');
      item.textContent = i === outlierIndex ? '🙂' : '😀';
      grid.appendChild(item);
    }
    return [outlierIndex];
  },
};