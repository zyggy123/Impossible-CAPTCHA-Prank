/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const largerSquareChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the slightly larger square.",
    generator: (grid, createGridItem) => {
        const largerIndex = Math.floor(Math.random() * 9);
        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            item.style.backgroundColor = `hsl(220, 15%, 30%)`;
            if (i === largerIndex) {
                // Extremely subtle size difference
                item.style.transform = 'scale(1.02)';
            }
            grid.appendChild(item);
        }
        return [largerIndex];
    }
};