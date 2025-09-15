/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const offTextureChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the square that feels... off.",
    generator: (grid, createGridItem) => {
        const outlierIndex = Math.floor(Math.random() * 9);
        const commonAngle = 45;
        const outlierAngle = 46; // Just one degree off
        const texture = `repeating-linear-gradient(
            {angle}deg,
            rgba(0,0,0,0.05),
            rgba(0,0,0,0.05) 2px,
            transparent 2px,
            transparent 4px
        )`;

        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            item.style.backgroundColor = `hsl(0, 0%, 95%)`;
            const angle = i === outlierIndex ? outlierAngle : commonAngle;
            item.style.backgroundImage = texture.replace('{angle}', String(angle));
            grid.appendChild(item);
        }
        return [outlierIndex];
    }
};