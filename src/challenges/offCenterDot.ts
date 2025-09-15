/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const offCenterDotChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the square with the off-center dot.",
    generator: (grid, createGridItem) => {
        const offCenterIndex = Math.floor(Math.random() * 9);
        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            const dot = document.createElement('div');
            dot.className = 'dot';
            if (i === offCenterIndex) {
                dot.style.transform = 'translate(1px, 1px)';
            }
            item.appendChild(dot);
            grid.appendChild(item);
        }
        return [offCenterIndex];
    }
};