/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const gradientBreakerChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the square that breaks the gradient.",
    generator: (grid, createGridItem) => {
        const outlierIndex = Math.floor(Math.random() * 9);
        const startHue = Math.random() * 360;
        const endHue = (startHue + 30) % 360;

        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            if (i === outlierIndex) {
                item.style.backgroundColor = `hsl(${(startHue + 180) % 360}, 70%, 50%)`; // Contrasting color
            } else {
                const percent = i / 8;
                const hue = startHue + (endHue - startHue) * percent;
                item.style.backgroundColor = `hsl(${hue}, 70%, 50%)`;
            }
            grid.appendChild(item);
        }
        return [outlierIndex];
    }
};