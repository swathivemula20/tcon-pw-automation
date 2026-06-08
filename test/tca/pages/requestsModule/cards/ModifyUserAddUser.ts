import { CSGetElement, CSPage } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { AddUsersCard } from './AddUsersCard';
import { CTSDropDownUtility } from '../../utilities/CTS_DropDownUtility';

export interface ModifyUserSnapshot {
    firstName: string;
    lastName: string;
    username: string;
    summaryName: string;
}

@CSPage('tca-modify-user-card')
export class ModifyUserAddUser extends AddUsersCard {
    private getUsernameFromSelectedOption(selectedUserOption?: string): string {
        if (!selectedUserOption) {
            return '';
        }

        const usernameMatch = selectedUserOption.match(/\(([^)]+)\)\s*$/);
        return usernameMatch?.[1]?.trim() || '';
    }

    @CSGetElement({
        xpath: "//label[normalize-space()='User(s)']/following::*[@role='combobox'][1]",
        description: 'Select User Dropdown',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            "xpath://label[normalize-space()='User(s)']/following::*[contains(@class,'select')][1]",
            "xpath://button[@role='combobox' and .//*[contains(normalize-space(),'Select user')]][1]"
        ]
    })
    public readonly selectUserDropdown!: CSWebElement;

    @CSGetElement({
        xpath: "//button[normalize-space()='MODIFY' or .//*[normalize-space()='MODIFY']]",
        description: 'Modify User Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        alternativeLocators: [
            "xpath://*[normalize-space()='MODIFY']/ancestor::button[1]",
            "xpath://label[normalize-space()='User(s)']/following::button[1]"
        ]
    })
    public readonly modifyUserButton!: CSWebElement;

    public async selectUserForModification(preferredUser?: string): Promise<string> {
        await this.selectUserDropdown.waitForVisible();
        await this.selectUserDropdown.click();

        const dropdown = new CTSDropDownUtility();
        await dropdown.waitForPageReady();
        const options = await dropdown.getListOfOptions();

        const optionToSelect = preferredUser && options.some(option => option.toUpperCase().includes(preferredUser.toUpperCase()))
            ? preferredUser
            : options.find(option => option.trim().length > 0 && option.trim().toUpperCase() !== 'SELECT ALL USERS');

        if (!optionToSelect) {
            throw new Error('No available users were found in the Modify Users dropdown.');
        }

        CSReporter.info(`Selecting user for modification: ${optionToSelect}`);

        const userCheckbox = this.page.getByRole('checkbox', { name: optionToSelect, exact: true });
        await userCheckbox.waitFor({ state: 'visible' });
        await userCheckbox.click();
        return optionToSelect;
    }

    public async openUserEditor(preferredUser?: string): Promise<string> {
        try {
            await this.firstNameTextbox.waitForVisible();
            return preferredUser || '';
        } catch {
            // The user editor is not open yet.
        }

        try {
            const selectedUser = await this.selectUserForModification(preferredUser);
            const modifyButton = this.page.getByRole('button', { name: 'Modify', exact: true });
            const enabledModifyButton = this.page.locator('button:not([disabled])').filter({ hasText: /^Modify$/ }).first();
            await modifyButton.waitFor({ state: 'visible' });
            await enabledModifyButton.waitFor({ state: 'visible' });
            await modifyButton.click();

            const editUserLink = this.page.getByText('Edit User', { exact: true });
            await editUserLink.waitFor({ state: 'visible' });
            await editUserLink.click();
            await this.firstNameTextbox.waitForVisible();
            await this.saveButton.waitForVisible();
            CSReporter.info(`Opened ${selectedUser} in edit mode from the Modify Users dropdown.`);
            return selectedUser;
        } catch {
            await this.editUserButton.waitForVisible();
            await this.editUserButton.click();
            await this.firstNameTextbox.waitForVisible();
            await this.saveButton.waitForVisible();
            CSReporter.info('Opened the existing user in edit mode.');
            return preferredUser || '';
        }
    }

    public async getCurrentUserSnapshot(selectedUserOption?: string): Promise<ModifyUserSnapshot> {
        const firstName = await this.firstNameTextbox.getAttribute('value') || '';
        const lastName = await this.lastNameTextbox.getAttribute('value') || '';
        const username = this.getUsernameFromSelectedOption(selectedUserOption);

        return {
            firstName,
            lastName,
            username,
            summaryName: username ? `${firstName} ${lastName} | ${username}` : `${firstName} ${lastName}`
        };
    }

    public async updateFirstName(firstName: string, selectedUserOption?: string): Promise<ModifyUserSnapshot> {
        await this.firstNameTextbox.clear();
        await this.firstNameTextbox.fill(firstName);
        CSReporter.info(`Updated the first name to ${firstName}.`);
        return this.getCurrentUserSnapshot(selectedUserOption);
    }
}