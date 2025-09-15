/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const dashedBorderChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the square with the dashed border.",
    generator: (grid, createGridItem) => {
        const dashedIndex = Math.floor(Math.random() * 9);
        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            item.style.backgroundColor = `hsl(210, 15%, 95%)`;
            if (i === dashedIndex) {
                item.classList.add('dashed-border');
            }
            grid.appendChild(item);
        }
        return [dashedIndex];
    }
};