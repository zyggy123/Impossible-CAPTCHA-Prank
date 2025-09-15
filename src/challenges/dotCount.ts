/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const dotCountChallenge: Challenge = {
    type: 'grid',
    instruction: function() { return `Select the square containing exactly ${this.targetCount} dots.`; },
    generator: function(grid, createGridItem) {
        const targetDotCount = Math.floor(Math.random() * 3) + 2; // 2, 3, or 4
        this.targetCount = targetDotCount;
        const correctIndex = Math.floor(Math.random() * 9);
        const usedCounts = new Set([targetDotCount]);

        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            const dotContainer = document.createElement('div');
            dotContainer.className = 'dot-container';
            let dotCount = 0;

            if (i === correctIndex) {
                dotCount = targetDotCount;
            } else {
                do {
                    dotCount = Math.floor(Math.random() * 4) + 1; // 1 to 4, but not the target
                } while (usedCounts.has(dotCount));
                usedCounts.add(dotCount);
            }

            for (let j = 0; j < dotCount; j++) {
                const dot = document.createElement('div');
                dot.className = 'small-dot';
                dotContainer.appendChild(dot);
            }
            item.appendChild(dotContainer);
            grid.appendChild(item);
        }
        return [correctIndex];
    }
};