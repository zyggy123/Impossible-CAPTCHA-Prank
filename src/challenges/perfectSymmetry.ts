/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const perfectSymmetryChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the square that breaks the perfect symmetry.",
    generator: (grid, createGridItem) => {
        // This is impossible. All squares are identical.
        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            item.style.backgroundColor = `hsl(240, 20%, 50%)`;
            grid.appendChild(item);
        }
        // No correct answer
        return [-1];
    }
};