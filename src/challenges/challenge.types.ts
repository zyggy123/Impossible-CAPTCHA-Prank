/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Challenge {
  type: 'grid' | 'slider';
  instruction: string | (() => string);
  generator: (container: HTMLElement, createGridItem?: (index: number) => HTMLElement) => any;
  // Allows for dynamic properties on the challenge object itself, e.g., for dynamic instructions
  [key: string]: any;
}