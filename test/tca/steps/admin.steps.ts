import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCAAdminNews } from "../pages/adminModule/TCA_AdminNews";
import { TCAModuleNavigation } from "../pages/TCA_ModuleNavigation";
import { expect } from "@playwright/test";
import { TCAAdminHelpContent } from "../pages/adminModule/TCAAdminHelpContent";
import { TCAAdminHelpDocuments } from "../pages/adminModule/TCA_AdminHelpDocuments";
import { TCAAdminReports } from "../pages/adminModule/TCA_AdminReports";


@StepDefinitions
export class AdminSteps{
   
    @Page("tca-adminnews")
     adminnews!: TCAAdminNews;

    @Page("tca-admin")
    admin!: TCAModuleNavigation;

     @Page("tca-help-content")
      helpContent!: TCAAdminHelpContent;

      @Page("tca-help-documents")
      helpDocuments!: TCAAdminHelpDocuments;

      @Page("tca-admin-reports")
      reportsPage!: TCAAdminReports;

    @CSBDDStepDef("click on Admin Module")
    async clickInAdminModule() {
        CSReporter.info('clicking on Admin Module');
        this.adminnews = await this.admin.clickAdminButton();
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

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Home Page is displayed with correct user specific elements');
    }

      @CSBDDStepDef("click on Help Content Tab")
    async clickInHelpContent() {
        CSReporter.info('clicking on Help Content Tab');
        await this.helpContent.helpContentTab.click();
        await this.helpContent.waitForPageReady();
        CSReporter.pass('Clicked on Help Content Tab');
    }
     
     @CSBDDStepDef("Validate all the table headers on Help Content Tab")
    async validateHelpContentTabHeaders() {
        CSReporter.info('validating Help Content Tab Headers');
        expect.soft(this.helpContent.activeHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpContent.displayHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpContent.typeHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpContent.titleHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpContent.dateAddedHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpContent.categoryHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpContent.lastUpdatedHeader.isVisible()).toBeTruthy();
        CSReporter.pass('Validate All the table headers on Help Content Tab successfull');

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Home Page is displayed with correct user specific elements');
    }

    @CSBDDStepDef("click on Help Documents Tab")
    async clickInHelpDocuments() {
        CSReporter.info('clicking on Help Documents Tab');
        await this.helpDocuments.helpDocumentsTab.click();
        await this.helpDocuments.waitForPageReady();
        CSReporter.pass('Clicked on Help Documents Tab');
    }

        @CSBDDStepDef("Validate all the table headers on Help Documents Tab")
    async validateHelpDocumentsTabHeaders() {
        CSReporter.info('validating Help Documents Tab Headers');
        expect.soft(this.helpDocuments.activeHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpDocuments.fileNameHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpDocuments.addedByHeader.isVisible()).toBeTruthy();
        expect.soft(this.helpDocuments.dateAddedHeader.isVisible()).toBeTruthy();
        CSReporter.pass('Validate All the table headers on Help Documents Tab successfull');

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Home Page is displayed with correct user specific elements');
    }


      @CSBDDStepDef("click on Reports Tab")
    async clickInReports() {
        CSReporter.info('clicking on Reports Tab');
        await this.reportsPage.reportsTab.click();
        await this.reportsPage.waitForPageReady();
        CSReporter.pass('Clicked on Reports Tab');
    }
     @CSBDDStepDef("Validate the table headers on Reports Tab")
    async validateReportsTabHeaders() {
        CSReporter.info('validating Reports Tab Headers');
       expect.soft(this.reportsPage.reportsHeader.isVisible()).toBeTruthy();
        CSReporter.pass('Validate the table headers on Reports Tab successfull');

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Report Tab is displayed with correct user specific elements');
    }

   
}
