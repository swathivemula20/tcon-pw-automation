import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('outlook-email-utility')
export class OutlookEmail extends CSBasePage {

    @CSGetElement({ 
        css: '#folderPanePinFavoritesFolderContainer div[title*="Inbox"]',
        description: 'Inbox Root',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly inboxFolderRoot!: CSWebElement;

    @CSGetElement({ 
        css: 'div[data-testid="virtuoso-item-list"] div',
        description: 'Email List Item',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly emailListItem!: CSWebElement;

    @CSGetElement({ 
        css: 'div[aria-label="Message body"]',
        description: 'Message Body',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly messageBody!: CSWebElement;


    private readonly emailURL: string = 'https://outlook.office365.com/mail/';

    protected initializeElements(): void {
    }
}