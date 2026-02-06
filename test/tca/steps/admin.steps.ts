import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCAAdminNews } from "../pages/TCA_AdminNews";
import { TCAAdminModule } from "../pages/TCA_AdminModule";
import { expect } from "@playwright/test";
import { TCAAdminHelpContent } from "../pages/TCAAdminHelpContent";
import { TCAAdminHelpDocuments } from "../pages/TCA_AdminHelpDocuments";
import { TCAAdminReports } from "../pages/TCA_AdminReports";


@StepDefinitions
export class adminsteps{
   
    @Page("tca-adminnews")
     adminnews!: TCAAdminNews;

    @Page("tca-admin")
    admin!: TCAAdminModule;

     @Page("tca-help-content")
      helpContent!: TCAAdminHelpContent;

      @Page("tca-help-documents")
      helpDocuments!: TCAAdminHelpDocuments;

      @Page("tca-admin-reports")
      reportsPage!: TCAAdminReports;

    @CSBDDStepDef("click on Admin Module")
    async clickInAdminModule() {
        CSReporter.info('clicking on Admin Module');
        await this.admin.adminModule.click();
        CSReporter.pass('Clicked on Admin Module');
    }

  
     @CSBDDStepDef("Validate all the table headers on News Tab")
    async validateNewsTabHeaders() {
        CSReporter.info('validating all the news tab  Header');
    await this.adminnews.waitForPageReady();
        expect.soft(this.adminnews.activeHeader.isVisible()).toBeTruthy();
         expect.soft(this.adminnews.newsContentHeader.isVisible()).toBeTruthy();
         expect.soft(this.adminnews.moduleHeader.isVisible()).toBeTruthy();
         expect.soft(this.adminnews.dateAddedHeader.isVisible()).toBeTruthy();
         expect.soft(this.adminnews.lastUpdatedHeader.isVisible()).toBeTruthy();
        CSReporter.pass('Validate All the table headers on News Tab successfull');
    }
     
     @CSBDDStepDef("Validate all the table headers on Help Content Tab")
    async validateHelpContentTabHeaders() {
        CSReporter.info('validating Help Content Tab Headers');
        await this.helpContent.helpContentTab.click();
        await this.helpContent.waitForPageReady();
        expect.soft(this.helpContent.activeHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpContent.displayHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpContent.typeHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpContent.titleHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpContent.dateAddedHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpContent.categoryHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpContent.lastUpdatedHeader.isVisible()).toBeTruthy();
        CSReporter.pass('Validate All the table headers on Help Content Tab successfull');
    }
        @CSBDDStepDef("Validate all the table headers on Help Documents Tab")
    async validateHelpDocumentsTabHeaders() {
        CSReporter.info('validating Help Documents Tab Headers');
        await this.helpDocuments.helpDocumentsTab.click();
        await this.helpDocuments.waitForPageReady();
        expect.soft(this.helpDocuments.activeHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpDocuments.fileNameHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpDocuments.addedByHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpDocuments.dateAddedHeader.isVisible()).toBeTruthy();
        CSReporter.pass('Validate All the table headers on Help Documents Tab successfull');
    }
     @CSBDDStepDef("Validate the table headers on Reports Tab")
    async validateReportsTabHeaders() {
        CSReporter.info('validating Reports Tab Headers');
        await this.reportsPage.reportsTab.click();
        await this.reportsPage.waitForPageReady();
       expect.soft(this.reportsPage.reportsHeader.isVisible()).toBeTruthy();
        CSReporter.pass('Validate the table headers on Reports Tab successfull');
    }
    

}
