import { localProvider } from './local-provider';
import type { ContentProvider } from './provider';

/**
 * Swap this line to change the content source app-wide, e.g.:
 *   export const content: ContentProvider = sanityProvider;
 */
export const content: ContentProvider = localProvider;
export type { ContentProvider };
