/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Challenge } from "./challenge.types";

export const memoryTestChallenge: Challenge = {
  type: 'grid',
  instruction: "A sequence of squares will flash. Select them in the same order.", // The "in order" is a lie
  generator: (grid, createGridItem) => {
    const sequenceLength = 4;
    const sequenceIndices: number[] = [];
    const availableIndices = Array.from({ length: 9 }, (_, i) => i);

    // Generate a unique random sequence
    for (let i = 0; i < sequenceLength; i++) {
        const randIndex = Math.floor(Math.random() * availableIndices.length);
        sequenceIndices.push(availableIndices.splice(randIndex, 1)[0]);
    }
    
    // Create the grid items first
    const items: HTMLElement[] = [];
    for (let i = 0; i < 9; i++) {
        const item = createGridItem!(i);
        item.style.backgroundColor = `hsl(210, 15%, 90%)`;
        items.push(item);
        grid.appendChild(item);
    }

    // Flash the sequence
    sequenceIndices.forEach((index, i) => {
      setTimeout(() => {
        const item = items[index];
        item.style.transition = 'background-color 0.1s ease-in-out';
        item.style.backgroundColor = `hsl(210, 50%, 70%)`; // Flash color
        setTimeout(() => {
          item.style.backgroundColor = `hsl(210, 15%, 90%)`; // Back to original
        }, 400);
      }, (i * 600) + 500); // Stagger the flashes, with an initial delay
    });

    return sequenceIndices;
  },
};