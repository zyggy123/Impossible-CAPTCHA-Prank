/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const colorSoundChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the square that sounds like 'purple'.",
    generator: (grid, createGridItem) => {
        // This is impossible. All squares are the same.
        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            item.style.backgroundColor = `hsl(200, 10%, 80%)`;
            grid.appendChild(item);
        }
        // No correct answer
        return [-1];
    }
};