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

    /**
     * Extracts the stable username from a Modify Users dropdown label.
     * The display name can change after editing first name, so callers may pass either
     * a full label like "QAEdit Calderon (caldl887)" or the bare username "caldl887".
     * @param selectedUserOption Dropdown label or bare username to parse.
     * @returns The username used to keep Modify Users edits pinned to the same user.
     */
    private getUsernameFromSelectedOption(selectedUserOption?: string): string {
        if (!selectedUserOption) {
            return '';
        }

        const normalizedSelectedUser = this.normalizeUserOption(selectedUserOption);

        const usernameMatch = normalizedSelectedUser.match(/\(([^)]+)\)\s*$/);
        if (usernameMatch?.[1]) {
            return usernameMatch[1].trim();
        }

        if (/^[A-Za-z0-9._@-]+$/.test(normalizedSelectedUser)
            && !['SELECT', 'SELECTUSER', 'SELECTALLUSERS'].includes(normalizedSelectedUser.replace(/\s+/g, '').toUpperCase())) {
            return normalizedSelectedUser;
        }

        return '';
    }

    private isValidSelectedUserOption(selectedUserOption?: string): boolean {
        return Boolean(this.getUsernameFromSelectedOption(selectedUserOption));
    }

    private async openUserDropdownWithRetry(): Promise<CTSDropDownUtility> {
        let lastError: unknown;

        for (let attempt = 1; attempt <= 3; attempt++) {
            try {
                const visibleUserDropdown = this.page
                    .locator("button[role='combobox'][aria-label*='User(s)']:visible")
                    .first();

                const dropdownVisible = await visibleUserDropdown.isVisible().catch(() => false);

                if (!dropdownVisible) {
                    const requestTasksExpandModifyUsers = this.page.locator("//*[@aria-label='Expand Modify Users']").first();
                    const selectTasksModifyUsers = this.page.locator("//span[@aria-label='Modify Users']").first();
                    const nextButton = this.page.locator("//button[@data-testid='next-button']").first();

                    const canExpandModifyUsers = await requestTasksExpandModifyUsers.isVisible().catch(() => false);
                    if (canExpandModifyUsers) {
                        await requestTasksExpandModifyUsers.click().catch(() => undefined);
                    } else {
                        const onSelectTasksPage = await selectTasksModifyUsers.isVisible().catch(() => false);
                        const canClickNext = await nextButton.isVisible().catch(() => false);

                        if (onSelectTasksPage && canClickNext) {
                            await nextButton.click();
                            await requestTasksExpandModifyUsers.waitFor({ state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 }).catch(() => undefined);
                            await requestTasksExpandModifyUsers.click().catch(() => undefined);
                        }
                    }
                }

                await visibleUserDropdown.waitFor({ state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 });
                await visibleUserDropdown.click();

                const dropdown = new CTSDropDownUtility();
                await dropdown.waitForPageReady();
                return dropdown;
            } catch (error) {
                lastError = error;
                CSReporter.info(`Unable to open User(s) dropdown on attempt ${attempt}/3. Retrying.`);

                // Reset the combobox state before retrying in case the overlay is partially open.
                await this.page
                    .locator("button[role='combobox'][aria-label*='User(s)']:visible")
                    .first()
                    .click()
                    .catch(() => undefined);
                await this.page.waitForTimeout(200 * attempt);
            }
        }

        throw lastError;
    }

    private getDirectUserOptionRows(): any {
        return this.page.locator("xpath=//*[@role='option' and .//input[@type='checkbox']] | //input[@type='checkbox']/ancestor::*[(self::li or self::div) and normalize-space()][1]");
    }

    private async waitForDirectUserOptions(): Promise<void> {
        let remainingWaitMs = Number(process.env.ACTION_TIMEOUT) || 10000;

        while (remainingWaitMs > 0) {
            const visibleOptionCount = await this.getDirectUserOptionRows()
                .evaluateAll((rows: any[]) => rows.filter(row => {
                    const style = row.ownerDocument.defaultView.getComputedStyle(row);
                    const rect = row.getBoundingClientRect();
                    return style.visibility !== 'hidden'
                        && style.display !== 'none'
                        && rect.width > 0
                        && rect.height > 0;
                }).length)
                .catch(() => 0);

            if (visibleOptionCount > 0) {
                return;
            }

            await this.page.waitForTimeout(250);
            remainingWaitMs -= 250;
        }

        throw new Error('No visible Modify Users dropdown options were found.');
    }

    private async getVisibleUserOptionTexts(): Promise<string[]> {
        await this.waitForDirectUserOptions();
        const optionRows = this.getDirectUserOptionRows();
        const optionCount = await optionRows.count();
        const optionTexts: string[] = [];

        for (let index = 0; index < optionCount; index++) {
            const optionRow = optionRows.nth(index);
            const optionVisible = await optionRow.isVisible().catch(() => false);
            const optionText = this.normalizeUserOption(await optionRow.innerText().catch(() => ''));

            if (optionVisible && optionText && optionText.toUpperCase() !== 'SELECT ALL USERS') {
                optionTexts.push(optionText);
            }
        }

        return [...new Set(optionTexts)];
    }

    private async selectVisibleUserForModification(preferredUser?: string): Promise<string> {
        await this.waitForDirectUserOptions();
        const optionRows = this.getDirectUserOptionRows();
        const optionCount = await optionRows.count();
        const normalizedPreferredUser = this.normalizeUserOption(preferredUser);
        const preferredUsername = this.getUsernameFromSelectedOption(normalizedPreferredUser);

        for (let index = 0; index < optionCount; index++) {
            const optionRow = optionRows.nth(index);
            const optionVisible = await optionRow.isVisible().catch(() => false);
            const optionText = this.normalizeUserOption(await optionRow.innerText().catch(() => ''));
            const normalizedOptionText = optionText.toUpperCase();

            if (!optionVisible || !optionText || normalizedOptionText === 'SELECT ALL USERS') {
                continue;
            }

            const matchesPreferredUser = !normalizedPreferredUser
                || normalizedOptionText.includes(normalizedPreferredUser.toUpperCase())
                || Boolean(preferredUsername && normalizedOptionText.includes(preferredUsername.toUpperCase()));

            if (!matchesPreferredUser) {
                continue;
            }

            const checkbox = optionRow.locator("input[type='checkbox'], [role='checkbox'], [class*='checkbox']").first();
            const checkboxVisible = await checkbox.isVisible().catch(() => false);

            await optionRow.scrollIntoViewIfNeeded().catch(() => undefined);
            if (checkboxVisible) {
                await checkbox.click({ force: true });
            } else {
                await optionRow.click({ force: true });
            }

            CSReporter.info(`Selected user for modification from visible options: ${optionText}`);
            return optionText;
        }

        throw new Error(`Unable to select ${normalizedPreferredUser || 'the first available user'} from the visible Modify Users options.`);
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
        let selectedUser = '';

        try {
            const dropdown = await this.openUserDropdownWithRetry();
            selectedUser = await dropdown.selectOption(preferredUser, ['SELECT ALL USERS']);
        } catch (error) {
            CSReporter.info(`Shared dropdown selection failed for Modify Users. Using visible option rows. Cause: ${error instanceof Error ? error.message : String(error)}`);
            selectedUser = await this.selectVisibleUserForModification(preferredUser);
        }

        CSReporter.info(`Selecting user for modification: ${selectedUser}`);
        return selectedUser;
    }

    public async getAvailableUserOptions(): Promise<string[]> {
        let options: string[] = [];

        try {
            const dropdown = await this.openUserDropdownWithRetry();
            options = (await dropdown.getListOfOptions())
                .map(option => this.normalizeUserOption(option))
                .filter(option => option && option.toUpperCase() !== 'SELECT ALL USERS');
        } catch (error) {
            CSReporter.info(`Shared dropdown option read failed for Modify Users. Using visible option rows. Cause: ${error instanceof Error ? error.message : String(error)}`);
            options = await this.getVisibleUserOptionTexts();
        }

        await this.selectUserDropdown.click().catch(() => undefined);
        return [...new Set(options)];
    }

    private async getCurrentSelectedUserOption(): Promise<string> {
        return this.normalizeUserOption(await this.selectUserDropdown.innerText().catch(() => ''));
    }

    private async waitForEditorToOpen(timeout = 3000): Promise<boolean> {
        const firstNameInput = this.page.locator("input[data-testid='first-name-input']").first();
        const editorOpen = await firstNameInput.waitFor({ state: 'visible', timeout })
            .then(() => true)
            .catch(() => false);

        if (editorOpen) {
            await this.saveButton.waitForVisible();
        }

        return editorOpen;
    }

    public async isEditorOpen(): Promise<boolean> {
        return this.page
            .locator("input[data-testid='first-name-input']")
            .first()
            .isVisible()
            .catch(() => false);
    }

    private async openVisibleEditUserLink(preferredUser?: string): Promise<boolean> {
        const normalizedPreferredUser = this.normalizeUserOption(preferredUser);
        const preferredUsername = this.getUsernameFromSelectedOption(normalizedPreferredUser);
        const editUserLinks = this.page.locator("xpath=//*[normalize-space()='Edit User']");
        const frameworkEditButtonVisible = await this.editUserButton.isVisible().catch(() => false);
        const directEditLinkVisible = await editUserLinks.first().isVisible().catch(() => false);

        if (frameworkEditButtonVisible) {
            await this.editUserButton.click();
        } else if (directEditLinkVisible) {
            const editUserLinkCount = await editUserLinks.count();

            for (let index = 0; index < editUserLinkCount; index++) {
                const editUserLink = editUserLinks.nth(index);
                const rowText = this.normalizeUserOption(await editUserLink
                    .locator("xpath=ancestor::div[.//*[normalize-space()='Application Access'] and .//*[normalize-space()='Trust Account Access']][1]")
                    .innerText()
                    .catch(() => ''));
                const isPreferredRow = !normalizedPreferredUser
                    || rowText.toUpperCase().includes(normalizedPreferredUser.toUpperCase())
                    || Boolean(preferredUsername && rowText.toUpperCase().includes(preferredUsername.toUpperCase()));

                if (!isPreferredRow) {
                    continue;
                }

                await editUserLink.click();
                return this.waitForEditorToOpen(Number(process.env.ACTION_TIMEOUT) || 10000);
            }

            if (!normalizedPreferredUser) {
                await editUserLinks.first().click();
            } else {
                return false;
            }
        } else {
            return false;
        }

        return this.waitForEditorToOpen(Number(process.env.ACTION_TIMEOUT) || 10000);
    }

    private async openCurrentSelectionWithoutDropdown(): Promise<boolean> {
        const modifyUserButtonVisible = await this.modifyUserButton.isVisible().catch(() => false);
        if (modifyUserButtonVisible) {
            await this.modifyUserButton.click();
        }

        const editorOpenAfterModify = await this.waitForEditorToOpen();
        if (editorOpenAfterModify) {
            return true;
        }

        return this.openVisibleEditUserLink();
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
        const currentSelectedUser = await this.getCurrentSelectedUserOption();
        const currentSelectedUsername = this.getUsernameFromSelectedOption(currentSelectedUser);
        const preferredUsername = this.getUsernameFromSelectedOption(normalizedPreferredUser);
        const isSamePreferredUsername = Boolean(currentSelectedUsername)
            && Boolean(preferredUsername)
            && currentSelectedUsername.toUpperCase() === preferredUsername.toUpperCase();

        if (editorAlreadyOpen) {
            if (!normalizedPreferredUser
                || currentSelectedUser.toUpperCase().includes(normalizedPreferredUser.toUpperCase())
                || isSamePreferredUsername) {
                return currentSelectedUser || normalizedPreferredUser;
            }
        }

        if (isSamePreferredUsername) {
            const openedCurrentSelection = await this.openCurrentSelectionWithoutDropdown();
            if (openedCurrentSelection) {
                const selectedLabel = await this.getCurrentSelectedUserOption();
                const resolvedLabel = this.isValidSelectedUserOption(selectedLabel)
                    ? selectedLabel
                    : normalizedPreferredUser;
                CSReporter.info(`Opened ${resolvedLabel || normalizedPreferredUser} in edit mode using current selected user.`);
                return resolvedLabel || normalizedPreferredUser;
            }
        }

        if (normalizedPreferredUser && await this.openVisibleEditUserLink(normalizedPreferredUser)) {
            CSReporter.info(`Opened ${normalizedPreferredUser} in edit mode using the visible Edit User link.`);
            return normalizedPreferredUser;
        }

        let selectedUser = '';

        try {
            selectedUser = await this.selectUserForModification(normalizedPreferredUser || preferredUser);
        } catch (error) {
            CSReporter.info(`Dropdown selection failed. Trying to open current selected user directly. Cause: ${error instanceof Error ? error.message : String(error)}`);
            const openedCurrentSelection = await this.openCurrentSelectionWithoutDropdown();
            if (openedCurrentSelection) {
                const selectedLabel = await this.getCurrentSelectedUserOption();
                const resolvedLabel = this.isValidSelectedUserOption(selectedLabel)
                    ? selectedLabel
                    : normalizedPreferredUser;
                CSReporter.info(`Opened ${resolvedLabel || normalizedPreferredUser || 'currently selected user'} in edit mode without dropdown selection.`);
                return resolvedLabel || normalizedPreferredUser || selectedLabel;
            }
            throw error;
        }

        const modifyUserButtonVisible = await this.modifyUserButton.isVisible().catch(() => false);
        if (modifyUserButtonVisible) {
            await this.modifyUserButton.click();
        }

        const selectedUserEditorOpen = await this.waitForEditorToOpen(Number(process.env.ACTION_TIMEOUT) || 10000);
        if (!selectedUserEditorOpen) {
            const editorOpenedFromEditLink = await this.openVisibleEditUserLink(selectedUser || normalizedPreferredUser);
            if (!editorOpenedFromEditLink) {
                throw new Error(`Unable to open the Modify Users editor for ${selectedUser || normalizedPreferredUser || 'the selected user'}.`);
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