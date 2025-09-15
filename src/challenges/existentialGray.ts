/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const existentialGrayChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the square that questions its own existence.",
    generator: (grid, createGridItem) => {
        const outlierIndex = Math.floor(Math.random() * 9);
        const commonLightness = 50;
        const outlierLightness = 50.5; // Almost identical gray
        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            const lightness = i === outlierIndex ? outlierLightness : commonLightness;
            item.style.backgroundColor = `hsl(0, 0%, ${lightness}%)`;
            grid.appendChild(item);
        }
        return [outlierIndex];
    }
};