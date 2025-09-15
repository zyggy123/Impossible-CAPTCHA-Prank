/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const fadingSquareChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the square that is fading from memory.",
    generator: (grid, createGridItem) => {
        const outlierIndex = Math.floor(Math.random() * 9);
        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            item.style.backgroundColor = `hsl(200, 60%, 30%)`;
            if (i === outlierIndex) {
                item.style.opacity = '0.99'; // Extremely subtle opacity change
            }
            grid.appendChild(item);
        }
        return [outlierIndex];
    }
};