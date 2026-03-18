import type { Page } from '@playwright/test';
import { CSConfigurationManager } from '@computershare.cct/cs-playwright-test-framework/core';

export class UIHighlightHelper {
    /**
     * Best-effort highlight that uses the framework/Playwright built-in `highlight()`.
     * This intentionally avoids custom waits/locators and will never fail the test.
     */
    public static async highlight(target: unknown, page?: Page, waitMs?: number): Promise<void> {
        const candidate = target as any;
        if (!candidate) {
            return;
        }

        const config = CSConfigurationManager.getInstance();
        const delayMs = waitMs ?? config.getNumber('HIGHLIGHT_WAIT_MS', 0);

        const subject = typeof candidate.first === 'function' ? candidate.first() : candidate;
        const derivedPage: any = page
            ?? (typeof subject.getPage === 'function' ? subject.getPage() : undefined)
            ?? (typeof subject.page === 'function' ? subject.page() : undefined);

        try {
            if (typeof subject.scrollIntoViewIfNeeded === 'function') {
                await subject.scrollIntoViewIfNeeded();
            }
        } catch {
            // ignore
        }

        // Attempt built-in highlight first (if present), but also add a CSS outline
        // so the highlight is clearly visible during headed runs.
        try {
            if (typeof subject.highlight === 'function') {
                await subject.highlight();
            }
        } catch {
            // ignore
        }

        const usedCssOutline = await this.applyCssOutline(subject);

        if (delayMs > 0) {
            await this.waitForTimeout(derivedPage, delayMs);
        }

        if (usedCssOutline) {
            await this.clearCssOutline(subject);
        }
    }

    private static async waitForTimeout(pageLike: any, ms: number): Promise<void> {
        if (ms <= 0) {
            return;
        }

        try {
            if (pageLike && typeof pageLike.waitForTimeout === 'function') {
                await pageLike.waitForTimeout(ms);
                return;
            }
        } catch {
            // ignore
        }

        await new Promise((resolve) => setTimeout(resolve, ms));
    }

    private static async applyCssOutline(subject: any): Promise<boolean> {
        if (!subject || typeof subject.evaluate !== 'function') {
            return false;
        }

        try {
            await subject.evaluate((el: any) => {
                if (!el || !el.style) {
                    return;
                }

                const style = el.style as CSSStyleDeclaration;
                const previous = {
                    outline: style.getPropertyValue('outline') || '',
                    outlinePriority: style.getPropertyPriority('outline') || '',
                    outlineOffset: style.getPropertyValue('outline-offset') || '',
                    outlineOffsetPriority: style.getPropertyPriority('outline-offset') || '',
                    boxShadow: style.getPropertyValue('box-shadow') || '',
                    boxShadowPriority: style.getPropertyPriority('box-shadow') || ''
                };

                (el as any).__csHighlightPreviousStyles = previous;

                style.setProperty('outline', '3px solid rgb(255, 0, 0)', 'important');
                style.setProperty('outline-offset', '2px', 'important');
                style.setProperty('box-shadow', '0 0 0 4px rgba(255, 0, 0, 0.25)', 'important');
            });

            return true;
        } catch {
            return false;
        }
    }

    private static async clearCssOutline(subject: any): Promise<void> {
        if (!subject || typeof subject.evaluate !== 'function') {
            return;
        }

        try {
            await subject.evaluate((el: any) => {
                if (!el || !el.style) {
                    return;
                }

                const previous = (el as any).__csHighlightPreviousStyles;
                if (!previous) {
                    return;
                }

                const style = el.style as CSSStyleDeclaration;
                const restore = (prop: string, value: string, priority: string) => {
                    if (value) {
                        style.setProperty(prop, value, priority || '');
                    } else {
                        style.removeProperty(prop);
                    }
                };

                restore('outline', previous.outline || '', previous.outlinePriority || '');
                restore('outline-offset', previous.outlineOffset || '', previous.outlineOffsetPriority || '');
                restore('box-shadow', previous.boxShadow || '', previous.boxShadowPriority || '');

                delete (el as any).__csHighlightPreviousStyles;
            });
        } catch {
            // ignore
        }
    }
}
