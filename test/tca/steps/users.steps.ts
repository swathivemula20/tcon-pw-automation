import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCAModuleNavigation } from "../pages/TCA_ModuleNavigation";
import { TCAUsersPage } from "../pages/usersModule/TCAUsers";
import { expect } from "playwright/test";
import { UserDetails } from "../pages/usersModule/UserDetails";


@StepDefinitions
export class UserSteps{ 
    @Page("tca-users")
    private usersPage!: TCAUsersPage;

    @Page('tca-user-details')
    private userDetailsPage!: UserDetails;
    
    @Page('tca-module-navigation')
    private readonly moduleNav!: TCAModuleNavigation;

    @CSBDDStepDef("I click on Users Module")
    async clickInUsersModule() {
        CSReporter.info('clicking on Users Module');
        this.usersPage = await this.moduleNav.clickUsersButton();
        CSReporter.pass('Clicked on Users Module');
    }
      
    @CSBDDStepDef("I validate the Users Page is displayed with correct elements")
    async validateUsersPageIsDisplayed() {
        CSReporter.info('Validating the Users Page is displayed with correct universal elements');
        expect.soft(this.usersPage.usersPageHeader.isVisible()).toBeTruthy();
        expect.soft(await this.usersPage.searchUsersField.getAttribute("placeholder")).toContain("Search for Username or Email or First Name and Last Name or Trust Account or Internal ID or Deal Key or Deal Name");
        expect.soft(await this.usersPage.searchUsersLabel.innerText()).toContain("User");
        expect.soft(await this.usersPage.searchUsersInstructions.innerText()).toContain("Type at least 3 characters to start searching");
        expect.soft(await this.usersPage.searchStatusLabel.innerText()).toContain("Status");
        expect.soft(await this.usersPage.searchStatusDropdown.innerText()).toContain("All");
        expect.soft(await this.usersPage.searchButton.innerText()).toContain("SEARCH");
        expect.soft(await this.usersPage.clearButton.innerText()).toContain("CLEAR SEARCH");
        expect.soft(await this.usersPage.exportResults.innerText()).toContain("EXPORT RESULTS");


        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Users Page is displayed with correct user specific elements');       
    }

    @CSBDDStepDef("I verify that the Users Table has the correct headers")
    async usersTableHeaderValidation() {
        CSReporter.info('Accessing the Users Table Utility');
        const table = await this.usersPage.getUsersTable();
        expect.soft(await table.isColumnNameInHeader("Username"), "Username column is present").toEqual(0);
        expect.soft(await table.isColumnNameInHeader("First Name"), "First Name column is present").toEqual(1);
        expect.soft(await table.isColumnNameInHeader("Last Name"), "Last Name column is present").toEqual(2);
        expect.soft(await table.isColumnNameInHeader("Email"), "Email column is present").toEqual(3);
        expect.soft(await table.isColumnNameInHeader("Company Code"), "Company Code column is present").toEqual(4);
        expect.soft(await table.isColumnNameInHeader("Company Name"), "Company Name column is present").toEqual(5);
        expect.soft(await table.isColumnNameInHeader("Status"), "Status column is present").toEqual(6);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Users Table has the correct headers');
    }

    @CSBDDStepDef("I look for {string} under the column {string} in the Users Table and click on the link")
    async clickOnLinkInUsersTable(value: string, columnName: string) {
        CSReporter.info(`Looking for ${value} under the column ${columnName} in the Users Table and clicking on the link`);
        const table = await this.usersPage.getUsersTable();
        table.waitForPageReady();
        const data = await table.getRowData(columnName, value);
        await table.clickOnCellContents(columnName, value);
        this.userDetailsPage = new UserDetails();
        await this.userDetailsPage.waitForPageLoad();
        await this.userDetailsPage.waitForPageReady();
        const userDetailsHeader = await this.userDetailsPage.usersPageHeader.innerText();
        expect(userDetailsHeader).toContain(data[0]);
        CSReporter.pass(`Clicked on ${value} link under ${columnName} column and navigated to the correct User Details page`);
    }
}
