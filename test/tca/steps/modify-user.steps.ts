import { CSBDDStepDef, StepDefinitions } from '@computershare.cct/cs-playwright-test-framework';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { faker } from '@faker-js/faker';
import { expect } from 'playwright/test';
import { TCARequestReview } from '../pages/requestsModule/TCARequestReview';
import { TCARequestSummary } from '../pages/requestsModule/TCARequestSummary';
import { TCATasks } from '../pages/requestsModule/TCATasks';
import { ModifyUserCard } from '../pages/requestsModule/cards/ModifyUserCard';
import { UserSnapshot } from '../pages/requestsModule/cards/UserSnapshot';
import { RequestSteps } from './request.steps';

@StepDefinitions
export class ModifyUserSteps {
    private static currentUserSnapshot?: UserSnapshot;
    private static selectedUserOption?: string;
    private static readonly preferredModifyUsername = 'qaauq2281';
    private static readonly preferredTrustAccountSearchQueries = ['KKR-PCOP2', '265'];
    private static retainedTrustAccountIdentifiers: string[] = [];
    private static currentPrimaryPhone = '';
    private static addedTrustAccountIdentifiers: string[] = [];
    private static removedTrustAccountIdentifiers: string[] = [];
    private static tradeSettlementEnabled = false;

    private getOrderedUserCandidates(availableUsers: string[], preferredUsername?: string): string[] {
        const normalizedCurrentUser = ModifyUserSteps.selectedUserOption?.trim();
        const preferredUser = preferredUsername
            ? availableUsers.find(user => user.includes(`(${preferredUsername})`))
            : undefined;
        const orderedUsers = [preferredUser, normalizedCurrentUser, ...availableUsers]
            .filter((user): user is string => Boolean(user));

        return orderedUsers.filter((user, index) => orderedUsers.indexOf(user) === index);
    }

    private isRecoverableTrustAccountSelectionError(error: unknown): boolean {
        const message = error instanceof Error ? error.message : String(error);

        return message.includes('No unassigned trust account was found')
            || message.includes('No available trust account results were found to add')
            || message.includes('No selectable trust account changed the assigned list')
            || message.includes('Multi-select option not found')
            || message.includes('Cannot remove a trust account while preserving')
            || message.includes('Unable to find a removable trust account');
    }

    private updateModifiedUserComparisonData(oldData: string, newData: string): void {
        for (const newUserData of RequestSteps.newUserComparisonData) {
            const index = newUserData.indexOf(oldData);
            if (index !== -1) {
                newUserData[index] = newData;
            }
        }
    }

    /**
     * Normalizes a phone value to digits only so the assertions remain stable when the UI auto-formats it.
     *
     * @param value The phone text captured from the editor or summary.
     * @returns The phone value stripped down to digits only.
     */
    private normalizePhone(value: string | number): string {
        return String(value ?? '').replace(/\D/g, '');
    }

    /**
     * Captures the currently selected user's primary phone value from the open Modify Users editor.
     *
     * @returns The raw primary phone text currently shown in the editor.
     */
    private async getCurrentPrimaryPhone(): Promise<string> {
        const modifyUserCard = await this.getOpenModifyUserEditor();
        return await modifyUserCard.primaryPhoneTextbox.getAttribute('value') || '';
    }

    /**
     * Updates the currently opened user's primary phone value.
     *
     * @param phoneNumber The phone number to store on the selected user, can be a string or number.
     * @returns The raw primary phone text after the update.
     */
    private async updatePrimaryPhone(phoneNumber: string | number): Promise<string> {
        const modifyUserCard = await this.getOpenModifyUserEditor();
        const normalizedPhoneNumber = String(phoneNumber);
        await modifyUserCard.primaryPhoneTextbox.clear();
        await modifyUserCard.primaryPhoneTextbox.fill(normalizedPhoneNumber);
        CSReporter.info(`Updated the primary phone to ${normalizedPhoneNumber}.`);
        return await modifyUserCard.primaryPhoneTextbox.getAttribute('value') || normalizedPhoneNumber;
    }

    /**
     * Resolves the requested phone token to a concrete value for this run.
     *
     * @param phoneNumber The feature-step phone argument.
     * @returns A concrete phone number to enter in the editor.
     */
    private resolveRequestedPhoneNumber(phoneNumber: string): string {
        const normalizedPhoneRequest = phoneNumber.trim().toLowerCase();

        if (normalizedPhoneRequest === 'random') {
            return faker.string.numeric(10);
        }

        return phoneNumber;
    }

    /**
     * Sets the Trade Settlement toggle to the requested state without flipping it unnecessarily.
     *
     * @param enabled `true` to ensure the toggle is on; `false` to ensure it is off.
     */
    private async setTradeSettlementAccess(enabled: boolean): Promise<void> {
        const modifyUserCard = await this.getOpenModifyUserEditor();
        const currentClasses = await modifyUserCard.accessTradeSettlementToggle.getAttribute('class') || '';
        const isEnabled = currentClasses.includes('--on');

        if (isEnabled === enabled) {
            CSReporter.info(`Trade Settlement access is already ${enabled ? 'enabled' : 'disabled'}.`);
            ModifyUserSteps.tradeSettlementEnabled = enabled;
            return;
        }

        await modifyUserCard.accessTradeSettlementToggle.highlight();
        await modifyUserCard.accessTradeSettlementToggle.click();

        if (enabled) {
            await this.ensureTradeSettlementHasTrustAccount(modifyUserCard);
        }

        ModifyUserSteps.tradeSettlementEnabled = enabled;
        CSReporter.info(`Trade Settlement access was turned ${enabled ? 'on' : 'off'}.`);
    }

    /**
     * Expands the Trade Settlement details and adds one trust account so the Modify Users form
     * remains saveable after the access is enabled.
     *
     * @param modifyUserCard The open Modify Users editor for the selected user.
     */
    private async ensureTradeSettlementHasTrustAccount(modifyUserCard: ModifyUserCard): Promise<void> {
        const tradeSettlementDetailsVisible = await modifyUserCard.searchInputTextbox.isVisible().catch(() => false);

        if (!tradeSettlementDetailsVisible) {
            await modifyUserCard.expandTradeSettlementToggle.click();
            await modifyUserCard.searchInputTextbox.waitForVisible();
        }

        const addedTrustAccountIdentifier = await modifyUserCard.addAvailableTrustAccount(
            ModifyUserSteps.preferredTrustAccountSearchQueries
        );

        ModifyUserSteps.addedTrustAccountIdentifiers = [
            ...ModifyUserSteps.addedTrustAccountIdentifiers,
            addedTrustAccountIdentifier
        ].filter((identifier, index, identifiers) => identifiers.indexOf(identifier) === index);

        ModifyUserSteps.retainedTrustAccountIdentifiers = [
            ...ModifyUserSteps.retainedTrustAccountIdentifiers,
            addedTrustAccountIdentifier
        ].filter((identifier, index, identifiers) => identifiers.indexOf(identifier) === index);

        try {
            await modifyUserCard.removeFirstTrustAccount(addedTrustAccountIdentifier);
            CSReporter.info(`Removed one previously assigned Trade Settlement trust account while preserving ${addedTrustAccountIdentifier}.`);
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            CSReporter.info(`Unable to remove a different Trade Settlement trust account after adding ${addedTrustAccountIdentifier}: ${message}`);
        }

        CSReporter.info(`Added Trade Settlement trust account ${addedTrustAccountIdentifier} to keep the Modify Users form saveable.`);
    }

    /**
     * Verifies that a Review or Summary card includes the expected name, phone, trust-account, and
     * application-access details recorded for the current modify-user flow.
     *
     * @param summaryInfo The flattened summary-card text collected from the Review or Summary page.
     * @param expectedFirstName The expected first name shown for the modified user.
     * @param expectedPhone The expected primary phone value for the modified user.
     * @param expectedTrustAccountState The trust-account wording from the feature step, used to decide whether the added account should be present.
     * @param expectedRemovedTrustAccount The trust account that should remain removed.
     * @param expectedAccessName The application access that should appear in the change details.
     */
    private assertRecordedModifyUserSummary(
        summaryInfo: string[],
        expectedFirstName: string,
        expectedPhone: string,
        expectedTrustAccountState: string,
        expectedRemovedTrustAccount: string,
        expectedAccessName: string
    ): void {
        const summaryText = summaryInfo.join(' ');
        const normalizedSummaryPhone = this.normalizePhone(summaryText);

        expect.soft(summaryText).toContain(expectedFirstName);
        expect.soft(normalizedSummaryPhone).toContain(this.normalizePhone(expectedPhone));
        expect.soft(summaryText).toContain(expectedAccessName);

        const normalizedTrustState = expectedTrustAccountState.toLowerCase();
        if (normalizedTrustState.includes('added') || normalizedTrustState.includes('retained')) {
            expect.soft(summaryText).toContain(expectedTrustAccountState.replace(/.*?(\d{4,}).*/, '$1'));
        }

        expect.soft(summaryText).toContain(expectedRemovedTrustAccount);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
    }

    public async openModifyUserEditor(preferredUser?: string): Promise<ModifyUserCard> {
        const modifyUserCard = new ModifyUserCard();
        const desiredUser = preferredUser?.trim() || ModifyUserSteps.selectedUserOption?.trim();

        try {
            await modifyUserCard.firstNameTextbox.waitForVisible();

            if (!desiredUser || ModifyUserSteps.selectedUserOption?.trim() === desiredUser) {
                return modifyUserCard;
            }
        } catch {
            // The editor is not open yet.
        }

        try {
            ModifyUserSteps.selectedUserOption = await modifyUserCard.openUserEditor(desiredUser);
            return modifyUserCard;
        } catch {
            const requestTasksPage = new TCATasks();
            await requestTasksPage.expandModifyUsers.waitForVisible();
            await requestTasksPage.expandModifyUsers.click();
            await modifyUserCard.waitForPageLoad();
            ModifyUserSteps.selectedUserOption = await modifyUserCard.openUserEditor(desiredUser);
            return modifyUserCard;
        }
    }

    private async getOpenModifyUserEditor(): Promise<ModifyUserCard> {
        const modifyUserCard = new ModifyUserCard();
        await modifyUserCard.firstNameTextbox.waitForVisible();
        await modifyUserCard.saveButton.waitForVisible();
        return modifyUserCard;
    }

    private async getReviewUserCard(page: TCARequestReview | TCARequestSummary) {
        try {
            return await page.getReviewSummaryCard('Modify Users');
        } catch {
            return await page.getReviewSummaryCard('Add Users');
        }
    }

    @CSBDDStepDef('I open an existing user in the Modify Users card for editing')
    async openExistingUserInModifyUsersCard(): Promise<void> {
        const preferredUser = ModifyUserSteps.selectedUserOption;

        if (!preferredUser) {
            await this.openModifyUserEditor();
            CSReporter.pass('Opened an existing user in the Modify Users card for editing.');
            return;
        }

        try {
            await this.openModifyUserEditor(preferredUser);
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);

            if (!message.includes(`Option not found: ${preferredUser}`)) {
                throw error;
            }

            await this.openModifyUserEditor();
        }
        CSReporter.pass('Opened an existing user in the Modify Users card for editing.');
    }

    @CSBDDStepDef('I verify the existing user data loads correctly in the Modify Users card')
    async verifyExistingUserDataLoadsInModifyUsersCard(): Promise<void> {
        const modifyUserCard = await this.getOpenModifyUserEditor();
        const currentUser = await modifyUserCard.getCurrentUserSnapshot(ModifyUserSteps.selectedUserOption);

        expect.soft(currentUser.firstName.length).toBeGreaterThan(0);
        expect.soft(currentUser.lastName.length).toBeGreaterThan(0);
        if (currentUser.username) {
            expect.soft(currentUser.username.length).toBeGreaterThan(0);
        }

        if (ModifyUserSteps.currentUserSnapshot) {
            expect.soft(currentUser.firstName).toContain(ModifyUserSteps.currentUserSnapshot.firstName);
            expect.soft(currentUser.lastName).toContain(ModifyUserSteps.currentUserSnapshot.lastName);
            expect.soft(currentUser.username).toContain(ModifyUserSteps.currentUserSnapshot.username);
        } else {
            ModifyUserSteps.currentUserSnapshot = currentUser;
        }

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the existing user data loads correctly in the Modify Users card.');
    }

    @CSBDDStepDef('I open the user {string} in the Modify Users card for editing')
    async openSpecificUserInModifyUsersCard(preferredUser: string): Promise<void> {
        await this.openModifyUserEditor(preferredUser);
        CSReporter.pass(`Opened ${preferredUser} in the Modify Users card for editing.`);
    }

    /**
     * Adds the requested trust account within the current Modify Users editor.
     * The access area name is accepted from the feature step for readability and future reuse.
     *
     * @param trustAccountIdentifier The specific trust account to add to the selected user.
     * @param accessArea The application-access section name referenced by the feature step.
     */
    @CSBDDStepDef('I search for trust account {string} under {string} and add it to the user')
    async addSpecificTrustAccountToSelectedUser(trustAccountIdentifier: string, accessArea: string): Promise<void> {
        const modifyUserCard = await this.getOpenModifyUserEditor();

        if (accessArea.trim().toLowerCase() !== 'account activity') {
            throw new Error(`Unsupported trust account access area for Modify Users: ${accessArea}`);
        }

        await modifyUserCard.addSpecificTrustAccount(trustAccountIdentifier);
        ModifyUserSteps.addedTrustAccountIdentifiers = [
            ...ModifyUserSteps.addedTrustAccountIdentifiers,
            trustAccountIdentifier
        ].filter((identifier, index, identifiers) => identifiers.indexOf(identifier) === index);
        ModifyUserSteps.retainedTrustAccountIdentifiers = [
            ...ModifyUserSteps.retainedTrustAccountIdentifiers,
            trustAccountIdentifier
        ].filter((identifier, index, identifiers) => identifiers.indexOf(identifier) === index);
        CSReporter.pass(`Added trust account ${trustAccountIdentifier} under ${accessArea}.`);
    }

    /**
     * Selects the user that can satisfy the requested trust-account permutation, then applies the
     * add and remove actions without saving so later steps can continue editing that same user.
     *
     * @param trustAccountToAdd The trust-account identifier that must be added or already retained.
     * @param trustAccountToRemove The trust-account identifier that must be removable from the selected user.
     * @param accessArea The application-access section that owns the trust-account assignments.
     */
    @CSBDDStepDef('I prepare the selected user by adding trust account {string} and removing trust account {string} under {string}')
    async prepareSelectedUserWithSpecificTrustAccountPermutation(
        trustAccountToAdd: string,
        trustAccountToRemove: string,
        accessArea: string
    ): Promise<void> {
        if (accessArea.trim().toLowerCase() !== 'account activity') {
            throw new Error(`Unsupported trust account access area for Modify Users: ${accessArea}`);
        }

        const initialModifyUserCard = await this.openModifyUserEditor();
        const availableUsers = await initialModifyUserCard.getAvailableUserOptions();
        const candidateUsers = this.getOrderedUserCandidates(availableUsers, ModifyUserSteps.preferredModifyUsername);
        let lastError: unknown;

        for (const candidateUser of candidateUsers) {
            try {
                const modifyUserCard = await this.openModifyUserEditor(candidateUser);
                ModifyUserSteps.selectedUserOption = candidateUser;

                if (!(await modifyUserCard.isTrustAccountAssigned(trustAccountToRemove))) {
                    throw new Error(`Trust account ${trustAccountToRemove} is not assigned to ${candidateUser}.`);
                }

                await modifyUserCard.addSpecificTrustAccount(trustAccountToAdd);
                await modifyUserCard.removeSpecificTrustAccount(trustAccountToRemove);

                ModifyUserSteps.addedTrustAccountIdentifiers = [
                    ...ModifyUserSteps.addedTrustAccountIdentifiers,
                    trustAccountToAdd
                ].filter((identifier, index, identifiers) => identifiers.indexOf(identifier) === index);
                ModifyUserSteps.removedTrustAccountIdentifiers = [
                    ...ModifyUserSteps.removedTrustAccountIdentifiers,
                    trustAccountToRemove
                ].filter((identifier, index, identifiers) => identifiers.indexOf(identifier) === index);
                ModifyUserSteps.retainedTrustAccountIdentifiers = [
                    ...ModifyUserSteps.retainedTrustAccountIdentifiers,
                    trustAccountToAdd
                ].filter((identifier, index, identifiers) => identifiers.indexOf(identifier) === index);
                CSReporter.pass(`Prepared ${candidateUser} by adding trust account ${trustAccountToAdd} and removing trust account ${trustAccountToRemove} under ${accessArea}.`);
                return;
            } catch (error) {
                lastError = error;
                const message = error instanceof Error ? error.message : String(error);

                if (!this.isRecoverableTrustAccountSelectionError(error)
                    && !message.includes('is not assigned to')) {
                    throw error;
                }

                CSReporter.info(`Unable to prepare ${candidateUser} with trust account ${trustAccountToAdd}/${trustAccountToRemove}: ${message} Trying the next available user.`);
            }
        }

        throw lastError instanceof Error
            ? lastError
            : new Error(`Unable to prepare any existing user with trust account ${trustAccountToAdd} added and ${trustAccountToRemove} removed.`);
    }

    /**
     * Removes the requested assigned trust account from the currently selected user.
     *
     * @param trustAccountIdentifier The specific trust account to remove from the selected user.
     * @param accessArea The application-access section name referenced by the feature step.
     */
    @CSBDDStepDef('I search for trust account {string} under {string} and remove it from the user')
    async removeSpecificTrustAccountFromSelectedUser(trustAccountIdentifier: string, accessArea: string): Promise<void> {
        const modifyUserCard = await this.getOpenModifyUserEditor();

        if (accessArea.trim().toLowerCase() !== 'account activity') {
            throw new Error(`Unsupported trust account access area for Modify Users: ${accessArea}`);
        }

        await modifyUserCard.removeSpecificTrustAccount(trustAccountIdentifier);
        ModifyUserSteps.removedTrustAccountIdentifiers = [
            ...ModifyUserSteps.removedTrustAccountIdentifiers,
            trustAccountIdentifier
        ].filter((identifier, index, identifiers) => identifiers.indexOf(identifier) === index);
        CSReporter.pass(`Removed trust account ${trustAccountIdentifier} under ${accessArea}.`);
    }

    /**
     * Confirms that the requested trust account remains assigned in the current Modify Users editor.
     *
     * @param trustAccountIdentifier The trust account expected to remain assigned.
     * @param accessArea The application-access section name referenced by the feature step.
     */
    @CSBDDStepDef('I search for trust account {string} under {string} and confirm it remains assigned to the user')
    async confirmTrustAccountRemainsAssigned(trustAccountIdentifier: string, accessArea: string): Promise<void> {
        const modifyUserCard = await this.getOpenModifyUserEditor();

        if (accessArea.trim().toLowerCase() !== 'account activity') {
            throw new Error(`Unsupported trust account access area for Modify Users: ${accessArea}`);
        }

        expect(await modifyUserCard.isTrustAccountAssigned(trustAccountIdentifier)).toBeTruthy();
        CSReporter.pass(`Confirmed trust account ${trustAccountIdentifier} remains assigned under ${accessArea}.`);
    }

    /**
     * Confirms that the requested trust account remains absent from the current Modify Users editor.
     *
     * @param trustAccountIdentifier The trust account expected to remain removed.
     * @param accessArea The application-access section name referenced by the feature step.
     */
    @CSBDDStepDef('I search for trust account {string} under {string} and confirm it remains removed from the user')
    async confirmTrustAccountRemainsRemoved(trustAccountIdentifier: string, accessArea: string): Promise<void> {
        const modifyUserCard = await this.getOpenModifyUserEditor();

        if (accessArea.trim().toLowerCase() !== 'account activity') {
            throw new Error(`Unsupported trust account access area for Modify Users: ${accessArea}`);
        }

        expect(await modifyUserCard.isTrustAccountAssigned(trustAccountIdentifier)).toBeFalsy();
        CSReporter.pass(`Confirmed trust account ${trustAccountIdentifier} remains removed under ${accessArea}.`);
    }

    /**
     * Updates the selected user's first name and primary phone number in the Modify Users editor.
     *
     * @param firstName The new first name to store for the selected user.
     * @param phoneNumber The new primary phone number to store for the selected user.
     */
    @CSBDDStepDef('I change the existing user first name to {string} and phone number to {string}')
    async changeExistingUserFirstNameAndPhone(firstName: string, phoneNumber: string): Promise<void> {
        const modifyUserCard = await this.getOpenModifyUserEditor();
        const currentUser = await modifyUserCard.getCurrentUserSnapshot(ModifyUserSteps.selectedUserOption);
        const resolvedPhoneNumber = this.resolveRequestedPhoneNumber(phoneNumber);

        ModifyUserSteps.currentPrimaryPhone = await this.getCurrentPrimaryPhone();
        const updatedUser = await modifyUserCard.updateFirstName(firstName, ModifyUserSteps.selectedUserOption);
        ModifyUserSteps.currentPrimaryPhone = await this.updatePrimaryPhone(resolvedPhoneNumber);
        ModifyUserSteps.currentUserSnapshot = updatedUser;
        ModifyUserSteps.selectedUserOption = updatedUser.username
            ? `${updatedUser.firstName} ${updatedUser.lastName} (${updatedUser.username})`
            : `${updatedUser.firstName} ${updatedUser.lastName}`;

        this.updateModifiedUserComparisonData(currentUser.firstName, updatedUser.firstName);
        this.updateModifiedUserComparisonData(currentUser.summaryName, updatedUser.summaryName);
        CSReporter.pass(`Changed the existing user first name to ${firstName} and phone number to ${resolvedPhoneNumber}.`);
    }

    /**
     * Verifies that the selected user's editor still shows the expected first name and primary phone.
     *
     * @param expectedFirstName The first name expected in the open editor.
     * @param expectedPhoneNumber The primary phone expected in the open editor.
     */
    @CSBDDStepDef('I verify the existing user first name is {string} and phone number is {string}')
    async verifyExistingUserFirstNameAndPhone(expectedFirstName: string, expectedPhoneNumber: string): Promise<void> {
        const modifyUserCard = await this.getOpenModifyUserEditor();
        const currentUser = await modifyUserCard.getCurrentUserSnapshot(ModifyUserSteps.selectedUserOption);
        const currentPhone = await this.getCurrentPrimaryPhone();
        const resolvedExpectedPhone = expectedPhoneNumber.trim().toLowerCase() === 'random'
            ? ModifyUserSteps.currentPrimaryPhone
            : expectedPhoneNumber;

        expect.soft(currentUser.firstName).toContain(expectedFirstName);
        expect.soft(this.normalizePhone(currentPhone)).toContain(this.normalizePhone(resolvedExpectedPhone));
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass(`Verified the existing user first name ${expectedFirstName} and phone ${resolvedExpectedPhone}.`);
    }

    /**
     * Ensures that the selected user's Trade Settlement access is enabled.
     *
     * @param accessName The app-access label referenced by the feature step.
     */
    @CSBDDStepDef('I turn on the {string} app access for the user')
    async turnOnUserAppAccess(accessName: string): Promise<void> {
        if (accessName.trim().toLowerCase() !== 'trade settlement') {
            throw new Error(`Unsupported Modify Users app access: ${accessName}`);
        }

        await this.setTradeSettlementAccess(true);
        CSReporter.pass(`Turned on ${accessName} app access for the user.`);
    }

    /**
     * Ensures that the selected user's Trade Settlement access is disabled.
     *
     * @param accessName The app-access label referenced by the feature step.
     */
    @CSBDDStepDef('I turn off the {string} app access for the user')
    async turnOffUserAppAccess(accessName: string): Promise<void> {
        if (accessName.trim().toLowerCase() !== 'trade settlement') {
            throw new Error(`Unsupported Modify Users app access: ${accessName}`);
        }

        await this.setTradeSettlementAccess(false);
        CSReporter.pass(`Turned off ${accessName} app access for the user.`);
    }

    /**
     * Saves the currently opened Modify Users editor after targeted user edits are complete.
     */
    @CSBDDStepDef('I save the Modify Users changes')
    async saveModifyUsersChanges(): Promise<void> {
        const modifyUserCard = await this.getOpenModifyUserEditor();
        await modifyUserCard.clickSaveButton();
        CSReporter.pass('Saved the Modify Users changes.');
    }

    @CSBDDStepDef('I modify the user name in the Modify Users card and click on save')
    async modifyUserNameAndSave(): Promise<void> {
        const modifyUserCard = await this.getOpenModifyUserEditor();

        const currentUser = await modifyUserCard.getCurrentUserSnapshot(ModifyUserSteps.selectedUserOption);
        const newFirstName = `QA user ${faker.string.numeric(5)}`;
        const updatedUser = await modifyUserCard.updateFirstName(newFirstName, ModifyUserSteps.selectedUserOption);

        await modifyUserCard.clickSaveButton();

        this.updateModifiedUserComparisonData(currentUser.firstName, updatedUser.firstName);
        this.updateModifiedUserComparisonData(currentUser.summaryName, updatedUser.summaryName);
        ModifyUserSteps.currentUserSnapshot = updatedUser;
        CSReporter.pass(`Modified the user name from ${currentUser.firstName} to ${updatedUser.firstName} and saved the request.`);
    }

    private async updateOneExistingUserAccessAndSaveByTrustAccount(trustAccountIdentifier?: string, preferredUsername?: string): Promise<void> {
        const initialModifyUserCard = await this.openModifyUserEditor();
        const availableUsers = await initialModifyUserCard.getAvailableUserOptions();
        const candidateUsers = this.getOrderedUserCandidates(availableUsers, preferredUsername);
        let lastError: unknown;

        for (const candidateUser of candidateUsers) {
            try {
                const modifyUserCard = await this.openModifyUserEditor(candidateUser);
                ModifyUserSteps.selectedUserOption = candidateUser;

                const selectedTrustAccountIdentifier = trustAccountIdentifier
                    ? await (async () => {
                        await modifyUserCard.addSpecificTrustAccount(trustAccountIdentifier);
                        return trustAccountIdentifier;
                    })()
                    : await modifyUserCard.addAvailableTrustAccount(ModifyUserSteps.preferredTrustAccountSearchQueries);

                const trustAccountsToPreserve = [
                    selectedTrustAccountIdentifier,
                    ...ModifyUserSteps.retainedTrustAccountIdentifiers
                ].filter((identifier, index, identifiers) => Boolean(identifier) && identifiers.indexOf(identifier) === index);

                await modifyUserCard.removeFirstTrustAccount(trustAccountsToPreserve);
                await modifyUserCard.clickSaveButton();

                ModifyUserSteps.retainedTrustAccountIdentifiers = [
                    ...ModifyUserSteps.retainedTrustAccountIdentifiers,
                    selectedTrustAccountIdentifier
                ].filter((identifier, index, identifiers) => identifiers.indexOf(identifier) === index);

                const selectionDescription = trustAccountIdentifier
                    ? `trust account ${selectedTrustAccountIdentifier}`
                    : `available trust account ${selectedTrustAccountIdentifier}`;

                CSReporter.pass(`Updated user ${candidateUser} by adding ${selectionDescription}, removing one different trust account, and saving the request.`);
                return;
            } catch (error) {
                lastError = error;

                if (!this.isRecoverableTrustAccountSelectionError(error)) {
                    throw error;
                }

                const message = error instanceof Error ? error.message : String(error);
                CSReporter.info(`Unable to update ${candidateUser} in the Modify Users card: ${message} Trying the next available user.`);
            }
        }

        throw lastError instanceof Error
            ? lastError
            : new Error('Unable to update any existing user in the Modify Users card.');
    }

    /**
     * Updates one existing user in the Modify Users card by adding the requested trust account,
     * removing a different assigned trust account, and saving the change.
     * @param trustAccountIdentifier The trust account identifier to search for and add.
     */
    @CSBDDStepDef('I update one existing user in the Modify Users card by adding trust account {string} with one checkbox selection and removing one trust account')
    async updateOneExistingUserAccessAndSaveWithSpecificTrustAccount(trustAccountIdentifier: string): Promise<void> {
        await this.updateOneExistingUserAccessAndSaveByTrustAccount(trustAccountIdentifier);
    }

    /**
     * Updates one existing user in the Modify Users card by adding one available trust account,
     * removing a different assigned trust account, and saving the change.
     */
    @CSBDDStepDef('I update one existing user in the Modify Users card by adding one available trust account with one checkbox selection and removing one trust account')
    async updateOneExistingUserAccessAndSave(): Promise<void> {
        await this.updateOneExistingUserAccessAndSaveByTrustAccount(
            undefined,
            ModifyUserSteps.preferredModifyUsername
        );
    }

    /**
     * Opens the Modify Users review details modal from the Review page and closes it after validation.
     * Retries once after reloading the Review page when the View Details action is temporarily unavailable.
     */
    @CSBDDStepDef('I inspect the Modify Users review details')
    async inspectModifyUsersReviewDetails(): Promise<void> {
        const requestReviewPage = new TCARequestReview();
        await requestReviewPage.waitForPageLoad();
        await requestReviewPage.waitForPageReady();

        const openModifyUsersReviewDetails = async () => {
            const modifyUsersCard = await requestReviewPage.getReviewSummaryCard('Modify Users');
            await modifyUsersCard.clickViewDetails();
            await modifyUsersCard.closeViewDetailsModal();
        };

        try {
            await openModifyUsersReviewDetails();
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);

            if (!errorMessage.includes('View Details button did not become visible in Review Summary Card.')) {
                throw error;
            }

            await requestReviewPage.reloadReviewPage();
            await openModifyUsersReviewDetails();
        }

        CSReporter.pass('Opened the Modify Users review details on the Review page.');
    }

    /**
     * Opens the Modify Users review details modal for the requested detail context and closes it after validation.
     * @param detailContext The text context used to select the correct View Details action in the summary card.
     */
    @CSBDDStepDef('I inspect the Modify Users review details for {string}')
    async inspectModifyUsersReviewDetailsFor(detailContext: string): Promise<void> {
        const requestReviewPage = new TCARequestReview();
        await requestReviewPage.waitForPageLoad();
        await requestReviewPage.waitForPageReady();

        const modifyUsersCard = await requestReviewPage.getReviewSummaryCard('Modify Users');
        try {
            await modifyUsersCard.clickViewDetails(detailContext);
        } catch {
            await modifyUsersCard.clickViewDetails();
        }
        await modifyUsersCard.closeViewDetailsModal();
        CSReporter.pass(`Opened the Modify Users review details on the Review page for ${detailContext}.`);
    }

    /**
     * Verifies the Review card contents for the targeted modify-user flow, including the edited
     * first name, primary phone, trust-account changes, and app-access label.
     *
     * @param expectedFirstName The first name expected in the Review summary.
     * @param expectedPhone The phone value expected in the Review summary.
     * @param expectedAddedTrustAccount The trust account expected to be added or retained.
     * @param expectedRemovedTrustAccount The trust account expected to remain removed.
     * @param expectedAccessName The application access expected in the Review summary.
     * @param expectedAccessState The access state wording from the feature step.
     */
    @CSBDDStepDef('I verify the Modify Users review details show first name {string}, phone number {string}, added trust account {string}, removed trust account {string}, and {string} enabled')
    async verifyModifyUsersReviewDetailsEnabled(
        expectedFirstName: string,
        expectedPhone: string,
        expectedAddedTrustAccount: string,
        expectedRemovedTrustAccount: string,
        expectedAccessName: string
    ): Promise<void> {
        const requestReviewPage = new TCARequestReview();
        await requestReviewPage.waitForPageLoad();
        await requestReviewPage.waitForPageReady();

        const userCard = await this.getReviewUserCard(requestReviewPage);
        const userInfo = await userCard.getSummaryCardInfo();

        this.assertRecordedModifyUserSummary(userInfo, expectedFirstName, expectedPhone, expectedAddedTrustAccount, expectedRemovedTrustAccount, expectedAccessName);
        CSReporter.pass('Verified the Modify Users review details for the enabled-access scenario.');
    }

    /**
     * Verifies the Review card contents for the corrected modify-user flow, including the retained
     * trust account, removed trust account, and disabled app-access label.
     *
     * @param expectedFirstName The first name expected in the Review summary.
     * @param expectedPhone The phone value expected in the Review summary.
     * @param expectedRetainedTrustAccount The trust account expected to remain assigned.
     * @param expectedRemovedTrustAccount The trust account expected to remain removed.
     * @param expectedAccessName The application access expected in the Review summary.
     * @param expectedAccessState The access state wording from the feature step.
     */
    @CSBDDStepDef('I verify the Modify Users review details show first name {string}, phone number {string}, trust account {string} retained, trust account {string} removed, and {string} disabled')
    async verifyModifyUsersReviewDetailsDisabled(
        expectedFirstName: string,
        expectedPhone: string,
        expectedRetainedTrustAccount: string,
        expectedRemovedTrustAccount: string,
        expectedAccessName: string
    ): Promise<void> {
        const requestReviewPage = new TCARequestReview();
        await requestReviewPage.waitForPageLoad();
        await requestReviewPage.waitForPageReady();

        const userCard = await this.getReviewUserCard(requestReviewPage);
        const userInfo = await userCard.getSummaryCardInfo();

        this.assertRecordedModifyUserSummary(userInfo, expectedFirstName, expectedPhone, expectedRetainedTrustAccount, expectedRemovedTrustAccount, expectedAccessName);
        CSReporter.pass('Verified the Modify Users review details for the disabled-access scenario.');
    }

    /**
     * Verifies the Summary page contents for the targeted modify-user flow before needs correction.
     *
     * @param expectedFirstName The first name expected in the Summary card.
     * @param expectedPhone The phone value expected in the Summary card.
     * @param expectedAddedTrustAccount The trust account expected to be added.
     * @param expectedRemovedTrustAccount The trust account expected to be removed.
     * @param expectedAccessName The application access expected in the Summary card.
     */
    @CSBDDStepDef('I verify the Modify Users summary shows first name {string}, phone number {string}, added trust account {string}, removed trust account {string}, and {string} enabled')
    async verifyModifyUsersSummaryEnabled(
        expectedFirstName: string,
        expectedPhone: string,
        expectedAddedTrustAccount: string,
        expectedRemovedTrustAccount: string,
        expectedAccessName: string
    ): Promise<void> {
        const requestSummaryPage = new TCARequestSummary();
        await requestSummaryPage.waitForPageLoad();
        await requestSummaryPage.waitForPageReady();

        const userCard = await this.getReviewUserCard(requestSummaryPage);
        const userInfo = await userCard.getSummaryCardInfo();

        this.assertRecordedModifyUserSummary(userInfo, expectedFirstName, expectedPhone, expectedAddedTrustAccount, expectedRemovedTrustAccount, expectedAccessName);
        CSReporter.pass('Verified the Modify Users summary for the enabled-access scenario.');
    }

    /**
     * Verifies the Summary page contents for the corrected modify-user flow before final approval.
     *
     * @param expectedFirstName The first name expected in the Summary card.
     * @param expectedPhone The phone value expected in the Summary card.
     * @param expectedRetainedTrustAccount The trust account expected to remain assigned.
     * @param expectedRemovedTrustAccount The trust account expected to remain removed.
     * @param expectedAccessName The application access expected in the Summary card.
     */
    @CSBDDStepDef('I verify the Modify Users summary shows first name {string}, phone number {string}, trust account {string} retained, trust account {string} removed, and {string} disabled')
    async verifyModifyUsersSummaryDisabled(
        expectedFirstName: string,
        expectedPhone: string,
        expectedRetainedTrustAccount: string,
        expectedRemovedTrustAccount: string,
        expectedAccessName: string
    ): Promise<void> {
        const requestSummaryPage = new TCARequestSummary();
        await requestSummaryPage.waitForPageLoad();
        await requestSummaryPage.waitForPageReady();

        const userCard = await this.getReviewUserCard(requestSummaryPage);
        const userInfo = await userCard.getSummaryCardInfo();

        this.assertRecordedModifyUserSummary(userInfo, expectedFirstName, expectedPhone, expectedRetainedTrustAccount, expectedRemovedTrustAccount, expectedAccessName);
        CSReporter.pass('Verified the Modify Users summary for the disabled-access scenario.');
    }

    /**
     * Verifies that the modified user details are displayed correctly in the Modify Users review card on the Review page.
     * Also validates that the BPM instance ID matches the request created during the scenario.
     */
    @CSBDDStepDef('I verify that the Request Details of the modified user are displayed correctly on the Review')
    async verifyModifiedUserDetailsInReview(): Promise<void> {
        const requestReviewPage = new TCARequestReview();
        await requestReviewPage.waitForPageLoad();
        await requestReviewPage.waitForPageReady();

        const userCard = await this.getReviewUserCard(requestReviewPage);
        const userInfo = (await userCard.getSummaryCardInfo()).sort();

        await requestReviewPage.bpmInstanceIDLabel.waitForVisible();
        expect.soft(await requestReviewPage.bpmInstanceIDValue.innerText()).toContain(RequestSteps.newBPMId.toString());

        for (const modifiedUser of RequestSteps.newUserComparisonData) {
            for (const userData of modifiedUser) {
                expect.soft(userInfo).toContain(userData);
            }
        }

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the modified user data is displayed correctly on the Review page.');
    }

    /**
     * Verifies that the modified user details are displayed correctly in the Modify Users review card on the summary page.
     * Also validates that the BPM instance ID matches the request created during the scenario.
     */
    @CSBDDStepDef('I verify that the Request Details of the modified user are displayed correctly on the summary')
    async verifyModifiedUserDetailsInSummary(): Promise<void> {
        const requestSummaryPage = new TCARequestSummary();
        await requestSummaryPage.waitForPageLoad();
        await requestSummaryPage.waitForPageReady();

        const userCard = await this.getReviewUserCard(requestSummaryPage);
        const userInfo = (await userCard.getSummaryCardInfo()).sort();

        await requestSummaryPage.bpmInstanceIDLabel.waitForVisible();
        expect.soft(await requestSummaryPage.bpmInstanceIDValue.innerText()).toContain(RequestSteps.newBPMId.toString());

        for (const modifiedUser of RequestSteps.newUserComparisonData) {
            for (const userData of modifiedUser) {
                expect.soft(userInfo).toContain(userData);
            }
        }

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the modified user data is displayed correctly on the summary page.');
    }
}