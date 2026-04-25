import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCAModuleNavigation } from "../pages/TCA_ModuleNavigation";
import { TCACompaniesPage } from "../pages/companiesModule/TCACompanies";
import { expect } from "playwright/test";


@StepDefinitions
export class CompanySteps{ 
    @Page("tca-companies")
    private companiesPage!: TCACompaniesPage;
    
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
}
