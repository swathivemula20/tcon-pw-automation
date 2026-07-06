import { CSGetElement, CSPage } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { AddUsersCard } from './AddUsersCard';
import { UserSnapshot } from './UserSnapshot';

@CSPage('tca-modify-user-card')
export class ModifyUserCard extends AddUsersCard {

    @CSGetElement({
        xpath: "//label[normalize-space()='User(s)']/following::*[@role='combobox'][1]",
        description: 'Select User Dropdown',
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            "xpath://label[normalize-space()='User(s)']/following::*[contains(@class,'select')][1]",
            "xpath://button[@role='combobox' and .//*[contains(normalize-space(),'Select user')]][1]"
        ]
    })
    public readonly selectUserDropdown!: CSWebElement;

    @CSGetElement({
        xpath: "//label[normalize-space()='User(s)']/following::button[(normalize-space()='Modify' or .//*[normalize-space()='Modify'] or @aria-label='Modify') and not(@disabled) and (not(@aria-disabled) or @aria-disabled='false')][1]",
        description: 'Modify User Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            "xpath://button[(normalize-space()='Modify' or .//*[normalize-space()='Modify'] or @aria-label='Modify') and not(@disabled) and (not(@aria-disabled) or @aria-disabled='false')][1]",
            "xpath://*[normalize-space()='Modify']/ancestor::button[not(@disabled) and (not(@aria-disabled) or @aria-disabled='false')][1]"
        ]
    })
    public readonly modifyUserButton!: CSWebElement;

    public async waitForPageReady(){
        await this.selectUserDropdown.waitForVisible();
    }

    /**
     * Captures the current user values from the open Modify Users editor.
     * @param selectedUserOption Optional dropdown label used to derive the username when it is not exposed separately in the form.
     * @returns A typed snapshot of the currently loaded user details and review summary label.
     */
    public async getCurrentUserSnapshot(selectedUserOption?: string): Promise<UserSnapshot> {
        const firstName = await this.firstNameTextbox.getAttribute('value') || '';
        const lastName = await this.lastNameTextbox.getAttribute('value') || '';
        const username = await this.usernameTextbox.getAttribute("value") || '';

        return new UserSnapshot(firstName, lastName, username);
    }
}