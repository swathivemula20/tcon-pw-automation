import type { Locator, Page } from '@playwright/test';

const DEFAULT_HIGHLIGHT_WAIT_MS = 5000;
const DEFAULT_ELEMENT_HANDLE_TIMEOUT_MS = 2000;
const DEFAULT_IS_VISIBLE_TIMEOUT_MS = Number(process.env.EXPECT_TIMEOUT) || 10000;
const DEFAULT_POLL_INTERVAL_MS = 200;

type ClickTarget = { click: (options?: any) => Promise<any> };
type FillTarget = { fill: (value: string, options?: any) => Promise<any> };
type TypeTarget = { type: (value: string, options?: any) => Promise<any> };
type PressTarget = { press: (key: string, options?: any) => Promise<any> };

type PageLike = { waitForTimeout: (ms: number) => Promise<any> };

function isPageLike(value: unknown): value is PageLike {
    const candidate = value as any;
    return Boolean(candidate && typeof candidate.waitForTimeout === 'function');
}

function isCSWebElement(value: unknown): boolean {
    const candidate = value as any;
    return Boolean(candidate && typeof candidate.getPage === 'function' && typeof candidate.evaluate === 'function');
}

function isPlaywrightLocator(value: unknown): value is Locator {
    const candidate = value as any;
    return Boolean(candidate && typeof candidate.page === 'function' && typeof candidate.evaluate === 'function');
}

function getPageFromTarget(target: unknown, explicitPage?: Page): PageLike | null {
    if (isPageLike(explicitPage)) {
        return explicitPage;
    }

    const candidate = target as any;

    if (isCSWebElement(candidate)) {
        const derivedPage = candidate.getPage?.();
        if (isPageLike(derivedPage)) {
            return derivedPage;
        }
    }

    if (isPlaywrightLocator(candidate)) {
        try {
            const derivedPage = candidate.page();
            if (isPageLike(derivedPage)) {
                return derivedPage;
            }
        } catch {
            return null;
        }
    }

    return null;
}

function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForTimeout(pageLike: PageLike | null, ms: number): Promise<void> {
    if (ms <= 0) {
        return;
    }

    if (pageLike) {
        try {
            await pageLike.waitForTimeout(ms);
            return;
        } catch {
            // fall through
        }
    }

    await sleep(ms);
}

async function findFirstVisibleByNth(target: any, pageLike: PageLike | null, timeoutMs: number): Promise<any | null> {
    const deadline = Date.now() + Math.max(0, timeoutMs);

    while (true) {
        try {
            if (target && typeof target.count === 'function' && typeof target.nth === 'function') {
                const count = await target.count();
                for (let i = 0; i < count; i++) {
                    const item = target.nth(i);
                    if (item && typeof item.isVisible === 'function') {
                        if (await item.isVisible()) {
                            return item;
                        }
                    }
                }
            } else if (target && typeof target.isVisible === 'function') {
                if (await target.isVisible()) {
                    return target;
                }
            }
        } catch {
            // ignore and retry until timeout
        }

        if (Date.now() >= deadline) {
            return null;
        }

        await waitForTimeout(pageLike, DEFAULT_POLL_INTERVAL_MS);
    }
}

async function applyOutlineHighlight(evaluatable: any, pageLike: PageLike | null, waitMs: number): Promise<void> {
    if (!evaluatable || typeof evaluatable.evaluate !== 'function') {
        return;
    }

    try {
        if (typeof evaluatable.scrollIntoViewIfNeeded === 'function') {
            await evaluatable.scrollIntoViewIfNeeded().catch(() => undefined);
        }

        const previousStyles = await evaluatable
            .evaluate((el: any) => {
                const style = el?.style;
                if (!style || typeof style.getPropertyValue !== 'function') {
                    return null;
                }

                const previous = {
                    outline: style.getPropertyValue('outline') || '',
                    outlinePriority: style.getPropertyPriority('outline') || '',
                    outlineOffset: style.getPropertyValue('outline-offset') || '',
                    outlineOffsetPriority: style.getPropertyPriority('outline-offset') || ''
                };

                style.setProperty('outline', '3px solid red', 'important');
                style.setProperty('outline-offset', '2px', 'important');

                return previous;
            })
            .catch(() => null);

        if (!previousStyles) {
            if (typeof evaluatable.highlight === 'function') {
                await evaluatable.highlight().catch(() => undefined);
                await waitForTimeout(pageLike, waitMs);
            }
            return;
        }

        await waitForTimeout(pageLike, waitMs);

        await evaluatable
            .evaluate(
                (el: any, previous: any) => {
                    const style = el?.style;
                    if (!style || !previous) {
                        return;
                    }

                    const restore = (prop: string, value: string, priority: string) => {
                        if (value) {
                            style.setProperty(prop, value, priority || '');
                        } else {
                            style.removeProperty(prop);
                        }
                    };

                    restore('outline', previous.outline || '', previous.outlinePriority || '');
                    restore('outline-offset', previous.outlineOffset || '', previous.outlineOffsetPriority || '');
                },
                previousStyles
            )
            .catch(() => undefined);
    } catch {
        // ignore
    }
}

export async function highlight(target: unknown, page?: Page, waitMs: number = DEFAULT_HIGHLIGHT_WAIT_MS): Promise<void> {
    try {
        const candidate = target as any;
        if (!candidate) {
            return;
        }

        const pageLike = getPageFromTarget(candidate, page);

        if (isCSWebElement(candidate)) {
            const visible = await findFirstVisibleByNth(candidate, pageLike, DEFAULT_ELEMENT_HANDLE_TIMEOUT_MS);
            const safeTarget = visible ?? (typeof candidate.first === 'function' ? candidate.first() : candidate);
            await applyOutlineHighlight(safeTarget, pageLike, waitMs);
            return;
        }
        if (isPlaywrightLocator(candidate)) {
            const visible = await findFirstVisibleByNth(candidate, pageLike, DEFAULT_ELEMENT_HANDLE_TIMEOUT_MS);
            const safeTarget = visible ?? (typeof candidate.first === 'function' ? candidate.first() : candidate);
            await applyOutlineHighlight(safeTarget, pageLike, waitMs);
            return;
        }

        if (typeof candidate.highlight === 'function') {
            await candidate.highlight().catch(() => undefined);
            await waitForTimeout(pageLike, waitMs);
        }
    } catch {
        // Intentionally ignore highlight failures so they don't block tests/actions.
    }
}

export async function clickWithHighlight(
    locator: ClickTarget,
    page?: Page,
    options?: any
): Promise<void> {
    await highlight(locator, page);
    await locator.click(options);
}

export async function fillWithHighlight(
    locator: FillTarget,
    page: Page | undefined,
    value: string,
    options?: any
): Promise<void> {
    await highlight(locator, page);
    await locator.fill(value, options);
}

export async function typeWithHighlight(
    locator: TypeTarget,
    page: Page | undefined,
    value: string,
    options?: any
): Promise<void> {
    await highlight(locator, page);
    await locator.type(value, options);
}

export async function pressWithHighlight(
    locator: PressTarget,
    page: Page | undefined,
    key: string,
    options?: any
): Promise<void> {
    await highlight(locator, page);
    await locator.press(key, options);
}

export async function isVisibleWithHighlight(
    target: unknown,
    page?: Page,
    options?: { timeout?: number }
): Promise<boolean> {
    const timeoutMs = options?.timeout ?? DEFAULT_IS_VISIBLE_TIMEOUT_MS;

    const candidate = target as any;
    const pageLike = getPageFromTarget(candidate, page);

    if (isCSWebElement(candidate) || isPlaywrightLocator(candidate)) {
        const visible = await findFirstVisibleByNth(candidate, pageLike, timeoutMs);
        if (!visible) {
            return false;
        }

        await highlight(visible, page);
        return true;
    }

    if (candidate && typeof candidate.isVisible === 'function') {
        try {
            const result = Boolean(await candidate.isVisible(options));
            if (result) {
                await highlight(candidate, page);
            }
            return result;
        } catch {
            return false;
        }
    }

    return false;
}