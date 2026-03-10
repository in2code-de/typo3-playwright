import { Page, Frame } from '@playwright/test';
/**
 * Get the TYPO3 content frame from the backend.
 * Tries multiple strategies: list_frame, typo3-contentIframe, URL pattern.
 */
export declare function getContentFrame(page: Page): Promise<Frame>;
/**
 * Check for TYPO3 flash messages in the content frame.
 * @param frame - The content frame to check
 * @param type - The message type
 * @returns The count of matching flash messages
 */
export declare function countFlashMessages(frame: Frame, type: 'success' | 'warning' | 'error' | 'info'): Promise<number>;
/**
 * Wait for network activity to settle.
 */
export declare function waitForNetworkIdle(page: Page, timeout?: number): Promise<void>;
//# sourceMappingURL=typo3.helper.d.ts.map