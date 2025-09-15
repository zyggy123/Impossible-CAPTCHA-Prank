/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const plusSignChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the squares to form a plus sign (+).",
    generator: (grid, createGridItem) => {
        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            item.style.backgroundColor = `hsl(0, 0%, 90%)`;
            grid.appendChild(item);
        }
        // Center piece, top, bottom, left, right
        return [1, 3, 4, 5, 7];
    }
};