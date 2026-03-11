import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-dropdown-utility')
export class CTSDropDownUtility extends CSBasePage {

    @CSGetElement({
        css: "body .ctsjv-balloon",
        description: 'Drop Down Selection root',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly disableUsersCheckbox!: CSWebElement;

    private readonly dropdownOption: string = "ul[role='listbox'] li[role='option']";

    protected initializeElements(): void {
        CSReporter.debug('CTS Drop Down elements initialized');
    }

}