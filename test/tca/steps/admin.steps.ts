import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCAAdminNews } from "../pages/TCA_AdminNews";
import { TCAAdminModule } from "../pages/TCA_AdminModule";
import { expect } from "@playwright/test";


@StepDefinitions
export class adminsteps{
   
    @Page("tca-adminnews")
     adminnews!: TCAAdminNews;

    @Page("tca-admin")
    admin!: TCAAdminModule;
    
    @CSBDDStepDef("click on Admin Module")
    async clickInAdminModule() {
        CSReporter.info('clicking on Admin Module');
        await this.admin.adminModule.click();
        CSReporter.pass('Clicked on Admin Module');
    }

  
     @CSBDDStepDef("Validate all the table headers on News Tab")
    async validateActiveHeader() {
        CSReporter.info('validating Active Header');
        expect.soft(await this.adminnews.activeHeader.isEnabled()).toBeTruthy();
        CSReporter.pass('Validate successfull');
    }
      @CSBDDStepDef("Validate all the table headers on News Tab")
    async validateNewsContentHeader() {
        CSReporter.info('validating News Content Header');
        expect.soft(await this.adminnews.newsContentHeader.isEnabled()).toBeTruthy();
        CSReporter.pass('Validate successfull');
    }
       @CSBDDStepDef("Validate all the table headers on News Tab")
    async validateModuleHeader() {
        CSReporter.info('validating Module Header');
        expect.soft(await this.adminnews.moduleHeader.isEnabled()).toBeTruthy();
        CSReporter.pass('Validate successfull');
    }

       @CSBDDStepDef("Validate all the table headers on News Tab")
    async validateDateAddedHeader() {
        CSReporter.info('validating Date Added Header');
        expect.soft(await this.adminnews.dateAddedHeader.isEnabled()).toBeTruthy();
        CSReporter.pass('Validate successfull');
    }

       @CSBDDStepDef("Validate all the table headers on News Tab")
    async validateLastUpdatedHeader() {
        CSReporter.info('validating Last Updated Header');
        expect.soft(await this.adminnews.lastUpdatedHeader.isEnabled()).toBeTruthy();
        CSReporter.pass('Validate successfull');
    
    }

}
