import { CSGetElement, CSPage } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { AddUsersCard } from './AddUsersCard';
import { UserSnapshot } from './UserSnapshot';
import { CTSDropDownUtility } from '../../utilities/CTS_DropDownUtility';

@CSPage('tca-modify-user-card')
export class ModifyUserCard extends AddUsersCard {
    private normalizeUserOption(optionText?: string): string {
        return optionText?.replace(/\s+/g, ' ').trim() || '';
    }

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

    /**
     * Selects a user from the Modify Users dropdown using the preferred label when provided,
     * or the first available user otherwise.
     * @param preferredUser Optional visible user label to match in the dropdown.
     * @returns The visible label of the user selected for modification.
     */
    public async selectUserForModification(preferredUser?: string): Promise<string> {
        await this.selectUserDropdown.waitForVisible();
        await this.selectUserDropdown.click();

        const dropdown = new CTSDropDownUtility();
        await dropdown.waitForPageReady();
        const selectedUser = await dropdown.selectOption(preferredUser, ['SELECT ALL USERS']);

        CSReporter.info(`Selecting user for modification: ${selectedUser}`);
        return selectedUser;
    }

    public async getAvailableUserOptions(): Promise<string[]> {
        await this.selectUserDropdown.waitForVisible();
        await this.selectUserDropdown.click();

        const dropdown = new CTSDropDownUtility();
        await dropdown.waitForPageReady();

        const options = (await dropdown.getListOfOptions())
            .map(option => this.normalizeUserOption(option))
            .filter(option => option && option.toUpperCase() !== 'SELECT ALL USERS');

        await this.selectUserDropdown.click().catch(() => undefined);
        return [...new Set(options)];
    }

    private async getCurrentSelectedUserOption(): Promise<string> {
        return this.normalizeUserOption(await this.selectUserDropdown.innerText().catch(() => ''));
    }

    /**
     * Opens the Modify Users editor for the requested user, or the first available user when
     * no preference is supplied.
     * @param preferredUser Optional visible user label to match in the dropdown before opening edit mode.
     * @returns The selected user label when opened from the dropdown, or the provided preferred user when the editor is already open.
     */
    public async openUserEditor(preferredUser?: string): Promise<string> {
        const normalizedPreferredUser = this.normalizeUserOption(preferredUser);
        const editorAlreadyOpen = await this.firstNameTextbox.isVisible().catch(() => false);

        if (editorAlreadyOpen) {
            const currentSelectedUser = await this.getCurrentSelectedUserOption();

            if (!normalizedPreferredUser || currentSelectedUser.toUpperCase().includes(normalizedPreferredUser.toUpperCase())) {
                return normalizedPreferredUser || currentSelectedUser;
            }
        }

        const selectedUser = await this.selectUserForModification(normalizedPreferredUser || preferredUser);
        const modifyUserButtonVisible = await this.modifyUserButton.isVisible().catch(() => false);
        if (modifyUserButtonVisible) {
            await this.modifyUserButton.click();
        }

        const selectedUserEditorOpen = await this.firstNameTextbox.isVisible().catch(() => false);
        if (!selectedUserEditorOpen) {
            const editUserButtonVisible = await this.editUserButton.isVisible().catch(() => false);
            if (editUserButtonVisible) {
                await this.editUserButton.click();
            }
        }

        await this.firstNameTextbox.waitForVisible();
        await this.saveButton.waitForVisible();
        CSReporter.info(`Opened ${selectedUser} in edit mode from the Modify Users dropdown.`);
        return selectedUser;
    }

    /**
     * Captures the current user values from the open Modify Users editor.
     * @param selectedUserOption Optional dropdown label used to derive the username when it is not exposed separately in the form.
     * @returns A typed snapshot of the currently loaded user details and review summary label.
     */
    public async getCurrentUserSnapshot(selectedUserOption?: string): Promise<UserSnapshot> {
        const firstName = await this.firstNameTextbox.getAttribute('value') || '';
        const lastName = await this.lastNameTextbox.getAttribute('value') || '';
        const username = this.getUsernameFromSelectedOption(selectedUserOption);

        return new UserSnapshot(firstName, lastName, username);
    }

    /**
     * Updates the first name for the currently opened user and returns the refreshed user snapshot.
     * @param firstName The new first name to enter in the editor.
     * @param selectedUserOption Optional dropdown label used to derive the username for the returned snapshot.
     * @returns A typed snapshot containing the updated editor values.
     */
    public async updateFirstName(firstName: string, selectedUserOption?: string): Promise<UserSnapshot> {
        await this.firstNameTextbox.clear();
        await this.firstNameTextbox.fill(firstName);
        CSReporter.info(`Updated the first name to ${firstName}.`);
        return this.getCurrentUserSnapshot(selectedUserOption);
    }
}