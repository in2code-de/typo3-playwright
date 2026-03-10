"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getContentFrame = getContentFrame;
exports.countFlashMessages = countFlashMessages;
exports.waitForNetworkIdle = waitForNetworkIdle;
/**
 * Get the TYPO3 content frame from the backend.
 * Tries multiple strategies: list_frame, typo3-contentIframe, URL pattern.
 */
async function getContentFrame(page) {
    // Try list_frame first (used by some TYPO3 modules like Content Publisher)
    let frame = page.frame({ name: 'list_frame' });
    if (frame)
        return frame;
    // Try primary iframe (used by most TYPO3 modules)
    frame = page.frame({ name: 'typo3-contentIframe' });
    if (frame)
        return frame;
    // Try by URL pattern as fallback
    frame = page.frame({ url: /typo3\/module.*token=/ });
    if (frame)
        return frame;
    throw new Error('Content iframe not found. Available frames: ' +
        page.frames().map(f => `${f.name()} (${f.url()})`).join(', '));
}
/**
 * Check for TYPO3 flash messages in the content frame.
 * @param frame - The content frame to check
 * @param type - The message type
 * @returns The count of matching flash messages
 */
async function countFlashMessages(frame, type) {
    const classMap = {
        success: '.callout-success',
        warning: '.callout-warning',
        error: '.callout-danger',
        info: '.callout-info',
    };
    return frame.locator(classMap[type]).count();
}
/**
 * Wait for network activity to settle.
 */
async function waitForNetworkIdle(page, timeout = 5000) {
    await page.waitForLoadState('networkidle', { timeout }).catch(() => { });
}
//# sourceMappingURL=typo3.helper.js.map