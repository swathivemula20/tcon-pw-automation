import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCAModuleNavigation } from "../pages/TCA_ModuleNavigation";
import { TCACompaniesPage } from "../pages/companiesModule/TCACompanies";
import { expect } from "playwright/test";
import { RequestSteps } from "./request.steps";
import { TCADealsPage } from "../pages/companiesModule/TCADealsTab";
import { TCACompanyTrustAccountTab } from "../pages/companiesModule/TCACompanyTrustAccountTab";
import { TCACompanyUserTab } from "../pages/companiesModule/TCAComapanyUserTab";
import { TCACompaniesRequestTab } from "../pages/companiesModule/TCACompaniesRequestTab";



@StepDefinitions
export class CompanySteps{ 
    @Page("tca-companies")
    private companiesPage!: TCACompaniesPage;
    
    @Page("tca-usersTab")
    private usersPage!: TCACompanyUserTab;

    @Page("tca-requestTab")
    private companiesRequestTab!: TCACompaniesRequestTab;

    @Page("tca-deals")
    private dealsPage!: TCADealsPage;

    @Page("tca-trust-account")
    private trustAccountsPage!: TCACompanyTrustAccountTab;

    @Page('tca-module-navigation')
    private readonly moduleNav!: TCAModuleNavigation;

    @CSBDDStepDef("I click on Companies Module")
    async clickInCompaniesModule() {
        CSReporter.info('clicking on Companies Module');
        this.companiesPage = await this.moduleNav.clickCompaniesButton();
        CSReporter.pass('Clicked on Companies Module');
    }
      
    @CSBDDStepDef("I validate the Companies Page is displayed with correct elements")
    async validateCompaniesPageIsDisplayed() {
        CSReporter.info('Validating the Companies Page is displayed with correct universal elements');
        expect.soft(this.companiesPage.companiesPageHeader.isVisible()).toBeTruthy();
        expect.soft(await this.companiesPage.searchCompanyField.getAttribute("placeholder")).toContain("Search for Company Code or Company Name or Trust Account or Internal ID or Deal Key or Deal Name");
        expect.soft(await this.companiesPage.searchCompanyLabel.innerText()).toContain("Company");
        expect.soft(await this.companiesPage.searchCompanyInstructions.innerText()).toContain("Type at least 3 characters to start searching");
        expect.soft(await this.companiesPage.searchStatusLabel.innerText()).toContain("Status");
        expect.soft(await this.companiesPage.searchStatusDropdown.innerText()).toContain("All");
        //expect.soft(await this.companiesPage.searchButton.innerText()).toContain("SEARCH");
        expect.soft(await this.companiesPage.clearButton.innerText()).toContain("CLEAR SEARCH");
        expect.soft(await this.companiesPage.exportResults.innerText()).toContain("EXPORT RESULTS");


        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Companies Page is displayed with correct company specific elements');       
    }

    @CSBDDStepDef("I verify that the Companies Table has the correct headers")
    async companiesTableHeaderValidation() {
        CSReporter.info('Accessing the Companies Table Utility');
        const table = await this.companiesPage.getCompaniesTable();
        expect.soft(await table.isColumnNameInHeader("Company Code"), "Company Code column is present").toEqual(0);
        expect.soft(await table.isColumnNameInHeader("Company Name"), "Company Name column is present").toEqual(1);
        expect.soft(await table.isColumnNameInHeader("Status"), "Status column is present").toEqual(2);
        expect.soft(await table.isColumnNameInHeader("Date Created"), "Date Created column is present").toEqual(3);
        expect.soft(await table.isColumnNameInHeader("Date Inactive"), "Date Inactive column is present").toEqual(4);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Companies Table has the correct headers');
    }
@CSBDDStepDef("I search for the company created in the search bar")
    async searchForCreatedCompany() {
        CSReporter.info('Searching for the created company in the search bar');
        await this.companiesPage.searchCompany(RequestSteps.companyName);
        CSReporter.pass('Searched for the created company in the search bar');
    }

    @CSBDDStepDef("I verify that the company is displayed in {string} status")
    async verifyCompanyInStatus(status: string) {
        CSReporter.info(`Verifying that the company is displayed in ${status} status`);
        const table = await this.companiesPage.getCompaniesTable();
        expect.soft(await this.companiesPage.getCompanyStatus()).toBe(status);
        CSReporter.pass(`Verified that the company is displayed in ${status} status`);
    }

    @CSBDDStepDef("I click on Company code to navigate to the company details page")
    async clickOnCompanyCode() {
        CSReporter.info('Clicking on Company code to navigate to the company details page');
        await this.companiesPage.clickOnCompanyCode();
        CSReporter.pass('Clicked on Company code to navigate to the company details page');
    }

    @CSBDDStepDef("I verify that the company Application Access  Status details are displayed correctly as {string}")
    async verifyCompanyDetails(status: string) {
        CSReporter.info('Verifying that the company Application Access  Status details are displayed correctly');
        // Add your verification logic here
        const applicationAccessStatus = await this.companiesPage.getApplicationAccessStatus();
        for (const accessStatus of applicationAccessStatus) {
            expect.soft(accessStatus).toBe(status);
        }   
         CSReporter.pass('Verified that the company Application Access  Status details are displayed correctly');
        
       
}


 @CSBDDStepDef("I validate that the company Application Access details are displayed correctly")
    async validateCompanyDetails() {
        CSReporter.info('Verifying that the company Application Access details are displayed correctly');
       const columnData = await this.companiesPage.getApplicationAccess();
        expect(columnData).toEqual(RequestSteps.appAccesses);
         CSReporter.pass('Verified that the company Application Access details are displayed correctly');
    }
        

    @CSBDDStepDef("I verify that the company Application Access created date are displayed correctly")
    async verifyCompanyCreatedDate () {
        CSReporter.info('Verifying that the company Application Access  created date are displayed correctly');
        // Add your verification logic here
        const companyDate = await this.companiesPage.getCompanyDate();
    // Generate today's date in mm/dd/yy format and compare with the date displayed in the company details page
        const today = new Date();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const yy = String(today.getFullYear()).slice(-2);
        const formattedDate = `${mm}/${dd}/${yy}`;
        console.log("Today's date in mm/dd/yy format: " + formattedDate);
        expect.soft(await this.companiesPage.getCompanyDate()).toBe(formattedDate);

    }
 @CSBDDStepDef("I verify that the removed deals is displayed in {string} status")
    async verifyRemovedDealsInStatus(status: string) {
        CSReporter.info(`Verifying that the removed deals are displayed in ${status} status`);
        const dealStatus = await this.dealsPage.getDealStatus();
        //verifying the removed deals status is inactive
        const inactiveDeals = dealStatus.filter(value => value === status).length;
        expect.soft(inactiveDeals).toBeGreaterThan(0);
        CSReporter.pass(`Verified that the removed deals are displayed in ${status} status`);   

    }

     @CSBDDStepDef("I click on Deals Tab")
    async clickOnDealsTab() {
        CSReporter.info('Clicking on Deals Tab');
        await this.dealsPage.clickDealsTab();
        CSReporter.pass('Clicked on Deals Tab');
    }

    @CSBDDStepDef("I verify that the deals are displayed in {string} status")
    async verifyDealsInStatus(status: string) {
        CSReporter.info(`Verifying that the deals are displayed in ${status} status`);
        const dealStatus = await this.dealsPage.getDealStatus();
        for (const dStatus of dealStatus) {
            expect.soft(dStatus).toBe(status);
        }   
        CSReporter.pass(`Verified that the deals are displayed in ${status} status`);
    }

    @CSBDDStepDef("I verify that the trust accounts are displayed with the correct application access and in {string} status")
    async verifyTrustAccountsInStatus(status: string) {
        CSReporter.info(`Verifying that the trust accounts are displayed with the correct application access and in ${status} status`);
        const trustAccountStatus = await this.trustAccountsPage.getTrustAccountStatus();
        for (const tStatus of trustAccountStatus) {
            expect.soft(tStatus).toBe(status);
        }   
        CSReporter.pass(`Verified that the trust accounts are displayed with the correct application access and in ${status} status`);
        await this.trustAccountsPage.verifyInactiveTrustAccounts();
        CSReporter.pass(`Verified that the inactive trust accounts are displayed when the toggle switch is turned on`);
        }

    @CSBDDStepDef("I click on Users Tab")
    async clickOnUsersTab() {
        CSReporter.info('Clicking on Users Tab');
        await this.usersPage.clickUsersTab();
        CSReporter.pass('Clicked on Users Tab');
    }

    @CSBDDStepDef("I click on Trust Accounts tab")
    async clickOnTrustAccountsTab() {
        CSReporter.info('Clicking on Trust Accounts Tab');
        await this.trustAccountsPage.clickTrustAccountsTab();
        CSReporter.pass('Clicked on Trust Accounts Tab');
    }

  @CSBDDStepDef("I verify that the users are displayed in {string} status")
    async verifyUsersInStatus(status: string) {
        CSReporter.info(`Verifying that the users are displayed in ${status} status`);
        const userStatus = await this.usersPage.getUserStatus();
        for (const uStatus of userStatus) {
            expect.soft(uStatus).toBe(status);
        }   
        CSReporter.pass(`Verified that the users are displayed in ${status} status`);
    }   

    @CSBDDStepDef("I click on Request Tab")
    async clickOnRequestTab() {
        CSReporter.info('Clicking on Request Tab');
        await this.companiesRequestTab.clickRequestTab();
        CSReporter.pass('Clicked on Request Tab');
    }

    @CSBDDStepDef("I verify that the request is displayed in {string} status")
    async verifyRequestInStatus(status: string) {
        CSReporter.info(`Verifying that the request is displayed in ${status} status`);
        const requestStatus = await this.companiesRequestTab.getCompanyRequestStatus();
        for (const reqStatus of requestStatus) {
            expect.soft(reqStatus).toBe(status);
        }   
        CSReporter.pass(`Verified that the request is displayed in ${status} status`);
    }   
}
