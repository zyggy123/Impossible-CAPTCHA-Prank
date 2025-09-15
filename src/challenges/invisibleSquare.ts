/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const invisibleSquareChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the invisible square.",
    generator: (grid, createGridItem) => {
        // This is impossible. All squares are visible.
        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            item.style.backgroundColor = `hsl(0, 0%, 90%)`;
            grid.appendChild(item);
        }
        // No correct answer
        return [-1];
    }
};