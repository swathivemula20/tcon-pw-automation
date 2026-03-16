import { CSBDDStepDef, CSPage, CSWebElement, Page, StepDefinitions, CSBasePage } from "@computershare.cct/cs-playwright-test-framework";
import { expect } from "@playwright/test";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCAAdminNews } from "../pages/adminModule/TCA_AdminNews";
import { TCAModuleNavigation } from "../pages/TCA_ModuleNavigation";
import { TCAAdminHelpContent } from "../pages/adminModule/TCAAdminHelpContent";
import { TCAAdminHelpDocuments } from "../pages/adminModule/TCA_AdminHelpDocuments";
import { TCAAdminReports } from "../pages/adminModule/TCA_AdminReports";
import { faker } from "@faker-js/faker";  
import { text } from "stream/consumers";

@StepDefinitions
export class AdminSteps{

  
   
    @Page("tca-adminnews")
    private readonly adminnews!: TCAAdminNews;

    @Page("tca-module-navigation")
    admin!: TCAModuleNavigation;

     @Page("tca-help-content")
      helpContent!: TCAAdminHelpContent;

      @Page("tca-help-documents")
      helpDocuments!: TCAAdminHelpDocuments;

      @Page("tca-admin-reports")
      reportsPage!: TCAAdminReports;

      paragraph = faker.word.words(2);
      sentence = faker.word.words(2);

    @CSBDDStepDef("click on Admin Module")
        async clickAdminButton() {
        CSReporter.info('clicking on Admin Module');
        await this.admin.clickAdminButton();
        await this.admin.waitForPageReady();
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
     @CSBDDStepDef("User navigates to admin news tab and click on Add news")
       async clickOnAddNews() {
       CSReporter.info('clicking on Admin News Tab');
       await this.adminnews.clickAddNewsButton();
       await this.adminnews.waitForPageReady();
       CSReporter.pass('Clicked on Add News Button');
    }

    @CSBDDStepDef("Validate the table headers on Reports Tab")
       async validateReportsTabHeaders() {
       CSReporter.info('validating Reports Tab Headers');
       expect.soft(this.reportsPage.reportsHeader.isVisible()).toBeTruthy();
       CSReporter.pass('Validate the table headers on Reports Tab successfull');
       expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
       CSReporter.pass('Report Tab is displayed with correct user specific elements');
    }

     @CSBDDStepDef("User enters News Headline and Description in Add News screen")
        async enterNewsDetails() {
        CSReporter.info('Entering News Headline and Description');
        await this.adminnews.newsHeadlineInput.fill(this.sentence);
        await this.adminnews.newsDescription.fill(this.paragraph);
        await this.adminnews.frenchNewsHeadline.fill(this.sentence);
        await this.adminnews.frenchNewsDescription.fill(this.paragraph);
        await this.adminnews.activeStatusButton.click();
        CSReporter.pass('News Headline and Description entered successfully');
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Report Tab is displayed with correct user specific elements');
    }

    @CSBDDStepDef("User adds news for {string}")
        async addNewsForApplicationAccess(ApplicationAccess: string) {
        await this.adminnews.selectApplicationAccessForNews(ApplicationAccess);
        CSReporter.pass('Application Access selected successfully');
    }

    @CSBDDStepDef("User clicks on save button to save the added news")
        async clickOnSaveNews() {
        CSReporter.info('Clicking on Save Button to save the added news');
        await this.adminnews.saveButton.click();
        await this.adminnews.waitForPageReady();
        CSReporter.pass('Clicked on Save News Button');
    }

    @CSBDDStepDef("Validate the News Headline and Description in News tab")
        async validateNewsDetails() {
        CSReporter.info('Validating News Headline and Description');
        expect.soft(this.adminnews.verifyNewSentenceExists(this.sentence)).toBeTruthy();
        expect.soft(this.adminnews.verifyNewParagraphExists(this.paragraph)).toBeTruthy();
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('News Headline and Description are visible');
    }
    @CSBDDStepDef("User update News status")
        async updateNewsStatus() {
        CSReporter.info('Updating News Status');
        await this.adminnews.newsStatusToggle.click();
        await this.adminnews.menuButton.click();
        expect(this.adminnews.deleteButton.isVisible()).toBeTruthy();
        CSReporter.pass('News Status updated successfully');
    }

    @CSBDDStepDef("User Delete News status")
        async deleteNewsStatus() {
        CSReporter.info('Deleting News Status');
        await this.adminnews.deleteButton.click();
        expect(this.adminnews.deleteConfirmationModal.isVisible()).toBeTruthy();
        await this.adminnews.confirmButton.click();
        await this.adminnews.waitForPageReady();
        CSReporter.pass('News Status deleted successfully');
    }

    @CSBDDStepDef("User navigates to admin help content tab and click on Add help content")
        async clickOnAddHelpContent() {
        CSReporter.info('clicking on Help Content Tab');
        await this.helpContent.helpContentTab.click();
        await this.helpContent.waitForPageReady();
        CSReporter.pass('Clicked on Help Content Tab');
        await this.helpContent.clickAddHelpContentButton();
        await this.helpContent.waitForPageReady();
}


    @CSBDDStepDef("User adds help content for {string}, {string} and Authentication Type")
        async addHelpContentForText(category: string, type: string) {
        CSReporter.info('Adding Help Content Details');
        await this.helpContent.categoryDropdown.click();
        await this.helpContent.categoryOption(category);
        await this.helpContent.typeDropdown.click();
        await this.helpContent.typeOption(type);
        await this.helpContent.postAuth.click({ force: true });
        await this.helpContent.nextButton.click({ force: true });
        CSReporter.pass('Help Content Details added successfully');
         expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Help Content is added with correct details');
        }
    

    @CSBDDStepDef("User enters Content Title and Description in Add Help content screen")
    async enterContentTitleAndDescription() {
        CSReporter.info('Entering Help Content Title and Description');
        await this.helpContent.englishTitleInput.fill(this.sentence);
        await this.helpContent.englishContentInput.fill(this.paragraph);
        await this.helpContent.nextButton.click();
        await this.helpContent.frenchTitleInput.fill(this.sentence);
        await this.helpContent.frenchContentInput.fill(this.paragraph);
        CSReporter.pass('Help Content Title and Description entered successfully');
         expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Help Content Title and Description are entered with correct details');
        }

    @CSBDDStepDef("User clicks on save button to save the added help content")
    async clickSaveButton() {
        CSReporter.info('Clicking Save Button');
        await this.helpContent.saveButton.click();
        await this.helpContent.waitForPageReady();
        CSReporter.pass('Help Content saved successfully');
    }
    @CSBDDStepDef("Validate the Help Content Title and Description in Help Content tab")
        async validateTheHelpContent() {
        CSReporter.info('Validating Help Content');
        await this.helpContent.helpStatusToggle.click();
        await this.helpContent.waitForPageReady();
        expect.soft(this.helpContent.verifyHelpContentSentenceExists(this.sentence)).toBeTruthy();
        expect.soft(this.helpContent.verifyHelpContentParagraphExists(this.paragraph)).toBeTruthy();
        await this.helpContent.waitForPageReady(); // Wait for 2 seconds to ensure the status is updated
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');   
        CSReporter.pass('Help Content validated successfully');

    }

     @CSBDDStepDef("User enters Content Title and Description in Add Help content screen for Document type")
    async enterContentTitleAndDescriptionForDocument() {
        CSReporter.info('Entering Help Content Title and Description for Document type');
        await this.helpContent.englishTitleInput.fill(this.sentence);
        //await this.helpContent.englishDocumentSelect.selectOption({ label: 'sample.pdf' });
        await this.helpContent.englishDocumentSelect.click();
        await this.helpContent.selectDocument();
        await this.helpContent.nextButton.click();
        await this.helpContent.frenchTitleInput.fill(this.sentence);
        await this.helpContent.frenchDocumentSelect.click();
        await this.helpContent.selectDocument();
        //await this.helpContent.frenchDocumentSelect.selectOption({ label: 'sample.pdf' });
        CSReporter.pass('Help Content Title and Description entered successfully');
         expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Help Content Title and Description are entered with correct details');
        }

    @CSBDDStepDef("User update Help Content status")
        async updateHelpContentStatus() {
        CSReporter.info('Updating Help Content Status');
        await this.helpContent.helpStatusToggle.click();
        await this.helpContent.menuHelpContentButton.click();
        expect(this.helpContent.deleteButtonOnHelpContent.isVisible()).toBeTruthy();
        CSReporter.pass('Help Content Status updated successfully');
    }

    @CSBDDStepDef("User Delete Help Content status")
        async deleteHelpContentStatus() {
        CSReporter.info('Deleting Help Content Status');
        await this.helpContent.deleteButtonOnHelpContent.click();
        expect(this.helpContent.deleteHelpContentModal.isVisible()).toBeTruthy();
        await this.helpContent.confirmButtonInHelpContent.click();
        await this.helpContent.waitForPageReady();
         expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Help Content Status deleted successfully');
    }

     @CSBDDStepDef("User enters Content Title and Description in Add Help content screen for Link type")
    async enterContentTitleAndDescriptionForLink() {
        CSReporter.info('Entering Help Content Title and Description for Link type');
        await this.helpContent.englishTitleInput.fill(this.sentence);
        await this.helpContent.englishLinkInput.fill(faker.internet.url());
        await this.helpContent.nextButton.click();
        await this.helpContent.frenchTitleInput.fill(this.sentence);
        await this.helpContent.frenchLinkInput.fill(faker.internet.url());
        CSReporter.pass('Help Content Title and Description entered successfully');
         expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Help Content Title and Description are entered with correct details');
        }


  

}



   

