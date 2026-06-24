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
        await this.openModifyUserEditor();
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
        await modifyUsersCard.clickViewDetails(detailContext);
        await modifyUsersCard.closeViewDetailsModal();
        CSReporter.pass(`Opened the Modify Users review details on the Review page for ${detailContext}.`);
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