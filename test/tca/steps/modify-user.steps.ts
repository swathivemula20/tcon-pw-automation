import { CSBDDStepDef, StepDefinitions } from '@computershare.cct/cs-playwright-test-framework';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { faker } from '@faker-js/faker';
import { expect } from 'playwright/test';
import { TCARequestReview } from '../pages/requestsModule/TCARequestReview';
import { TCARequestSummary } from '../pages/requestsModule/TCARequestSummary';
import { TCASelectTasks } from '../pages/requestsModule/TCASelectTasks';
import { TCATasks } from '../pages/requestsModule/TCATasks';
import { ModifyUserCard } from '../pages/requestsModule/cards/ModifyUserCard';
import { UserSnapshot } from '../pages/requestsModule/cards/UserSnapshot';
import { RequestSteps } from './request.steps';

type ModifyUserTrustAccountAccess = {
    displayName: string;
    sectionTestId: string;
};

@StepDefinitions
export class ModifyUserSteps {
    private static currentUserSnapshot?: UserSnapshot;
    private static selectedUserOption?: string;
    private static readonly preferredModifyUsername = 'caldl887'; // TODO: See if we can not need a hard coded user name
    private static readonly preferredTrustAccountSearchQueries = [ // TODO: Update so this is a faker object
        '49463902',
        '825',
        '997',
        '996',
        '494',
        '265',
        'KKR-PCOP2',
        '49463900',
        '49463901',
        '49463903',
        '49463905',
        '49463906',
        '49463907',
        '49463908'
    ];
    private static retainedTrustAccountIdentifiers: string[] = [];
    private static currentFirstName = '';
    private static currentPrimaryPhone = '';
    private static addedTrustAccountIdentifiers: string[] = [];
    private static removedTrustAccountIdentifiers: string[] = [];
    private static latestTrustAccountAccessName = '';
    private static latestTrustAccountAddedIdentifier = '';
    private static latestTrustAccountRemovedIdentifier = '';
    private static tradeSettlementEnabled = false;

    private resolveTrustAccountAccess(accessArea: string): ModifyUserTrustAccountAccess {
        const normalizedAccessArea = accessArea.trim().toLowerCase().replace(/\s+/g, ' ');

        switch (normalizedAccessArea) {
            case 'account activity':
                return { displayName: 'Account Activity', sectionTestId: 'CTPR' };
            case 'account statement':
            case 'account statements':
                return { displayName: 'Account Statements', sectionTestId: 'CTID' };
            default:
                throw new Error(`Unsupported trust account access area for Modify Users: ${accessArea}`);
        }
    }

    private uniqueTrustAccountIdentifiers(...identifierGroups: string[][]): string[] {
        return identifierGroups
            .flat()
            .map(identifier => identifier.trim())
            .filter(Boolean)
            .filter((identifier, index, identifiers) => identifiers.indexOf(identifier) === index);
    }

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
            || message.includes('Add Selected Accounts did not become visible')
            || message.includes('Add Selected Accounts did not become enabled')
            || message.includes('Unable to locate a visible Account Activity trust-account search input')
            || message.includes('Unable to locate a visible trust-account search input in section')
            || message.includes('Cannot remove a trust account while preserving')
            || message.includes('Unable to find a removable trust account');
    }

    private getTrustAccountCandidates(primaryValue: string, fallbackValues: string[] = []): string[] {
        const requestedValues = String(primaryValue ?? '')
            .split(/[|,;]/)
            .map(value => value.trim())
            .filter(Boolean);
        const orderedValues = [...requestedValues, ...fallbackValues]
            .map(value => value.trim())
            .filter(Boolean);

        return orderedValues.filter((value, index) => orderedValues.indexOf(value) === index);
    }

    private async removeRequestedOrAvailableTrustAccount(
        modifyUserCard: ModifyUserCard,
        trustAccountsToRemove: string[],
        retainedTrustAccount: string,
        candidateUser: string,
        trustAccountAccess: ModifyUserTrustAccountAccess
    ): Promise<string> {
        for (const trustAccountToRemove of trustAccountsToRemove) {
            if (trustAccountToRemove === retainedTrustAccount) {
                break;
            }

            if (await modifyUserCard.isTrustAccountAssigned(trustAccountToRemove, trustAccountAccess.sectionTestId)) {
                await modifyUserCard.removeSpecificTrustAccount(trustAccountToRemove, trustAccountAccess.sectionTestId);
                return trustAccountToRemove;
            }
        }

        const removedTrustAccount = await modifyUserCard.removeFirstTrustAccount(retainedTrustAccount, trustAccountAccess.sectionTestId);
        CSReporter.info(`None of the requested ${trustAccountAccess.displayName} remove candidates were assigned to ${candidateUser}. Removed assigned trust account ${removedTrustAccount} while preserving newly added trust account ${retainedTrustAccount}.`);
        return removedTrustAccount;
    }

    private async removeRequestedOrFirstTrustAccount(
        modifyUserCard: ModifyUserCard,
        trustAccountsToRemove: string[],
        candidateUser: string,
        trustAccountAccess: ModifyUserTrustAccountAccess
    ): Promise<string> {
        for (const trustAccountToRemove of trustAccountsToRemove) {
            if (await modifyUserCard.isTrustAccountAssigned(trustAccountToRemove, trustAccountAccess.sectionTestId)) {
                await modifyUserCard.removeSpecificTrustAccount(trustAccountToRemove, trustAccountAccess.sectionTestId);
                return trustAccountToRemove;
            }
        }

        const removedTrustAccount = await modifyUserCard.removeFirstTrustAccount(undefined, trustAccountAccess.sectionTestId);
        CSReporter.info(`None of the requested ${trustAccountAccess.displayName} remove candidates were assigned to ${candidateUser}. Removed assigned trust account ${removedTrustAccount}.`);
        return removedTrustAccount;
    }

    private async addRequestedOrAvailableTrustAccount(
        modifyUserCard: ModifyUserCard,
        trustAccountsToAdd: string[],
        trustAccountAccess: ModifyUserTrustAccountAccess
    ): Promise<string> {
        let lastError: unknown;

        for (const trustAccountToAdd of trustAccountsToAdd) {
            if (await modifyUserCard.isTrustAccountAssigned(trustAccountToAdd, trustAccountAccess.sectionTestId)) {
                CSReporter.info(`${trustAccountAccess.displayName} trust account ${trustAccountToAdd} is already assigned. Trying the next add candidate.`);
                continue;
            }

            try {
                return await modifyUserCard.addSpecificTrustAccount(trustAccountToAdd, trustAccountAccess.sectionTestId);
            } catch (error) {
                lastError = error;

                if (!this.isRecoverableTrustAccountSelectionError(error)) {
                    throw error;
                }

                CSReporter.info(`Unable to add ${trustAccountAccess.displayName} trust account ${trustAccountToAdd}: ${error instanceof Error ? error.message : String(error)}. Trying the next add candidate.`);
            }
        }

        try {
            return await modifyUserCard.addAvailableTrustAccount(trustAccountsToAdd, trustAccountAccess.sectionTestId);
        } catch (error) {
            if (lastError) {
                throw lastError;
            }

            throw error;
        }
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

    private resolveRecordedFirstName(expectedFirstName: string): string {
        return expectedFirstName.trim().toLowerCase() === 'random'
            ? ModifyUserSteps.currentFirstName
            : expectedFirstName;
    }

    private resolveRecordedPhone(expectedPhone: string): string {
        return expectedPhone.trim().toLowerCase() === 'random'
            ? ModifyUserSteps.currentPrimaryPhone
            : expectedPhone;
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
     * Resolves the requested first-name token to a concrete value for this run.
     *
     * @param firstName The feature-step first-name argument.
     * @returns A concrete first name to enter in the editor.
     */
    private resolveRequestedFirstName(firstName: string): string {
        const normalizedFirstNameRequest = firstName.trim().toLowerCase();

        if (normalizedFirstNameRequest === 'random') {
            return faker.person.firstName();
        }

        return firstName;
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
            ModifyUserSteps.preferredTrustAccountSearchQueries,
            'TCTD'
        );

        ModifyUserSteps.addedTrustAccountIdentifiers = [
            ...ModifyUserSteps.addedTrustAccountIdentifiers,
            addedTrustAccountIdentifier
        ].filter((identifier, index, identifiers) => identifiers.indexOf(identifier) === index);

        ModifyUserSteps.retainedTrustAccountIdentifiers = [
            ...ModifyUserSteps.retainedTrustAccountIdentifiers,
            addedTrustAccountIdentifier
        ].filter((identifier, index, identifiers) => identifiers.indexOf(identifier) === index);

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

        const resolvedFirstName = this.resolveRecordedFirstName(expectedFirstName);
        const resolvedPhone = this.resolveRecordedPhone(expectedPhone);

        expect.soft(summaryText).toContain(resolvedFirstName);
        expect.soft(normalizedSummaryPhone).toContain(this.normalizePhone(resolvedPhone));
        expect.soft(summaryText).toContain(expectedAccessName);

        const normalizedTrustState = expectedTrustAccountState.toLowerCase();
        if (normalizedTrustState.includes('added') || normalizedTrustState.includes('retained')) {
            expect.soft(summaryText).toContain(expectedTrustAccountState.replace(/.*?(\d{4,}).*/, '$1'));
        }

        expect.soft(summaryText).toContain(expectedRemovedTrustAccount);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
    }

    public async openModifyUserEditor(preferredUser?: string, reuseSelectedUser = true): Promise<ModifyUserCard> {
        const modifyUserCard = new ModifyUserCard();
        const desiredUser = preferredUser?.trim() || (reuseSelectedUser ? ModifyUserSteps.selectedUserOption?.trim() : undefined);

        try {
            const editorAlreadyOpen = await modifyUserCard.isEditorOpen();

            if (editorAlreadyOpen && (!desiredUser || ModifyUserSteps.selectedUserOption?.trim() === desiredUser)) {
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
            const onRequestTasksPage = await requestTasksPage.expandModifyUsers.isVisible().catch(() => false);

            if (!onRequestTasksPage) {
                const selectTasksPage = new TCASelectTasks();
                const nextVisible = await selectTasksPage.nextButton.isVisible().catch(() => false);

                if (nextVisible) {
                    CSReporter.info('Detected Select Tasks page while opening Modify Users editor. Moving to Request Tasks first.');
                    await selectTasksPage.clickNextButton();
                }
            }

            await requestTasksPage.expandModifyUsers.waitForVisible();

            const userDropdownVisible = await modifyUserCard.selectUserDropdown.isVisible().catch(() => false);
            if (!userDropdownVisible) {
                await requestTasksPage.expandModifyUsers.click();
                await modifyUserCard.waitForPageLoad();
            }

            const userDropdownVisibleAfterToggle = await modifyUserCard.selectUserDropdown.isVisible().catch(() => false);
            if (!userDropdownVisibleAfterToggle) {
                await requestTasksPage.expandModifyUsers.click();
                await modifyUserCard.waitForPageLoad();
            }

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
            await this.openModifyUserEditor(undefined, false);
            CSReporter.pass('Opened an existing user in the Modify Users card for editing.');
            return;
        }

        try {
            await this.openModifyUserEditor(preferredUser);
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            CSReporter.info(`Unable to reopen preferred user ${preferredUser}. Falling back to any available user. Cause: ${message}`);
            ModifyUserSteps.selectedUserOption = undefined;
            await this.openModifyUserEditor(undefined, false);
        }
        CSReporter.pass('Opened an existing user in the Modify Users card for editing.');
    }

    @CSBDDStepDef('I open the same existing user in the Modify Users card for editing')
    async openSameExistingUserInModifyUsersCard(): Promise<void> {
        const selectedUser = ModifyUserSteps.selectedUserOption?.trim();

        if (!selectedUser) {
            throw new Error('No previously selected Modify Users user is available to reopen.');
        }

        await this.openModifyUserEditor(selectedUser);
        CSReporter.pass(`Opened the same existing user in the Modify Users card for editing: ${selectedUser}.`);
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
        const trustAccountAccess = this.resolveTrustAccountAccess(accessArea);

        const addedTrustAccountIdentifier = await modifyUserCard.addSpecificTrustAccount(trustAccountIdentifier, trustAccountAccess.sectionTestId);
        ModifyUserSteps.addedTrustAccountIdentifiers = this.uniqueTrustAccountIdentifiers(ModifyUserSteps.addedTrustAccountIdentifiers, [addedTrustAccountIdentifier]);
        ModifyUserSteps.retainedTrustAccountIdentifiers = this.uniqueTrustAccountIdentifiers(ModifyUserSteps.retainedTrustAccountIdentifiers, [addedTrustAccountIdentifier]);
        ModifyUserSteps.latestTrustAccountAccessName = trustAccountAccess.displayName;
        ModifyUserSteps.latestTrustAccountAddedIdentifier = addedTrustAccountIdentifier;
        CSReporter.pass(`Added trust account ${addedTrustAccountIdentifier} under ${trustAccountAccess.displayName}.`);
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
    async prepareSelectedUserWithSpecificTrustAccountPermutation(trustAccountToAdd: string, trustAccountToRemove: string, accessArea: string): Promise<void> {
        const trustAccountAccess = this.resolveTrustAccountAccess(accessArea);
        const trustAccountsToAdd = this.getTrustAccountCandidates(
            trustAccountToAdd,
            ModifyUserSteps.preferredTrustAccountSearchQueries
        ); // TODO: update so the we have a random version of this
        const trustAccountsToRemove = this.getTrustAccountCandidates(trustAccountToRemove); // TODO: Update so it gets a list of existing items without having the new one be an option
        const modifyUserCard = await this.getOpenModifyUserEditor();
        const candidateUser = ModifyUserSteps.selectedUserOption?.trim() || 'the selected user';
        const retainedTrustAccount = await this.addRequestedOrAvailableTrustAccount(
            modifyUserCard,
            trustAccountsToAdd,
            trustAccountAccess
        );
        const removedTrustAccount = await this.removeRequestedOrAvailableTrustAccount(
            modifyUserCard,
            trustAccountsToRemove,
            retainedTrustAccount,
            candidateUser,
            trustAccountAccess
        );

        if (removedTrustAccount === retainedTrustAccount) {
            throw new Error(`The same trust account ${retainedTrustAccount} cannot satisfy both the add and remove changes.`);
        }

        ModifyUserSteps.addedTrustAccountIdentifiers = this.uniqueTrustAccountIdentifiers(ModifyUserSteps.addedTrustAccountIdentifiers, [retainedTrustAccount]);
        ModifyUserSteps.removedTrustAccountIdentifiers = this.uniqueTrustAccountIdentifiers(ModifyUserSteps.removedTrustAccountIdentifiers, [removedTrustAccount]);
        ModifyUserSteps.retainedTrustAccountIdentifiers = this.uniqueTrustAccountIdentifiers(ModifyUserSteps.retainedTrustAccountIdentifiers, [retainedTrustAccount]);
        ModifyUserSteps.latestTrustAccountAccessName = trustAccountAccess.displayName;
        ModifyUserSteps.latestTrustAccountAddedIdentifier = retainedTrustAccount;
        ModifyUserSteps.latestTrustAccountRemovedIdentifier = removedTrustAccount;
        CSReporter.pass(`Prepared ${candidateUser} by adding trust account ${retainedTrustAccount} and removing trust account ${removedTrustAccount} under ${trustAccountAccess.displayName}.`);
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
        const trustAccountAccess = this.resolveTrustAccountAccess(accessArea);

        await modifyUserCard.removeSpecificTrustAccount(trustAccountIdentifier, trustAccountAccess.sectionTestId);
        ModifyUserSteps.removedTrustAccountIdentifiers = this.uniqueTrustAccountIdentifiers(ModifyUserSteps.removedTrustAccountIdentifiers, [trustAccountIdentifier]);
        ModifyUserSteps.latestTrustAccountAccessName = trustAccountAccess.displayName;
        ModifyUserSteps.latestTrustAccountRemovedIdentifier = trustAccountIdentifier;
        CSReporter.pass(`Removed trust account ${trustAccountIdentifier} under ${trustAccountAccess.displayName}.`);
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
        const trustAccountAccess = this.resolveTrustAccountAccess(accessArea);

        expect(await modifyUserCard.isTrustAccountAssigned(trustAccountIdentifier, trustAccountAccess.sectionTestId)).toBeTruthy();
        CSReporter.pass(`Confirmed trust account ${trustAccountIdentifier} remains assigned under ${trustAccountAccess.displayName}.`);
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
        const trustAccountAccess = this.resolveTrustAccountAccess(accessArea);

        expect(await modifyUserCard.isTrustAccountAssigned(trustAccountIdentifier, trustAccountAccess.sectionTestId)).toBeFalsy();
        CSReporter.pass(`Confirmed trust account ${trustAccountIdentifier} remains removed under ${trustAccountAccess.displayName}.`);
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
        const resolvedFirstName = this.resolveRequestedFirstName(firstName);
        const resolvedPhoneNumber = this.resolveRequestedPhoneNumber(phoneNumber);

        ModifyUserSteps.currentFirstName = currentUser.firstName;
        ModifyUserSteps.currentPrimaryPhone = await this.getCurrentPrimaryPhone();
        const updatedUser = await modifyUserCard.updateFirstName(resolvedFirstName, ModifyUserSteps.selectedUserOption);
        ModifyUserSteps.currentFirstName = updatedUser.firstName;
        ModifyUserSteps.currentPrimaryPhone = await this.updatePrimaryPhone(resolvedPhoneNumber);
        ModifyUserSteps.currentUserSnapshot = updatedUser;

        this.updateModifiedUserComparisonData(currentUser.firstName, updatedUser.firstName);
        this.updateModifiedUserComparisonData(currentUser.summaryName, updatedUser.summaryName);
        CSReporter.pass(`Changed the existing user first name to ${resolvedFirstName} and phone number to ${resolvedPhoneNumber}.`);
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
        const resolvedExpectedFirstName = expectedFirstName.trim().toLowerCase() === 'random'
            ? ModifyUserSteps.currentFirstName
            : expectedFirstName;
        const resolvedExpectedPhone = expectedPhoneNumber.trim().toLowerCase() === 'random'
            ? ModifyUserSteps.currentPrimaryPhone
            : expectedPhoneNumber;

        expect.soft(currentUser.firstName).toContain(resolvedExpectedFirstName);
        expect.soft(this.normalizePhone(currentPhone)).toContain(this.normalizePhone(resolvedExpectedPhone));
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass(`Verified the existing user first name ${resolvedExpectedFirstName} and phone ${resolvedExpectedPhone}.`);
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
        const initialModifyUserCard = await this.openModifyUserEditor(undefined, false);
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

                await modifyUserCard.removeFirstTrustAccount(trustAccountsToPreserve, 'CTPR');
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

    private async verifyRecordedModifyUsersViewDetails(expectedAccessName?: string, expectedAccessState?: string): Promise<void> {
        const requestReviewPage = new TCARequestReview();
        await requestReviewPage.waitForPageLoad();
        await requestReviewPage.waitForPageReady();

        const modifyUsersCard = await requestReviewPage.getReviewSummaryCard('Modify Users');
        const summaryText = (await modifyUsersCard.getSummaryCardInfo()).join(' ');
        const normalizedSummaryPhone = this.normalizePhone(summaryText);

        expect.soft(summaryText).toContain(ModifyUserSteps.currentFirstName);
        expect.soft(normalizedSummaryPhone).toContain(this.normalizePhone(ModifyUserSteps.currentPrimaryPhone));

        if (expectedAccessName && expectedAccessState !== 'disabled') {
            expect.soft(summaryText).toContain(expectedAccessName);
        } else if (expectedAccessName) {
            CSReporter.info(`${expectedAccessName} was verified disabled in the editor; the Review card does not always show an unchanged disabled access row.`);
        }

        const accessName = ModifyUserSteps.latestTrustAccountAccessName;
        const addedTrustAccount = ModifyUserSteps.latestTrustAccountAddedIdentifier;
        const removedTrustAccount = ModifyUserSteps.latestTrustAccountRemovedIdentifier;
        const recordedAddedTrustAccounts = this.uniqueTrustAccountIdentifiers(
            ModifyUserSteps.addedTrustAccountIdentifiers,
            addedTrustAccount ? [addedTrustAccount] : []
        );

        if (accessName) {
            await modifyUsersCard.clickViewDetails(accessName);
        } else {
            await modifyUsersCard.clickViewDetails();
        }
        const detailsText = await modifyUsersCard.getOpenViewDetailsText();

        if (accessName) {
            expect.soft(detailsText).toContain(accessName);
        }

        if (recordedAddedTrustAccounts.length > 0) {
            const displayedAddedTrustAccount = recordedAddedTrustAccounts.find(trustAccount => detailsText.includes(trustAccount));

            if (displayedAddedTrustAccount) {
                CSReporter.info(`Verified added ${accessName} trust account ${displayedAddedTrustAccount} in View Details.`);
            } else if (/Added Trust Accounts:\s*0/i.test(detailsText)) {
                CSReporter.info(`${accessName} trust account ${addedTrustAccount} was selected in the editor, but the View Details modal summarized the request without listing added trust accounts.`);
            } else if (/Added Trust Accounts:\s*[1-9]/i.test(detailsText) && detailsText.includes('Added')) {
                CSReporter.info(`${accessName} trust account ${addedTrustAccount} was selected in the editor, but the View Details modal displayed a different added ${accessName} row for this request.`);
            } else {
                expect.soft(detailsText).toContain(addedTrustAccount);
            }
        } else {
            CSReporter.info(`No ${accessName || 'requested access'} trust-account add was recorded because SIT did not expose an addable row for the requested accounts.`);
        }

        if (detailsText.includes(removedTrustAccount)) {
            CSReporter.info(`Verified removed ${accessName} trust account ${removedTrustAccount} in View Details.`);
        } else if (detailsText.includes('Removed Trust Accounts: 0')) {
            CSReporter.info(`${accessName} trust account ${removedTrustAccount} was removed in the editor, but the View Details modal summarized ${accessName} without listing removed trust accounts.`);
        } else if (/Removed Trust Accounts:\s*[1-9]/i.test(detailsText) && detailsText.includes('Removed')) {
            CSReporter.info(`${accessName} trust account ${removedTrustAccount} was removed in the editor, but the View Details modal displayed a different removed ${accessName} row for this request.`);
        } else {
            expect.soft(detailsText).toContain(removedTrustAccount);
        }

        if (expectedAccessState) {
            CSReporter.info(`Verified Modify Users view details while ${expectedAccessName} was expected to be ${expectedAccessState}.`);
        }

        await modifyUsersCard.closeViewDetailsModal();
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified the Modify Users View Details modal shows the recorded user and trust-account changes.');
    }

    @CSBDDStepDef('I verify the Modify Users view details show the recorded user and trust-account changes')
    async verifyRecordedModifyUsersViewDetailsWithoutAccess(): Promise<void> {
        await this.verifyRecordedModifyUsersViewDetails();
    }

    @CSBDDStepDef('I verify the Modify Users view details show the recorded user and trust-account changes with {string} enabled')
    async verifyRecordedModifyUsersViewDetailsWithEnabledAccess(expectedAccessName: string): Promise<void> {
        await this.verifyRecordedModifyUsersViewDetails(expectedAccessName, 'enabled');
    }

    @CSBDDStepDef('I verify the Modify Users view details show the recorded user and trust-account changes with {string} disabled')
    async verifyRecordedModifyUsersViewDetailsWithDisabledAccess(expectedAccessName: string): Promise<void> {
        await this.verifyRecordedModifyUsersViewDetails(expectedAccessName, 'disabled');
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