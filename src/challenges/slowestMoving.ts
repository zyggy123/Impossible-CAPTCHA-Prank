/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const slowestMovingChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the slowest moving square.",
    generator: (grid, createGridItem) => {
        const slowestIndex = Math.floor(Math.random() * 9);
        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            item.classList.add('bobbing');
            item.style.backgroundColor = `hsl(180, 50%, 50%)`;
            // Speeds are now extremely close
            const duration = i === slowestIndex ? '2.5s' : `${Math.random() * 0.2 + 2.2}s`; // 2.2s to 2.4s for others
            item.style.animationDuration = duration;
            grid.appendChild(item);
        }
        return [slowestIndex];
    }
};