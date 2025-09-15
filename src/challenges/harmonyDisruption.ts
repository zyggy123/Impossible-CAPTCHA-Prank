/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const harmonyDisruptionChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the square that disrupts the harmony.",
    generator: (grid, createGridItem) => {
        const outlierIndex = Math.floor(Math.random() * 9);
        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            item.style.overflow = 'hidden';
            const line = document.createElement('div');
            line.className = 'line-pattern';
            if (i === outlierIndex) {
                line.style.transform = 'rotate(0.5deg)'; // Diabolical skew
            }
            item.appendChild(line);
            grid.appendChild(item);
        }
        return [outlierIndex];
    }
};