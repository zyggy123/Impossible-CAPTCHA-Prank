/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const nonConformistCornerChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the square that refuses to conform.",
    generator: (grid, createGridItem) => {
        const outlierIndex = Math.floor(Math.random() * 9);
        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            item.style.backgroundColor = `hsl(30, 70%, 60%)`;
            // All items get the base style, outlier gets a tiny change
            item.style.borderRadius = '8px';
            if (i === outlierIndex) {
                item.style.borderTopLeftRadius = '7px';
            }
            grid.appendChild(item);
        }
        return [outlierIndex];
    }
};