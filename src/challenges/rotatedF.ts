/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const rotatedFChallenge: Challenge = {
    type: 'grid',
    instruction: "Select the rotated letter 'F'.",
    generator: (grid, createGridItem) => {
        const rotatedIndex = Math.floor(Math.random() * 9);
        const rotations = [90, 180, 270];
        const randomRotation = rotations[Math.floor(Math.random() * rotations.length)];

        for (let i = 0; i < 9; i++) {
            const item = createGridItem!(i);
            item.classList.add('char-item');
            item.textContent = 'F';
            if (i === rotatedIndex) {
                item.style.transform = `rotate(${randomRotation}deg)`;
            }
            grid.appendChild(item);
        }
        return [rotatedIndex];
    }
};