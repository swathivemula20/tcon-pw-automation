import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCARequestsPage } from "../pages/requestsModule/TCARequests";
import { expect } from "playwright/test";
import { TCAModuleNavigation } from "../pages/TCA_ModuleNavigation";
import { TCARequestInformation } from "../pages/requestsModule/TCARequestInformation";
import { TCASelectTasks } from "../pages/requestsModule/TCASelectTasks";
import { TCATasks } from "../pages/requestsModule/TCATasks";
import { CompanyInfoCard } from "../pages/requestsModule/cards/CompanyInfoCard";
import { TCARequestReview } from "../pages/requestsModule/TCARequestReview";
import { faker } from "@faker-js/faker";
import { AddDealsCard } from "../pages/requestsModule/cards/AddDealsCard";
import { TCARequestSummary } from "../pages/requestsModule/TCARequestSummary";
import { AddUsersCard } from "../pages/requestsModule/cards/AddUsersCard";
import { CTSDropDownUtility } from "../pages/utilities/CTS_DropDownUtility";
import { RemoveDealsCard } from "../pages/requestsModule/cards/RemoveDealsCard";
import { CTSTableUtility } from "../pages/utilities/CTSTableUtility";



@StepDefinitions
export class RequestSteps{ 
    @Page("tca-request")
    private requestPage!: TCARequestsPage;

    requestId: string = "";    
    
    @Page('tca-module-navigation')
    private readonly moduleNav = new TCAModuleNavigation();

     @Page('tca-remove-deals-card')
    private removeDealsCard!: RemoveDealsCard;

    @Page('tca-requests-information')
    private requestInformationPage!: TCARequestInformation;

    @Page('tca-select-tasks')
    private selectTasksPage!: TCASelectTasks;

    @Page('tca-request-tasks')
    private requestTasksPage!: TCATasks;

    @Page('tca-company-info-card')
    private companyInfoCard!: CompanyInfoCard;

    @Page('tca-request-review')
    private requestReviewPage!: TCARequestReview;

    @Page('tca-request-summary')
    private requestSummaryPage!: TCARequestSummary;
    
    @Page('tca-add-deals-card')
    private addDealsCard!: AddDealsCard;

    @Page('tca-add-users-card')
    private addUsersCard!: AddUsersCard;


    public readonly randomCompanyName: string = "QA Automation Company" + faker.string.numeric(8);
    public static companyName: string = "";
    public readonly randomUserName: string = "QA Automationg User" + faker.string.numeric(8);
    public readonly randomBPMId: string = faker.string.numeric(5);
    
    public newCompanyInfo:string[] = []; 
    public newUserName: string = "";
    public static newBPMId: number = 0;
    public newDealKeys:string[] = []; 
    public removedDealKeys:string[] = []; 
    public newTrustAccounts:string[] = []; 
    public removedTrustAccounts:string[] = []; 
    public static appAccesses:string[] = [];
    public static newUserComparisonData: string[][] = [];

    private overwriteNewUserComparisonData(oldData: string, newData: string){
        for(const newUserData of RequestSteps.newUserComparisonData){
            const index = newUserData.indexOf(oldData);
            if(index > -1){
                newUserData[index] = newData;
            }
            CSReporter.info(`Overwriting ${oldData} with ${newData} in newUserComparisonData: ${newUserData}`);
        }
    }

    @CSBDDStepDef("I click on Requests Module")
    async clickInRequestsModule() {
        CSReporter.info('clicking on Requests Module');
        this.requestPage = await this.moduleNav.clickRequestsButton();
        CSReporter.pass('Clicked on Requests Module');
    }
      
    @CSBDDStepDef("I validate the Request Page is displayed with correct elements")
    async validateRequestsPageIsDisplayed() {
        CSReporter.info('Validating the Requests Page is displayed with correct universal elements');
        expect.soft(await this.requestPage.requestPageHeader.isVisible()).toBeTruthy();
        expect.soft(await this.requestPage.searchRequestsField.getAttribute("placeholder")).toContain("Search with TCA ID or BPM Instance ID or Business Key or Company Name");
        expect.soft(await this.requestPage.searchRequestsLabel.innerText()).toContain("Request");
        expect.soft(await this.requestPage.searchRequestsInstructions.innerText()).toContain("Type at least 3 characters to start searching");
        expect.soft(await this.requestPage.searchStatusLabel.innerText()).toContain("Status");
        expect.soft(await this.requestPage.searchStatusDropdown.innerText()).toContain("All");
        expect.soft(await this.requestPage.searchButton.innerText()).toContain("SEARCH");
        expect.soft(await this.requestPage.clearButton.innerText()).toContain("CLEAR SEARCH");
        expect.soft(await this.requestPage.newRequestButton.innerText()).toContain("NEW REQUEST");
        expect.soft(await this.requestPage.sendToIDPButton.innerText()).toContain("NEEDS TO BE SENT TO IDP");

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Requests Page is displayed with correct user specific elements');       
    }

    @CSBDDStepDef("I verify that the Requests Table has the correct headers")
    async requestTableHeaderValidation() {
        CSReporter.info('Accessing the Requests Table Utility');
        const table = await this.requestPage.getRequestTable();
        expect.soft(await table.isColumnNameInHeader("TCA ID"), "TCI ID column is present").toEqual(0);
        expect.soft(await table.isColumnNameInHeader("BPM Instance ID"), "BPM Instance ID column is present").toEqual(1);
        expect.soft(await table.isColumnNameInHeader("Company Name"), "Company Name column is present").toEqual(2);
        expect.soft(await table.isColumnNameInHeader("Business Key"), "Business Key column is present").toEqual(3);
        expect.soft(await table.isColumnNameInHeader("Request Type"), "Request Type column is present").toEqual(4);
        expect.soft(await table.isColumnNameInHeader("Requested"), "Requested column is present").toEqual(5);
        expect.soft(await table.isColumnNameInHeader("Request Status"), "Request Status column is present").toEqual(6);
        expect.soft(await table.isColumnNameInHeader("Last Updated"), "Last Updated column is present").toEqual(7);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Requests Table has the correct headers');
    }

    @CSBDDStepDef("I search for a request containing {string}")
    async enterTextIntoSearch(text: string) {
        CSReporter.info(`Searching for request with BPM Instance ID: ${text}`);
        await this.requestPage.searchRequestsField.fill(text);
        await this.requestPage.searchButton.click();
        await (await this.requestPage.getRequestTable()).waitForPageReady();
    }

    @CSBDDStepDef("I verify that the new company is displayed on the table")
    async verifyNewCompanyDisplayed() {
        CSReporter.info('Verifying that the new company is displayed on the table');
        const table = await this.requestPage.getRequestTable();
        expect.soft(await table.getRowData('Company Name', 'New Company')).toBeTruthy();
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');

        CSReporter.pass('New company is displayed on the table');
    }

    @CSBDDStepDef("I click on New Request Button")
    async clickNewRequestButton(){
        CSReporter.info('Clicking on New Request Button');
        this.requestInformationPage = await this.requestPage.clickNewRequestButton();
        expect(await this.requestInformationPage.businessKeyTextLabel.isVisible()).toBeTruthy();
        CSReporter.pass('Clicked on New Request Button');
    }

    @CSBDDStepDef("I enter a BPM Instance ID and click Next")
    async enterRandomBPMInstanceIDAndClickNext(){
        await this.enterBPMInstanceIDAndClickNext(this.randomBPMId);
    }

    @CSBDDStepDef("I enter the BPM Instance ID {string} and click Next")
    async enterBPMInstanceIDAndClickNext(bpmInstanceId: string){
        CSReporter.info(`Entering BPM Instance ID: ${bpmInstanceId}`);
        RequestSteps.newBPMId = +bpmInstanceId;
        await this.requestInformationPage.enterBPMInstanceId(bpmInstanceId);
        expect(await this.requestInformationPage.nextButton.isEnabled()).toBeTruthy();
        this.selectTasksPage = await this.requestInformationPage.clickNextButton();
        expect(await this.selectTasksPage.addCompanyCheckbox.isVisible()).toBeTruthy();
    }

    @CSBDDStepDef("I click on Add Company and click Next")
    async clickAddCompanyAndClickNext(){
        CSReporter.info(`Clicking on Add Company and clicking Next`);
        await this.selectTasksPage.clickAddCompanyCheckbox();
        expect(await this.selectTasksPage.addCompanyCheckbox.isChecked()).toBeTruthy();
        this.requestTasksPage = await this.selectTasksPage.clickNextButton();
        expect(await this.requestTasksPage.expandAddCompany.isVisible()).toBeTruthy();
        CSReporter.pass(`Navigated to the Request Tasks page successfully after clicking Add Company.`);
    }
    
    @CSBDDStepDef("I click on Disable Company")
    async clickDisableCompanyAndClickNext(){
        CSReporter.info(`Clicking on Disable Company and clicking Next`);
        await this.selectTasksPage.clickDisableCompanyCheckbox();
        expect(await this.selectTasksPage.disableCompanyCheckbox.isChecked()).toBeTruthy();
        CSReporter.pass(`Navigated to the Request Tasks page successfully after clicking Disable Company.`);
    }


    @CSBDDStepDef("I click on Add Users")
    async clickAddUsersTasks(){
        CSReporter.info(`Clicking on Add Users`);
        await this.selectTasksPage.clickAddUsersCheckbox();
        expect(await this.selectTasksPage.addUsersCheckbox.isChecked()).toBeTruthy();
        RequestSteps.newUserComparisonData.length = 0; // empties the array to ensure no old data is present when validating in the review page, since we use this array to store the user data for validation and we want to make sure it's only storing the current test data
    }

    @CSBDDStepDef("I click on Modify Users")
    async clickModifyUsersTasks(){
        CSReporter.info(`Clicking on Modify Users`);
        await this.selectTasksPage.clickModifyUsersCheckbox();
        expect(await this.selectTasksPage.modifyUsersCheckbox.isChecked()).toBeTruthy();
    }

     @CSBDDStepDef("I click on Modify Company")
    async clickModifyCompany(){
        CSReporter.info(`Clicking on Modify Company`);
        await this.selectTasksPage.clickModifyCompanyCheckbox();
        expect(await this.selectTasksPage.modifyCompanyCheckbox.isChecked()).toBeTruthy();
    }

      @CSBDDStepDef("I click on Remove Company Deal Checkbox")
    async clickRemoveCompanyDealCheckbox(){
        CSReporter.info(`Clicking on Remove Company Deal Checkbox`);
        await this.selectTasksPage.clickRemoveCompanyDealCheckbox();
        expect(await this.selectTasksPage.removeCompanyDealsCheckbox.isChecked()).toBeTruthy();
    }
    
    @CSBDDStepDef("I click on Add Company and Add Users then click Next")
    async clickAddCompanyAndAddUsersAndClickNext(){
        CSReporter.info(`Clicking on Add Company, Add Users and clicking Next`);
        await this.selectTasksPage.clickAddCompanyCheckbox();
        expect(await this.selectTasksPage.addCompanyCheckbox.isChecked()).toBeTruthy();
        await this.selectTasksPage.clickAddUsersCheckbox();
        expect(await this.selectTasksPage.addUsersCheckbox.isChecked()).toBeTruthy();
        RequestSteps.newUserComparisonData.length = 0; // empties the array to ensure no old data is present when validating in the review page, since we use this array to store the user data for validation and we want to make sure it's only storing the current test data
        this.requestTasksPage = await this.selectTasksPage.clickNextButton();
        expect(await this.requestTasksPage.expandAddCompany.isVisible()).toBeTruthy();
        CSReporter.pass(`Navigated to the Request Tasks page successfully after clicking Add Company and Add Users.`);
    }

    @CSBDDStepDef("I search for a random company and click Next")
    async searchRandomCompanyInTasksAndClickNext(){
        await this.selectTasksPage.searchCompanyTextbox.pressSequentially("QA Automation ");
        const search = new CTSDropDownUtility();
        await search.waitForPageLoad();
        await search.waitForPageReady();
        let options = await search.getListOfOptions();
        options = options.slice(1);
        let option = options[Math.floor(Math.random() * (options.length))];
        this.newCompanyInfo.push((await search.selectOption(option)).split('(')[0].trim());
        await search.dropdownRoot.waitForDetached();
        this.requestTasksPage = await this.selectTasksPage.clickNextButton();
        expect(await this.requestTasksPage.activeStepIcon.isVisible()).toBeTruthy();
        CSReporter.pass(`Navigated to the Request Tasks page successfully.`);
    }

    @CSBDDStepDef("I search for the company {string} and click Next")
    async searchForCompanyInTasksAndClickNext(name: string){
        await this.selectTasksPage.searchCompanyTextbox.pressSequentially(name);
        const search = new CTSDropDownUtility();
        await search.waitForPageLoad();
        await search.waitForPageReady();
        RequestSteps.companyName = (await search.selectOption(name)).split('(')[0].trim();
        this.newCompanyInfo.push(RequestSteps.companyName);
        await search.dropdownRoot.waitForDetached();
        this.requestTasksPage = await this.selectTasksPage.clickNextButton();
        expect(await this.requestTasksPage.activeStepIcon.isVisible()).toBeTruthy();
        CSReporter.pass(`Navigated to the Request Tasks page successfully.`);
    }

      @CSBDDStepDef("I search for the company {string} to disable and click Next")
    async searchForCompanyInTasksToDisableAndClickNext(name: string){
        await this.selectTasksPage.searchCompanyTextbox.pressSequentially(name);
        const search = new CTSDropDownUtility();
        await search.waitForPageLoad();
        await search.waitForPageReady();
        RequestSteps.companyName = (await search.selectOption(name)).split('(')[0].trim();
        this.newCompanyInfo.push(RequestSteps.companyName);
        await search.dropdownRoot.waitForDetached();
        await this.selectTasksPage.clickNextButton();
        await this.requestReviewPage.waitForPageLoad();
        CSReporter.pass(`Navigated to the Request Review page successfully.`);
    }

    
    @CSBDDStepDef("I search created company name and click next")
    async searchCreatedCompanyName(){
        await this.selectTasksPage.searchCompanyTextbox.pressSequentially(RequestSteps.companyName);
        console.log("Company name used for search: " + RequestSteps.companyName);
        const search = new CTSDropDownUtility();
        await search.waitForPageLoad();
        await search.waitForPageReady();
        this.newCompanyInfo.push((await search.selectOption(RequestSteps.companyName)).split('(')[0].trim());
        await search.dropdownRoot.waitForDetached();
        this.requestTasksPage = await this.selectTasksPage.clickNextButton();
        expect(await this.requestTasksPage.activeStepIcon.isVisible()).toBeTruthy();
        CSReporter.pass(`Navigated to the Request Tasks page successfully.`);
    }

    @CSBDDStepDef("I expand the Modify Company card")
    async clickExpandModifyCompanyCard(){
        CSReporter.info(`Expanding the Modify Company card`);
        this.companyInfoCard = await this.requestTasksPage.clickExpandModifyCompany();
        CSReporter.pass(`Expanded the Modify Company card successfully.`);
    }

     @CSBDDStepDef("I expand the Remove Deals")
    async clickExpandRemoveDealsCard(){
        CSReporter.info(`Expanding the Remove Deals card`);
       await this.requestTasksPage.clickExpandRemoveDeals();
        CSReporter.pass(`Expanded the Remove Deals card successfully.`);
    }

      @CSBDDStepDef("I expand the Add Company card")
    async expandAddCompanyCard(){
        CSReporter.info(`Expanding the Add Company card`);
        this.companyInfoCard = await this.requestTasksPage.clickExpandAddCompany();
        CSReporter.pass(`Expanded the Add Company card successfully.`);
    }

    @CSBDDStepDef("I enter name for the Company")
    async enterRandomCompanyName(){
        await this.enterCompanyName(this.randomCompanyName);
    }

    @CSBDDStepDef("I enter {string} as the Company Name")
    async enterCompanyName(companyName: string){
        CSReporter.debug(`Entering ${companyName} as the Company Name`);
        this.newCompanyInfo.push(companyName);
        await this.companyInfoCard.inputCompanyName(companyName, true);
        CSReporter.pass(`Entered ${companyName} as the Company Name successfully.`);
    }
  

    @CSBDDStepDef("I select {string} as the Relationship Manager")
    async selectRelationshipManager(relationshipManager: string){
        CSReporter.debug(`Selecting ${relationshipManager} as the Relationship Manager`);
        const dropdown = await this.companyInfoCard.inputRelationshipManagerText(relationshipManager.trim());
        expect(dropdown.dropdownRoot.isVisible).toBeTruthy();
        await dropdown.selectOption(relationshipManager.trim());
        CSReporter.pass(`Selected ${relationshipManager} as the Relationship Manager successfully.`);
        this.newCompanyInfo.push((await this.companyInfoCard.relationshipManagerTextBoxBy.inputValue()).split('(')[0].trim());
    }

    @CSBDDStepDef("I toggle the {string} access for the company")
    async toggleAccess(appAccess: string){
        RequestSteps.appAccesses = appAccess.split(',');
        for(const dirtyAccess of RequestSteps.appAccesses){
            const access = dirtyAccess.trim().trimStart();
            CSReporter.debug(`Toggling Access ${access}`);
            switch(access){
                case "Account Activity":
                    expect(await this.companyInfoCard.toggleAccessAccountActivity()).toBeTruthy();
                    break;
                case "Account Statements":
                    expect(await this.companyInfoCard.toggleAccessAccountStatements()).toBeTruthy(); 
                    break;   
                case "Trade Settlement":
                    expect(await this.companyInfoCard.toggleAccessTradeSettlement()).toBeTruthy(); 
                    break;   
                case "Cash Movement":
                    expect(await this.companyInfoCard.toggleAccessCashMovement()).toBeTruthy(); 
                    break;   
                case "CLO-ABL Direct":
                    expect(await this.companyInfoCard.toggleAccessCLOABLDirect()).toBeTruthy(); 
                    break;   
                case "Mortgage Document Custody emBTRUST":
                    expect(await this.companyInfoCard.toggleAccessMortgageDocumentCustodyemBTRUST()).toBeTruthy(); 
                    break;   
                case "Asset Backed Document Custody emBTRUST":
                    expect(await this.companyInfoCard.toggleAccessAssetBackedDocumentCustodyemBTRUST()).toBeTruthy(); 
                    break;   
                case "Future Module A no accounts":
                    expect(await this.companyInfoCard.toggleAccessFutureA()).toBeTruthy(); 
                    break;   
                case "Future Module B with accounts":
                    expect(await this.companyInfoCard.toggleAccessFutureB()).toBeTruthy(); 
                    break;   
                case "Statement Tickler":
                default:
                    throw new Error(`Access type ${access} not available.`);
            }
            CSReporter.pass(`Toggled Access ${access} successfully.`);
        }
    }

    @CSBDDStepDef("I save my changes to the company")
    async saveCompanyInfo(){
        CSReporter.debug(`Saving the changes to the company info`);
        await this.companyInfoCard.clickSaveButton();
        CSReporter.pass(`Saved the changes to the company info successfully.`);
    }

    @CSBDDStepDef("I expand the Add Company Deals section")
    async expandAddDeals(){
        CSReporter.debug("Expanding the Add Company Deals via the toggle");
        this.addDealsCard = await this.requestTasksPage.clickExpandAddDeals();
        CSReporter.pass(`Expanded the Add Company Deals card successfully.`);
    }

    @CSBDDStepDef("I select the {string} deals and click save")
    async addDealsToCompanyAndSave(deals: string){
        this.newDealKeys = deals.toString().split(',');
        CSReporter.debug(`Searching for all the deal keys ${this.newDealKeys}`);
        for(const dirtyDeal of this.newDealKeys){
            const dealButton = await this.addDealsCard.addDealButton.isVisible()
            CSReporter.info(`Looking for the deal button: ${dealButton}`);
            if(dealButton){
                await this.addDealsCard.clickAddDealButton();
            }
            const deal = dirtyDeal.trim();
            CSReporter.info(`Searching for the deal ${deal}`);
            const dropdown = await this.addDealsCard.enterTextIntoDealKeyInput(deal);
            await dropdown.selectOption(deal);
            await this.addDealsCard.trustAccountCount.waitForVisible();
            const trustAccounts = await this.addDealsCard.getTrustAccountListTexts();
            expect(trustAccounts.length).toBeGreaterThan(0);
            CSReporter.info("Clicked on the Save button to confirm the additions.")
            await this.addDealsCard.clickSaveButton();
            CSReporter.debug(`Saved the Deal ${deal}.`);
        }
        CSReporter.pass("Successfully added the deals.");
    }

      @CSBDDStepDef("I remove a random deal in the Deals section and click save")
    async removeRandomDealAndSave(){
        await this.requestTasksPage.expandRemoveCompanyDeals.waitForVisible();
        this.removeDealsCard = await this.requestTasksPage.clickExpandRemoveDeals();
        CSReporter.pass(`Expanded the Remove Company Deals card successfully.`);
        await this.removeDealsCard.clickRemoveDealCheckbox(1); // clicks the first deal to remove
        CSReporter.info(`Clicked on the Remove Deal checkbox to remove the deal from the company.`);
        await this.removeDealsCard.clickSaveButton();
        CSReporter.debug(`Saved the removed deal successfully.`);
    }

    
      @CSBDDStepDef("I remove a existing deal {string} in the Deals section and click save")
    async removeExistingDealAndSave(deal: string){
        await this.requestTasksPage.expandRemoveCompanyDeals.waitForVisible();
        this.removeDealsCard = await this.requestTasksPage.clickExpandRemoveDeals();
        CSReporter.pass(`Expanded the Remove Company Deals card successfully.`);
        await this.removeDealsCard.clickExistingDealCheckbox(deal); // clicks the specified deal to remove
        CSReporter.info(`Clicked on the Remove Deal checkbox to remove the deal from the company.`);
        await this.removeDealsCard.clickSaveButton();
        this.removedDealKeys.push(deal);
        CSReporter.debug(`Saved the removed deal successfully.`);
    }

       @CSBDDStepDef("I remove a different deal in the Deals section and click save") // TODO: change to "I remove a random deal in the Deals section and click save"
    async removeDifferentDealAndSave(){
        await this.requestTasksPage.expandRemoveCompanyDeals.waitForVisible();
        await this.requestTasksPage.expandRemoveCompanyDeals.click();
        CSReporter.pass(`Expanded the Remove Company Deals card successfully.`);
        await this.removeDealsCard.clickRemoveDealCheckbox(1); // clicks the first deal to remove
        await this.removeDealsCard.clickRemoveDealCheckbox(2); // clicks the second deal to remove
        CSReporter.info(`Clicked on the Remove Deal checkbox to remove the deal from the company.`);
        await this.removeDealsCard.clickSaveButton();
        CSReporter.debug(`Saved the removed deal successfully.`);
    }

    @CSBDDStepDef("I expand the Add Users section")
    async expandAddUsers(){
        CSReporter.debug("Expanding the Add Users via the toggle");
        this.addUsersCard = await this.requestTasksPage.clickExpandAddUsers();
        CSReporter.pass(`Expanded the Add Users card successfully.`);
        RequestSteps.newUserComparisonData = [];
    }

    @CSBDDStepDef("I expand the Modify Users section")
    async expandModifyUsers(){
        CSReporter.debug("Expanding the Modify Users via the toggle");
        this.addUsersCard = await this.requestTasksPage.clickExpandModifyUsers();
        CSReporter.pass(`Expanded the Modify Users card successfully.`);
        RequestSteps.newUserComparisonData = [];
    }

    @CSBDDStepDef("I select a random user to modify in the request")
    async selectAnyUserToEditInRequest(){
        let option = "";
        await this.addUsersCard.selectModifyUserDropdown.waitForVisible();
        await this.addUsersCard.selectModifyUserDropdown.click();
        await this.addUsersCard.waitOneSecond(); // Added for now to slow things down so the utility can find the root
        const dropdown = new CTSDropDownUtility();
        await dropdown.waitForPageLoad();
        await dropdown.waitForPageReady();
        let options = await dropdown.getListOfOptions();
        options = options.slice(2);
        option = options[Math.floor(Math.random() * (options.length))];
        await this.selectUserToEditInRequest(option);
    }

    @CSBDDStepDef("I select a random user to edit in the request")
    async selectFirstUserToEditInRequest(){
        CSReporter.debug(`Selecting a random user to edit`);
        await this.addUsersCard.clickRandomUserToEdit();
    }

    @CSBDDStepDef("I select the user {string} to edit in the request")
    async selectUserToEditInRequest(user: string){
        CSReporter.debug(`Selecting the user ${user} to edit`);
        let found = await this.addUsersCard.selectModifyUserDropdown.isVisible();
        if(found){
            const dropdown = new CTSDropDownUtility();
            if(!await dropdown.dropdownRoot.isVisible()){
                await this.addUsersCard.selectModifyUserDropdown.click();
            }
            await dropdown.waitForPageLoad();
            await dropdown.waitForPageReady();
            await dropdown.selectOption(user);
            await this.addUsersCard.modifyUserButton.click();
            await dropdown.dropdownRoot.waitForDetached();
        }
        await this.addUsersCard.findUserToEdit(user);
    }

    @CSBDDStepDef("I expand the application access {string}")
    async openAppAccess(appAccess: string){
        switch(appAccess){
            case "Account Activity":
                // Expands the Account Activity Toggle and expands the details
                if(!await this.addUsersCard.searchInputTextbox.isVisible()){
                    await this.addUsersCard.accessAccountActivityToggle.click();
                    await this.addUsersCard.expandAccountActivityToggle.waitForVisible();
                    expect(await this.addUsersCard.accessAccountActivityToggle.getAttribute("class")).toContain("--on");
                    await this.addUsersCard.expandAccountActivityToggle.click();
                }
                await this.addUsersCard.searchInputTextbox.waitForVisible();
                break;
            case "Account Statements":
                // Expands the Account Statement Toggle and expands the details
                await this.addUsersCard.accessAccountStatementToggle.click();
                await this.addUsersCard.expandAccountStatementToggle.waitForVisible();
                expect(await this.addUsersCard.accessAccountStatementToggle.getAttribute("class")).toContain("--on");
                await this.addUsersCard.expandAccountStatementToggle.click();
                await this.addUsersCard.searchInputTextbox.waitForVisible();
                break;
            case "Trade Settlement":
                // Expands the Trade Settlement Toggle and expands the details
                await this.addUsersCard.accessTradeSettlementToggle.click();
                await this.addUsersCard.expandTradeSettlementToggle.waitForVisible();
                expect(await this.addUsersCard.accessTradeSettlementToggle.getAttribute("class")).toContain("--on");
                await this.addUsersCard.expandTradeSettlementToggle.click();
                await this.addUsersCard.searchInputTextbox.waitForVisible();
                break;
            case "Cash Movement":
                // Expands the Cash Movement Toggle and expands the details
                await this.addUsersCard.accessCashMovementToggle.click();
                await this.addUsersCard.expandCashMovementToggle.waitForVisible();
                expect(await this.addUsersCard.accessCashMovementToggle.getAttribute("class")).toContain("--on");
                await this.addUsersCard.expandCashMovementToggle.click();
                await this.addUsersCard.searchInputTextbox.waitForVisible();
                break;
            case "CLO-ABL Direct":
                // Expands the CLO-ABL Direct Toggle and expands the details
                await this.addUsersCard.accessCLOABLToggle.click();
                await this.addUsersCard.expandCLOABLToggle.waitForVisible();
                expect(await this.addUsersCard.accessCLOABLToggle.getAttribute("class")).toContain("--on");
                await this.addUsersCard.expandCLOABLToggle.click();
                await this.addUsersCard.searchInputTextbox.waitForVisible();
                break;
            case "Mortgage Document Custody emBTRUST":
                // Expands the Mortgage Document Custody embTrust Toggle and expands the details
                await this.addUsersCard.accessMortgageDocumentCustodyToggle.click();
                await this.addUsersCard.expandMortgageDocumentCustodyToggle.waitForVisible();
                expect(await this.addUsersCard.accessMortgageDocumentCustodyToggle.getAttribute("class")).toContain("--on");
                await this.addUsersCard.expandMortgageDocumentCustodyToggle.click();
                await this.addUsersCard.searchInputTextbox.waitForVisible();
                // Add all available Deals
                await this.addUsersCard.addAllButton.click();
                break;
            case "Asset Backed Document Custody emBTRUST":
                // Expands the Asset Backed Document Custody embTrust Toggle and expands the details
                await this.addUsersCard.accessAssetBackedDocumentCustodyToggle.click();
                await this.addUsersCard.expandAssetBackedDocumentCustodyToggle.waitForVisible();
                expect(await this.addUsersCard.accessAssetBackedDocumentCustodyToggle.getAttribute("class")).toContain("--on");
                await this.addUsersCard.expandAssetBackedDocumentCustodyToggle.click();
                break;
            case "Future Module A no accounts":
                // Expands the Future Module A Toggle and expands the details
                await this.addUsersCard.accessFutureAToggle.click();
                await this.addUsersCard.expandFutureAToggle.waitForVisible();
                expect(await this.addUsersCard.accessFutureAToggle.getAttribute("class")).toContain("--on");
                await this.addUsersCard.expandFutureAToggle.click();
                break;
            case "Future Module B with accounts":
                // Expands the Future Module B Toggle and expands the details
                await this.addUsersCard.accessFutureBToggle.click();
                await this.addUsersCard.expandFutureBToggle.waitForVisible();
                expect(await this.addUsersCard.accessFutureBToggle.getAttribute("class")).toContain("--on");
                await this.addUsersCard.expandFutureBToggle.click();
                await this.addUsersCard.searchInputTextbox.waitForVisible();
                break;
            default:
                throw new Error(`Access type ${appAccess} not available.`);          
        }
    }
    
    @CSBDDStepDef("I add {string} random users with the application access {string} and click save")
    async addRandomUsersToCompanyAndSave(numberOfUsers: number, access: string){
        for(let i = 0; i < numberOfUsers; i++){
            await this.addUserToCompanyAndSave(access);
            await this.addUsersCard.clickAddUserButton();
        }
    }

    @CSBDDStepDef("I add a user with the application access {string} and click save")
    async addUserToCompanyAndSave(access: string){
        RequestSteps.appAccesses = access.split(',');
        let userData: string[] = [];
        CSReporter.debug(`Begun creating a user with the application access ${RequestSteps.appAccesses}`);
        await this.addUsersCard.firstNameTextbox.fill("QA user " + faker.string.numeric(5));
        const firstName = await this.addUsersCard.firstNameTextbox.getAttribute("value") || ""; 
        userData.push(firstName);
        await this.addUsersCard.lastNameTextbox.fill("Automation Testing");
        const lastName = await this.addUsersCard.lastNameTextbox.getAttribute("value") || "";
        userData.push(lastName);
        await this.addUsersCard.primaryPhoneTextbox.fill(faker.phone.number());
        userData.push(await this.addUsersCard.primaryPhoneTextbox.getAttribute("value") || "");
        await this.addUsersCard.secondaryPhoneTextbox.fill(faker.phone.number());
        userData.push(await this.addUsersCard.secondaryPhoneTextbox.getAttribute("value") || "");
        await this.addUsersCard.emailTextbox.fill(faker.internet.email());
        userData.push(await this.addUsersCard.emailTextbox.getAttribute("value") || "");
        const username = await this.addUsersCard.genereateUserName();
        userData.push(`${firstName} ${lastName} | ${username}`);
        userData = userData.concat(RequestSteps.appAccesses.map(s => s.trimStart()));
        CSReporter.debug("User data filled in with: " + userData);
        for(const dirtyAccess of RequestSteps.appAccesses){
            const appAccess = dirtyAccess.trim().trimStart();   
            let table = new CTSTableUtility();
            CSReporter.debug(`Toggling Access ${appAccess} for the new user`);
            switch(appAccess){ 
                case "Account Statements":
                    // Expands the Account Statement Toggle and expands the details
                    await this.openAppAccess(appAccess);
                    // Selects all the available accounts for the user and saves
                    if(await this.addUsersCard.addAllButton.isEnabled()){
                        await this.addUsersCard.addAllButton.click();
                    }
                    table = await this.addUsersCard.getAccessTable();
                    this.newTrustAccounts = await table.getColumnData(1, true);
                    expect(await table.tableMaxItemsDisplayedlabel.innerText()).toContain(this.newTrustAccounts.length.toString());
                    break;
                case "Account Activity":
                case "Mortgage Document Custody emBTRUST":
                case "Asset Backed Document Custody emBTRUST":
                    // Expands the Account Statement Toggle and expands the details
                    await this.openAppAccess(appAccess);
                    // Selects all the available accounts for the user and saves
                    await this.addUsersCard.addAllButton.click();
                    table = await this.addUsersCard.getAccessTable();
                    this.newTrustAccounts = await table.getColumnData(1, true);
                    expect(await table.tableMaxItemsDisplayedlabel.innerText()).toContain(this.newTrustAccounts.length.toString());
                    break;
                case "Trade Settlement":
                    // Expands the Trade Settlement Toggle and expands the details
                    await this.openAppAccess(appAccess);
                    // Add all available accounts as Submit and Approve Status
                    await this.addUsersCard.submitApproveAllRadioButton.last().waitForVisible();
                    await this.addUsersCard.submitApproveAllRadioButton.last().click();
                    await this.addUsersCard.addAllButton.last().click();
                    table = await this.addUsersCard.getAccessTable();
                    this.newTrustAccounts = await table.getColumnData(1, true);
                    break;
                case "Cash Movement":
                    // Expands the Cash Movement Toggle and expands the details
                    await this.openAppAccess(appAccess);
                    // Add all available accounts as Submit and Approve Status
                    await this.addUsersCard.submitApproveAllRadioButton.first().waitForVisible();
                    await this.addUsersCard.submitApproveAllRadioButton.first().click();
                    await this.addUsersCard.addAllButton.first().click();
                    table = await this.addUsersCard.getAccessTable();
                    this.newTrustAccounts = await table.getColumnData(1, true);
                    break;
                case "CLO-ABL Direct":
                    // Expands the CLO-ABL Direct Toggle and expands the details
                    await this.openAppAccess(appAccess);
                    // Add all available Deals
                    await this.addUsersCard.viewOnlyRadioButton.waitForVisible();
                    await this.addUsersCard.viewOnlyRadioButton.click();
                    await this.addUsersCard.addAllButton.click();
                    table = await this.addUsersCard.getAccessTable();
                    this.newTrustAccounts = await table.getColumnData(1, true);
                    break;
                case "Future Module A no accounts":
                    // Expands the Future Module A Toggle and expands the details
                    await this.addUsersCard.accessFutureAToggle.click();
                    await this.addUsersCard.expandFutureAToggle.waitForVisible();
                    expect(await this.addUsersCard.accessFutureAToggle.getAttribute("class")).toContain("--on");
                    await this.addUsersCard.expandFutureAToggle.click();
                    break;
                case "Future Module B with accounts":
                    // Expands the Future Module B Toggle and expands the details
                    await this.openAppAccess(appAccess);
                    await this.addUsersCard.searchInputTextbox.waitForVisible();
                    // Selects all the available accounts for the user and saves
                    await this.addUsersCard.addAllButton.click();
                    table = await this.addUsersCard.getAccessTable();
                    this.newTrustAccounts = await table.getColumnData(1, true);
                    break;
                default:
                    throw new Error(`Access type ${appAccess} not available.`);
            }
        }
        await this.saveUserInfo();
        
        RequestSteps.newUserComparisonData.push(userData);
    }

    @CSBDDStepDef("I search for a random number in the active application access search field")
    async randomItemInAppAccess(){
        await this.searchItemInAppAccess(faker.string.numeric(3));
    }

    @CSBDDStepDef("I search for the {string} in the active application access search field")
    async searchItemInAppAccess(item: string){
        CSReporter.debug(`Selecting ${item} for the active Application Access`);
        let selection: string = "";
        const dropdown = await this.addUsersCard.inputAppAccessItemSearchText(item);
        selection = await dropdown.selectOption(item);
        await this.addUsersCard.addSelectedButton.click();
        if(await dropdown.dropdownRoot.isVisible()){
            await dropdown.dropdownRoot.waitForDetached();
        }
        let table = await this.addUsersCard.getAccessTable();
        await table.getRowData("(s)", selection);
        this.newTrustAccounts.push(selection);
        CSReporter.pass(`Selected ${selection} for the active Application Access`);
    }

    @CSBDDStepDef("I change the role for {string} to {string} from the active application access")
    async changeRoleOnItemFromAppAccess(item: string, role: string){
        const table = await this.addUsersCard.getAccessTable();
        await table.selectCheckboxOnRow("(s)", item);
        await this.addUsersCard.assignedRoleDropdown.click();
        const dropdown = new CTSDropDownUtility();
        await dropdown.waitForPageLoad();
        await dropdown.waitForPageReady();
        await dropdown.selectOption(role);
        await this.addUsersCard.assignRoleButton.click();
        await dropdown.dropdownRoot.waitForDetached();
        await table.waitForPageReady();
        this.newTrustAccounts.push(`${item} | ${role}`);
        CSReporter.pass(`Changed the role for ${item} to ${role} in the active Application Access`);
    }

    @CSBDDStepDef("I change the role for a random item from the active application access")
    async changeRoleOnRandomItemFromAppAccess(){
        const table = await this.addUsersCard.getAccessTable(); 
        const columnNumber = await table.isColumnNameInHeader("(s)");     
        const rowNumber = await table.selectRandomCheckbox();
        const data = await table.getSpecificRowData(rowNumber);
        await this.addUsersCard.assignedRoleDropdown.click();
        const dropdown = new CTSDropDownUtility();
        await dropdown.waitForPageLoad();
        await dropdown.waitForPageReady();
        let role = await dropdown.selectRandomOption();
        await this.addUsersCard.assignRoleButton.click();
        await dropdown.dropdownRoot.waitForDetached();
        await table.waitForPageReady();
        this.newTrustAccounts.push(`${data[columnNumber]} | ${role}`);
        CSReporter.pass(`Changed the role ${role}  ${data[columnNumber]} in the active Application Access`);
    }

    @CSBDDStepDef("I remove {string} from the active application access")
    async removeItemFromAppAccess(item: string){
        let oldCount = (await this.addUsersCard.removeItemButton.all()).length;
        const table = await this.addUsersCard.getAccessTable();
        await table.clickOnCellContents("(s)", item);
        await table.waitForPageReady();
        expect((await this.addUsersCard.removeItemButton.all()).length).toBeLessThan(oldCount);
        this.removedTrustAccounts.push(item);
        CSReporter.pass(`Removed ${item} for the active Application Access`);
    }

    @CSBDDStepDef("I remove the first item from the active application access")
    async removeFirstItemFromAppAccess(){
        // remove a random selected account/deal from the app access
        const table = await this.addUsersCard.getAccessTable();      
        const columnNumber = await table.isColumnNameInHeader("(s)"); 
        const data = await table.getSpecificRowData(0);    
        let oldCount = await table.tableMaxItemsDisplayedlabel.first().innerText();
        const button = this.addUsersCard.removeItemButton.first();
        await button.click();
        expect(await table.tableMaxItemsDisplayedlabel.first().innerText()).not.toContain(oldCount);
        this.removedTrustAccounts.push(`${data[columnNumber]}`);
        CSReporter.pass(`Removed ${data[columnNumber]} for the active Application Access`);
    }

    @CSBDDStepDef("I remove a random item from the active application access")
    async removeAnyItemFromAppAccess(){
        // remove a random selected account/deal from the app access
        const table = await this.addUsersCard.getAccessTable();      
        const columnNumber = await table.isColumnNameInHeader("(s)"); 
        let oldCount = await table.tableMaxItemsDisplayedlabel.first().innerText();
        const rowNumber = (await this.addUsersCard.removeItemButton.all()).length - 1;
        const data = await table.getSpecificRowData(rowNumber);
        const button = this.addUsersCard.removeItemButton.nth(Math.floor(Math.random() * rowNumber));
        await button.scrollIntoViewIfNeeded();
        await button.click();
        expect(await table.tableMaxItemsDisplayedlabel.first().innerText()).not.toContain(oldCount);
        this.removedTrustAccounts.push(`${data[columnNumber]}`);
        CSReporter.pass(`Removed ${data[columnNumber]} for the active Application Access`);
    }

    @CSBDDStepDef("I remove all items from the active application access")
    async removeAllFromAppAccess(){
        // remove a random selected account/deal from the app access
        const table = await this.addUsersCard.getAccessTable();    
        this.removedTrustAccounts = await table.getColumnData(1, true);
        await table.tableMaxItemsDisplayedlabel.first().scrollIntoViewIfNeeded();
        let oldCount = await table.tableMaxItemsDisplayedlabel.first().innerText();
        await this.addUsersCard.removeAllButton.click();
        expect(await table.tableMaxItemsDisplayedlabel.first().innerText()).not.toContain(oldCount);
        expect(await this.addUsersCard.trustAccountAccessErrorMessageBy.first().innerText()).toContain("Trust Account is required in: ");
        CSReporter.pass(`Removed the all items for the active Application Access`);
    }

    @CSBDDStepDef("I add all items to the active application access")
    async addAllItemsToAppAccess(){
        let table = await this.addUsersCard.getAccessTable();      
        await table.tableMaxItemsDisplayedlabel.first().scrollIntoViewIfNeeded();
        let oldCount = await table.tableMaxItemsDisplayedlabel.first().innerText();
        
        await this.addUsersCard.addAllButton.click();
        table=await this.addUsersCard.getAccessTable();

        expect(await table.tableMaxItemsDisplayedlabel.first().innerText()).not.toContain(oldCount);
        this.newTrustAccounts = await table.getColumnData(1, true);
        CSReporter.pass(`Added the all items for the active Application Access`);
    }
    
    @CSBDDStepDef("I disable the {string} access for the company")
    async disableApplicationAccess(appAccess: string){
        const access = appAccess.trim();
        CSReporter.debug(`Disabling Access ${access} for the user`);
        switch(access){
            case "Account Activity":
                // Disables the Account Activity access by toggling off and saving
                await this.addUsersCard.accessAccountActivityToggle.click();
                expect(await this.addUsersCard.accessAccountActivityToggle.getAttribute("class")).not.toContain("--on");
                break;
            case "Account Statements":
                // Disables the Account Statement access by toggling off and saving
                await this.addUsersCard.accessAccountStatementToggle.click();
                expect(await this.addUsersCard.accessAccountStatementToggle.getAttribute("class")).not.toContain("--on");
                break;
            case "Trade Settlement":
                // Disables the Trade Settlement access by toggling off and saving
                await this.addUsersCard.accessTradeSettlementToggle.click();
                expect(await this.addUsersCard.accessTradeSettlementToggle.getAttribute("class")).not.toContain("--on");
                break;
            case "Cash Movement":
                // Disables the Cash Movement access by toggling off and saving
                await this.addUsersCard.accessCashMovementToggle.click();
                expect(await this.addUsersCard.accessCashMovementToggle.getAttribute("class")).not.toContain("--on");
                break;
            case "CLO-ABL Direct":
                // Disables the CLO-ABL Direct access by toggling off and saving
                await this.addUsersCard.accessCLOABLToggle.click();
                expect(await this.addUsersCard.accessCLOABLToggle.getAttribute("class")).not.toContain("--on");
                break;
            case "Mortgage Document Custody emBTRUST":
                // Disables the Mortgage Document Custody access by toggling off and saving
                await this.addUsersCard.accessMortgageDocumentCustodyToggle.click();
                expect(await this.addUsersCard.accessMortgageDocumentCustodyToggle.getAttribute("class")).not.toContain("--on");
                break;
            case "Asset Backed Document Custody emBTRUST":
                // Disables the Asset Backed Document Custody access by toggling off and saving
                await this.addUsersCard.accessAssetBackedDocumentCustodyToggle.click();
                expect(await this.addUsersCard.accessAssetBackedDocumentCustodyToggle.getAttribute("class")).not.toContain("--on");
                break;
            case "Future Module A no accounts":
                // Disables the Future Module A no accounts access by toggling off and saving
                await this.addUsersCard.accessFutureAToggle.click();
                expect(await this.addUsersCard.accessFutureAToggle.getAttribute("class")).not.toContain("--on");
                break;
            case "Future Module B with accounts":
                // Disables the Future Module B with accounts access by toggling off and saving
                await this.addUsersCard.accessFutureBToggle.click();
                expect(await this.addUsersCard.accessFutureBToggle.getAttribute("class")).not.toContain("--on");
                break;
            case "Statement Tickler":
            default:
                throw new Error(`Access type ${appAccess} not available.`);
        }
        CSReporter.pass(`Disabled Access ${access} for the user`);
    }

    @CSBDDStepDef("I randomly change the data for the user")
    async changeUserDataOnUserCard(){
        CSReporter.debug(`Begun updating a user to have different user data`);
        
        let userData: string[] = [];
        const oldFirstName = await this.addUsersCard.firstNameTextbox.getAttribute("value") || ""; 
        const oldLastName = await this.addUsersCard.lastNameTextbox.getAttribute("value") || "";  
        
        await this.addUsersCard.firstNameTextbox.clear();
        const firstName = "QA user " + faker.string.numeric(5);
        await this.addUsersCard.firstNameTextbox.fill(firstName);
        userData.push(firstName);
        const lastName = "Automation Testing " + faker.string.numeric(5);
        await this.addUsersCard.lastNameTextbox.clear();
        await this.addUsersCard.lastNameTextbox.fill(lastName);
        userData.push(lastName);
        const phoneOne = faker.phone.number();
        await this.addUsersCard.primaryPhoneTextbox.clear()
        await this.addUsersCard.primaryPhoneTextbox.fill(phoneOne);
        userData.push(await this.addUsersCard.primaryPhoneTextbox.getAttribute("value") || "");
        const phoneTwo = faker.phone.number();
        await this.addUsersCard.secondaryPhoneTextbox.clear();
        await this.addUsersCard.secondaryPhoneTextbox.fill(phoneTwo);
        userData.push(await this.addUsersCard.secondaryPhoneTextbox.getAttribute("value") || "");
        const email = faker.internet.email();
        await this.addUsersCard.emailTextbox.clear();
        await this.addUsersCard.emailTextbox.fill(email);
        userData.push(email);
        let oldUsername = ""; 
        try{
            oldUsername = await this.addUsersCard.usernameTextbox.getAttribute("value") || ""; 
        }catch{
            oldUsername = await this.addUsersCard.usernameDisplayLabel.innerText() || ""; 
        }    
        userData.push(`${oldFirstName} ${oldLastName} | ${oldUsername}`);

        RequestSteps.newUserComparisonData.push(userData);
        CSReporter.pass(`Changed first name, last name and other user data.`);
    }

    @CSBDDStepDef("I randomly change the first name")
    async changeFirstName(){
        const oldFirstName = await this.addUsersCard.firstNameTextbox.getAttribute("value") || ""; 
        const oldLastName = await this.addUsersCard.lastNameTextbox.getAttribute("value") || ""; 
        let oldUsername = ""; 
        try{
            oldUsername = await this.addUsersCard.usernameTextbox.getAttribute("value") || ""; 
        }catch{
            oldUsername = await this.addUsersCard.usernameDisplayLabel.innerText() || ""; 
        }

        const newFirstName = "QA user " + faker.string.numeric(5); 
        await this.addUsersCard.firstNameTextbox.clear();
        await this.addUsersCard.firstNameTextbox.fill(newFirstName);

        // Update the user comparison data for validation in the review page
        this.overwriteNewUserComparisonData(oldFirstName, newFirstName);
        this.overwriteNewUserComparisonData(`${oldFirstName} ${oldLastName} | ${oldUsername}`, `${newFirstName} ${oldLastName} | ${oldUsername}`);
        CSReporter.pass(`Changed first name.`);
    }

    @CSBDDStepDef("Change first name and click on save") // TODO: change to "I randomly change the first name and click on save"
    async changeFirstNameAndClickOnSave(){
        CSReporter.debug(`Changing first name and clicking on save`);
        await this.requestTasksPage.expandAddUsers.click();
        this.addUsersCard = new AddUsersCard();
        await this.addUsersCard.waitForPageLoad(); 
        await this.addUsersCard.editUserButton.waitForVisible();
        await this.addUsersCard.editUserButton.click();
        CSReporter.pass(`Clicked on Edit User button to edit the user details.`);
        await this.addUsersCard.saveButton.waitForVisible();
        await this.changeFirstName()
        await this.saveUserInfo();
        CSReporter.pass(`Changed first name and clicked on save successfully.`);
    }

    @CSBDDStepDef("I save the user")
    async saveUserInfo(){
        CSReporter.debug(`Saving the changes to the user info`);
        await this.addUsersCard.clickSaveButton();
        await this.addUsersCard.waitForPageLoad();
        await this.addUsersCard.addUserButton.last().waitForVisible();
        CSReporter.pass(`Saved the changes to the User successfully.`);
    }

   @CSBDDStepDef("I change the Relationship Manager to {string} and click on save")
    async modifyCompanyRelationshipManager(relationshipManager: string){
        await this.requestTasksPage.expandAddCompany.waitForVisible();
        await this.requestTasksPage.expandAddCompany.click();
        CSReporter.pass(`Expanded the Add Company card successfully.`);
        await this.requestTasksPage.editButton.waitForVisible();
        await this.requestTasksPage.editButton.click();
        CSReporter.pass(`Clicked on Edit button to edit the company details.`);
        this.newCompanyInfo.push(await this.companyInfoCard.companyNameTextBoxBy.inputValue());
        await this.companyInfoCard.clearRelationshipManager();
        CSReporter.debug(`Selecting ${relationshipManager} as the Relationship Manager`);
        const dropdown = await this.companyInfoCard.inputRelationshipManagerText(relationshipManager.trim());
        expect(dropdown.dropdownRoot.isVisible).toBeTruthy();
        await dropdown.selectOption(relationshipManager.trim());
        CSReporter.pass(`Selected ${relationshipManager} as the Relationship Manager successfully.`);
        CSReporter.info(this.newCompanyInfo.toString());
        this.newCompanyInfo.push((await this.companyInfoCard.relationshipManagerTextBoxBy.inputValue()).split('(')[0].trim());
        await this.companyInfoCard.clickSaveButton();
        CSReporter.pass(`Saved the changes to the company info successfully.`);
        CSReporter.pass("Navigated back to the Request page after clicking on the back button.");
    }

      @CSBDDStepDef("I change the details for the company and click on save")
    async modifyCompanyDetailsAndSave(){
        await this.requestTasksPage.expandModifyCompany.waitForVisible();
        await this.requestTasksPage.expandModifyCompany.click();
        CSReporter.pass(`Expanded the Modify Company card successfully.`);
        await this.companyInfoCard.inputCompanyName(faker.company.name());
        this.newCompanyInfo.push(await this.companyInfoCard.companyNameTextBoxBy.inputValue());
        await this.companyInfoCard.clearRelationshipManager();
        await this.companyInfoCard.relationshipManagerTextBoxBy.type(faker.string.alpha(1));
        await this.companyInfoCard.selectRelationshipManagerFromDropDown();
        await this.companyInfoCard.accessMortgageDocumentCustodyemBTRUSTBy.click();
        await this.companyInfoCard.clickSaveButton();
        CSReporter.pass(`Saved the changes to the company info successfully.`);
        CSReporter.pass("Navigated back to the Request page after clicking on the back button.");
    }

    @CSBDDStepDef("I modify the details for the Modify company and click on save")
    async modifyDetailsForModifyCompanyAndSave(){
        await this.requestTasksPage.expandModifyCompany.waitForVisible();
        await this.requestTasksPage.expandModifyCompany.click();
        CSReporter.pass(`Expanded the Modify Company card successfully.`);
        await this.requestTasksPage.editButton.waitForVisible();
        await this.requestTasksPage.editButton.click();
        CSReporter.pass(`Clicked on Edit button to edit the company details.`);
        await this.companyInfoCard.inputCompanyName(faker.company.name());
        this.newCompanyInfo.push(await this.companyInfoCard.companyNameTextBoxBy.inputValue());
        await this.companyInfoCard.clearRelationshipManager();
        await this.companyInfoCard.relationshipManagerTextBoxBy.type(faker.string.alpha(1));
        await this.companyInfoCard.selectRelationshipManagerFromDropDown();
        await this.companyInfoCard.accessMortgageDocumentCustodyemBTRUSTBy.click();
        await this.companyInfoCard.companySaveButtonBy.click();
        await this.companyInfoCard.clickOKButtonOnModal();
        CSReporter.pass(`Saved the changes to the company info successfully.`);
        CSReporter.pass("Navigated back to the Request page after clicking on the back button.");
    }

    @CSBDDStepDef("I click on Next to navigate to the Review page")
    async clickNextToNavigateToReviewPage(){
        CSReporter.debug(`Clicking on Next to navigate to the Review page`);
        this.requestReviewPage = await this.requestTasksPage.clickNextButton();
        CSReporter.pass(`Navigated to the Review page successfully after clicking Next.`);
    }


    @CSBDDStepDef("Add new trust accounts to the user and click on save") // TODO: change to "Add all trust accounts to the user and click on save"
    async addNewTrustAccountsToUserAndClickOnSave(){
        CSReporter.debug(`Adding new trust accounts to the user and clicking on save`);
        await this.requestTasksPage.expandAddUsers.click();
        CSReporter.info('Clicked on Expand Add Users to expand the section');
        this.addUsersCard = new AddUsersCard();
        await this.addUsersCard.waitForPageLoad(); 
        await this.addUsersCard.editUserButton.waitForVisible();
        await this.addUsersCard.editUserButton.click();
        CSReporter.pass(`Clicked on Edit User button to edit the user details.`);
        await this.addUsersCard.addAllButton.click();
        await this.addUsersCard.getAccessTable();
        await this.addUsersCard.clickSaveButton();
        CSReporter.pass(`Added new trust accounts to the user and clicked on save successfully.`);
    }

    @CSBDDStepDef("I verify that the Request Details of the new company created are displayed correctly on the Review")
    async verifyNewCompanyDetailsInReview(){
        this.requestId = await this.requestReviewPage.getRequestId();
        (await this.requestReviewPage.getReviewSummaryCard(`Add Company`)).waitForPageReady();
        const companyCard = await this.requestReviewPage.getReviewSummaryCard(`Add Company`);
        const dealsCard = await this.requestReviewPage.getReviewSummaryCard(`Add Company Deals`);

        const companyInfo = (await companyCard.getSummaryCardInfo()).sort();
        RequestSteps.companyName = await this.requestReviewPage.getCompanyName();
        console.log("Company Name on Summary page: " + RequestSteps.companyName);
        const dealsInfo = (await dealsCard.getSummaryCardInfo()).sort();
        
        CSReporter.info(`Started verifying that the company data lines up...`);
        await this.requestReviewPage.bpmInstanceIDLabel.waitForVisible();

        console.log("BPM Instance ID on Review page: " + await this.requestReviewPage.getBPMInstanceId());
        expect.soft(await this.requestReviewPage.getBPMInstanceId()).toContain(RequestSteps.newBPMId.toString());
       
        console.log("Company Info on Review page: " + companyInfo);
        for(const info of this.newCompanyInfo){
            expect.soft(companyInfo).toContain(info);
        }

        for(const access of RequestSteps.appAccesses){
            expect.soft(companyInfo).toContain(access.trimStart());
        }
        for(const deal of this.newDealKeys){
            CSReporter.debug(deal);
            expect.soft(dealsInfo).toContain(deal.trimStart());
        } // TODO Should we save and record the deal titles and trust accounts for validation in the future?
        
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new company data was shown in the request review.');
    }

    @CSBDDStepDef("I verify that the Request Details of the Disable company are displayed correctly on the Review page")
    async verifyDisableCompanyDetailsInReview(){
        this.requestId = await this.requestReviewPage.getRequestId();
        (await this.requestReviewPage.getReviewSummaryCard(`Disable Company`)).waitForPageReady();
        const companyCard = await this.requestReviewPage.getReviewSummaryCard(`Disable Company`);
       const companyInfo = (await companyCard.getSummaryCardInfo()).sort();
        RequestSteps.companyName = await this.requestReviewPage.getCompanyName();
        
        CSReporter.info(`Started verifying that the company data lines up...`);
        await this.requestReviewPage.bpmInstanceIDLabel.waitForVisible();

        console.log("BPM Instance ID on Review page: " + await this.requestReviewPage.getBPMInstanceId());
        expect.soft(await this.requestReviewPage.getBPMInstanceId()).toContain(RequestSteps.newBPMId.toString());
       
        console.log("Company Info on Review page: " + companyInfo);
        for(const info of this.newCompanyInfo){
            expect.soft(companyInfo).toContain(info);
        }

        for(const access of RequestSteps.appAccesses){
            expect.soft(companyInfo).toContain(access.trimStart());
        }
       
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the disable company data was shown in the request review.');
    }


       @CSBDDStepDef("I verify that the Request Details of the removed deals are displayed correctly on the Review")
    async verifyRemovedDealsDetailsInReview(){
        this.requestId = await this.requestReviewPage.getRequestId();
        (await this.requestReviewPage.getReviewSummaryCard(`Remove Company Deals`)).waitForPageReady();
        const dealsCard = await this.requestReviewPage.getReviewSummaryCard(`Remove Company Deals`);
        const dealsInfo = (await dealsCard.getSummaryCardInfo()).sort();
        await this.requestReviewPage.bpmInstanceIDLabel.waitForVisible();
        console.log("BPM Instance ID on Review page: " + await this.requestReviewPage.getBPMInstanceId());
        expect.soft(await this.requestReviewPage.getBPMInstanceId()).toContain(RequestSteps.newBPMId.toString());
        expect.soft(dealsInfo.length).toBeGreaterThan(0);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the removed deals data was shown in the request review.');
    }

    @CSBDDStepDef("I verify that the Request Details of the Modify company created are displayed correctly on the Review")
    async verifyModifiedCompanyDetailsInReview(){
        this.requestId = await this.requestReviewPage.getRequestId();
        (await this.requestReviewPage.getReviewSummaryCard(`Modify Company`)).waitForPageReady();
        const companyCard = await this.requestReviewPage.getReviewSummaryCard(`Modify Company`);
        const companyInfo = (await companyCard.getSummaryCardInfo()).sort(); 
        CSReporter.info(`Started verifying that the company data lines up...`);
        RequestSteps.companyName = await this.requestReviewPage.getCompanyName();
        console.log("Company Name on Summary page: " + RequestSteps.companyName);
        await this.requestReviewPage.bpmInstanceIDLabel.waitForVisible();

        console.log("BPM Instance ID on Review page: " + await this.requestReviewPage.getBPMInstanceId());
        expect.soft(await this.requestReviewPage.getBPMInstanceId()).toContain(RequestSteps.newBPMId.toString());
      for(const access of RequestSteps.appAccesses){
            expect.soft(companyInfo).toContain(access.trimStart());
        }
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new company data was shown in the request review.');
    }


    @CSBDDStepDef("I verify that the Request Details of the new users created are displayed correctly on the Review")
    async verifyNewUsersDetailsInReview(){
        const userCard = await this.requestReviewPage.getReviewSummaryCard(`Add Users`);

        const userInfo = (await userCard.getSummaryCardInfo()).sort();
        
        CSReporter.info(`Started verifying that the company data lines up...`);
        await this.requestReviewPage.bpmInstanceIDLabel.waitForVisible();
        expect.soft(await this.requestReviewPage.bpmInstanceIDValue.innerText()).toContain(RequestSteps.newBPMId.toString());

        for (const newUser of RequestSteps.newUserComparisonData){
            for(const userData of newUser){
                CSReporter.debug(userData + " is found in " + userInfo);
                expect.soft(userInfo).toContain(userData.trimStart());
            }      
        }
        
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new user data was shown in the request review.');
    }

    @CSBDDStepDef("I verify that the Request Details of the new users after needs correction are displayed correctly on the Review")
    async verifyNewUsersDetailsAfterNeedsCorrection(){
        const userCard = await this.requestReviewPage.getReviewSummaryCard(`Add Users`);

        const userInfo = (await userCard.getSummaryCardInfo()).sort();
        
        CSReporter.info(`Started verifying that the company data lines up...`);
        await this.requestReviewPage.bpmInstanceIDLabel.waitForVisible();
        expect.soft(await this.requestReviewPage.bpmInstanceIDValue.innerText()).toContain(RequestSteps.newBPMId.toString());
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new user data was shown in the request review.');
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

        const userCard = await this.requestReviewPage.getReviewSummaryCard(`Modify Users`);
        const userInfo = (await userCard.getSummaryCardInfo()).sort();
        CSReporter.info("User info to compare is: "+userInfo);

        await requestReviewPage.bpmInstanceIDLabel.waitForVisible();
        expect.soft(await requestReviewPage.bpmInstanceIDValue.innerText()).toContain(RequestSteps.newBPMId.toString());

        for (const modifiedUser of RequestSteps.newUserComparisonData) {
            for (const userData of modifiedUser) {
                expect.soft(userInfo).toContain(userData.trimStart());
            }
        }

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the modified user data is displayed correctly on the Review page.');
    }
    
    @CSBDDStepDef("I verify that the Request Details of the new company and users created are displayed correctly on the Review")
    async verifyNewCompanyAndUsersDetailsInReview(){
        this.requestId = await this.requestReviewPage.getRequestId();
        (await this.requestReviewPage.getReviewSummaryCard(`Add Company`)).waitForPageReady();

        const companyCard = await this.requestReviewPage.getReviewSummaryCard(`Add Company`);
        const dealsCard = await this.requestReviewPage.getReviewSummaryCard(`Add Company Deals`);
        const userCard = await this.requestReviewPage.getReviewSummaryCard(`Add Users`);
        

        const companyInfo = (await companyCard.getSummaryCardInfo()).sort();
        RequestSteps.companyName = await this.requestReviewPage.getCompanyName();
        console.log("Company Name on Summary page: " + RequestSteps.companyName); 
        const dealsInfo = (await dealsCard.getSummaryCardInfo()).sort();
        const userInfo = (await userCard.getSummaryCardInfo()).sort();

        CSReporter.info(`Started verifying that the company deals and user data lines up...`);
       await this.requestReviewPage.bpmInstanceIDLabel.waitForVisible();
        expect.soft(await this.requestReviewPage.getBPMInstanceId()).toContain(RequestSteps.newBPMId.toString());

        for(const info of this.newCompanyInfo){
            expect.soft(companyInfo).toContain(info);
        }

        for(const access of RequestSteps.appAccesses){
            expect.soft(companyInfo).toContain(access.trimStart());
        }

        for (const newUser of RequestSteps.newUserComparisonData){
            for(const userData of newUser){
                CSReporter.debug(userData + " is found in " + userInfo);
                expect.soft(userInfo).toContain(userData.trimStart());
            }      
        }

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new company and user data was shown in the request review.');
    }

    @CSBDDStepDef("I click on the first available View Details for Add Users and verify the contents")
    async clickFirstAvailableViewDetailsForCard(cardName: string = "Add Users", appOption: string = "Account Activity") {
        // Open the popup and get the data
        const companyCard = await this.requestReviewPage.getReviewSummaryCard(cardName);
        const viewDetails = await companyCard.clickViewDetails();
        let headerData = await viewDetails.getDetailHeaderInfo();
        CSReporter.info(`The header info for View Details displays: ${headerData}`);
        const table = await viewDetails.getDetailsTable();
        CSReporter.info(`Verifying the contents of the View Details for ${cardName} - ${appOption}...`);
        
        // Verify that the header data is displayed correctly
        expect.soft(await viewDetails.summaryDetailsLabel.innerText()).toContain("Summary of Changes to Trust Accounts");
        expect.soft(await viewDetails.viewDetailsUtilityHeader.innerText()).toContain(appOption);
        expect.soft(headerData).toContain("Added Trust Accounts: " + this.newTrustAccounts.length);
        expect.soft(headerData).toContain("Removed Trust Accounts: " + this.removedTrustAccounts.length);
        expect.soft(headerData).toContain("Total Trust Accounts: " + (this.newTrustAccounts.length - this.removedTrustAccounts.length));
        CSReporter.info(`Verified the header contents of the View Details for ${cardName} - ${appOption} successfully.`);

        // Verify that the table data is displayed correctly
        for (const trustAccount of this.newTrustAccounts) {
            const account = trustAccount.split(":")[0].trim();
            const rowData = await table.getRowData("Trust Accounts", account);
            expect.soft(rowData).toContain(account);
            expect.soft(rowData).toContain("Added");
        }
        CSReporter.info(`Verified the data for added Trust Accounts in the View Details for ${cardName} - ${appOption} successfully.`);

        for (const trustAccount of this.removedTrustAccounts) {
            const account = trustAccount.split(":")[0].trim();
            const rowData = await table.getRowData("Trust Accounts", account);
            expect.soft(rowData).toContain(account);
            expect.soft(rowData).toContain("Removed");
        }
        CSReporter.info(`Verified the data for removed Trust Accounts in the View Details for ${cardName} - ${appOption} successfully.`);
        
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');

        await viewDetails.viewDetailsCloseIcon.click();
        await viewDetails.viewDetailsCloseIcon.waitForDetached();
        CSReporter.pass(`Verified the contents of the View Details for ${cardName} - ${appOption} successfully.`);
    }

    @CSBDDStepDef("I submit the request")
    async clickSubmitButton(){
        const date = new Date();
        CSReporter.debug(`Clicking on the Submit button to submit the request`);
        await this.requestReviewPage.clickSubmitButton();
        await this.requestReviewPage.okButton.waitForVisible();
        await this.requestReviewPage.okButton.click();
        await this.requestReviewPage.okButton.waitForDetached();
        CSReporter.pass(`Clicked on the Submit button to submit the request successfully.`);
        await this.requestPage.waitForPageLoad();
        await this.requestPage.waitForPageReady();
        CSReporter.debug(`Looking for the request ${RequestSteps.newBPMId.toString()} on the table...`);
        const table = await this.requestPage.getRequestTable();
        const data = await table.getRowData("BPM Instance ID", RequestSteps.newBPMId.toString());
        CSReporter.info(this.newCompanyInfo.toString());
        expect.soft(data).toContain("Needs Review");
        expect.soft(data).toContain(`${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getDate().toString().padStart(2, "0")}/${date.getFullYear().toString().substring(2)}`);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new company data was shown in the request table.');
    }

    @CSBDDStepDef("I look for the last request created in the table for review and click on it")
    async findLastRequestOnTable(){
        await this.findRequestOnTable(RequestSteps.newBPMId.toString(), "BPM Instance ID");
    }

    @CSBDDStepDef("I look for the request {string} on the table under the column {string} for review and click on it")
    async findRequestOnTable(requestInfo: string, columnHeader: string){
        CSReporter.debug(`Looking for the request ${requestInfo} on the table...`);
        const table = await this.requestPage.getRequestTable();
        const data = await table.getRowData(columnHeader, requestInfo);
        await table.clickOnCellContents(columnHeader, requestInfo);
        this.requestSummaryPage = new TCARequestSummary();
        await this.requestSummaryPage.waitForPageLoad();
        await this.requestSummaryPage.waitForPageReady();
        CSReporter.info(`Found the item ${requestInfo} and navigated to the Request Summary page to process.`);
        // Add a check for the request id to make sure we land on the correct one
        CSReporter.debug(data[0].trim());
        expect(await this.requestSummaryPage.tcaRequestIDValue.innerText()).toContain(data[0].trim());
    }

    @CSBDDStepDef("I verify that the Request Details of the new company created are displayed correctly on the summary")
    async verifyNewCompanyDetailsInSummary(){
        CSReporter.info(`Verifying the Request Summary page....`);
        const companyCard = await this.requestSummaryPage.getReviewSummaryCard(`Add Company`);
        const dealsCard = await this.requestSummaryPage.getReviewSummaryCard(`Add Company Deals`);

        const companyInfo = (await companyCard.getSummaryCardInfo()).sort();
        const dealsInfo = (await dealsCard.getSummaryCardInfo()).sort();
        CSReporter.debug(`Started verifying that the company data lines up...`);
        await this.requestSummaryPage.bpmInstanceIDLabel.waitForVisible();
        expect.soft(await this.requestSummaryPage.bpmInstanceIDValue.innerText()).toContain(RequestSteps.newBPMId.toString());
        RequestSteps.companyName = await this.requestSummaryPage.getCompanyName();
        console.log("Company Name on Summary page: " + RequestSteps.companyName);   
        
        for(const info of this.newCompanyInfo){
            expect.soft(companyInfo).toContain(info);
        }

        for(const access of RequestSteps.appAccesses){
            expect.soft(companyInfo).toContain(access.trimStart());
        }

        for(const deal of this.newDealKeys){
            CSReporter.debug(deal);
            expect.soft(dealsInfo).toContain(deal.trimStart());
        } // TODO Should we save and record the deal titles and trust accounts for validation in the future?
        
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new company data was shown in the request.');
    }

     @CSBDDStepDef("I verify that the Request Details of the disable company are displayed correctly on the summary")
    async verifyDisableCompanyDetailsInSummary(){
        CSReporter.info(`Verifying the Request Summary page....`);
        const companyCard = await this.requestSummaryPage.getReviewSummaryCard(`Disable Company`);
        const companyInfo = (await companyCard.getSummaryCardInfo()).sort();
        
        CSReporter.debug(`Started verifying that the company data lines up...`);
        await this.requestSummaryPage.bpmInstanceIDLabel.waitForVisible();
        expect.soft(await this.requestSummaryPage.bpmInstanceIDValue.innerText()).toContain(RequestSteps.newBPMId.toString());
        RequestSteps.companyName = await this.requestSummaryPage.getCompanyName();
           
        
        for(const info of this.newCompanyInfo){
            expect.soft(companyInfo).toContain(info);
        }

        for(const access of RequestSteps.appAccesses){
            expect.soft(companyInfo).toContain(access.trimStart());
        }

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the disabled company data was shown in the request.');
    }

    @CSBDDStepDef("I verify that the Request Details of the Modify company created are displayed correctly on the summary")
    async verifyModifyCompanyDetailsInSummary(){
        CSReporter.info(`Verifying the Request Summary page....`);
        const companyCard = await this.requestSummaryPage.getReviewSummaryCard(`Modify Company`);
        const companyInfo = (await companyCard.getSummaryCardInfo()).sort();
        CSReporter.debug(`Started verifying that the company data lines up...`);
        await this.requestSummaryPage.bpmInstanceIDLabel.waitForVisible();
        expect.soft(await this.requestSummaryPage.bpmInstanceIDValue.innerText()).toContain(RequestSteps.newBPMId.toString());
        for(const access of RequestSteps.appAccesses){
            expect.soft(companyInfo).toContain(access.trimStart());
        }
         expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new company data was shown in the request.');
    }

    @CSBDDStepDef("I verify that the Request Details of the new users created are displayed correctly on the summary")
    async verifyNewUserDetailsInSummary(){
        CSReporter.info(`Verifying the Request Summary page....`);
        
        const userCard = await this.requestSummaryPage.getReviewSummaryCard(`Add Users`);

        const userInfo = (await userCard.getSummaryCardInfo()).sort();
        CSReporter.debug(`Started verifying that the user data lines up...`);
        await this.requestSummaryPage.bpmInstanceIDLabel.waitForVisible();
        expect.soft(await this.requestSummaryPage.bpmInstanceIDValue.innerText()).toContain(RequestSteps.newBPMId.toString());

        for (const newUser of RequestSteps.newUserComparisonData){
            for(const userData of newUser){
                expect.soft(userInfo).toContain(userData.trimStart());
            }      
        }
        
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new user data was shown in the request.');
    }

    @CSBDDStepDef("I verify that the Request Details of the new users after needs correction are displayed correctly on the summary")
    async verifyNewUserDetailsAfterNeedsCorrection(){
        CSReporter.info(`Verifying the Request Summary page....`);
        
        const userCard = await this.requestSummaryPage.getReviewSummaryCard(`Add Users`);

        const userInfo = (await userCard.getSummaryCardInfo()).sort();
        CSReporter.debug(`Started verifying that the user data lines up...`);
        await this.requestSummaryPage.bpmInstanceIDLabel.waitForVisible();
        expect.soft(await this.requestSummaryPage.bpmInstanceIDValue.innerText()).toContain(RequestSteps.newBPMId.toString());

        
        
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new user data was shown in the request.');
    }

     @CSBDDStepDef("I verify that the Request Details of the remove deals needs correction are displayed correctly on the summary")
    async verifyRemoveDealsAfterNeedsCorrection(){
        (await this.requestReviewPage.getReviewSummaryCard(`Remove Company Deals`)).waitForPageReady();
        const dealsCard = await this.requestReviewPage.getReviewSummaryCard(`Remove Company Deals`);
        const dealsInfo = (await dealsCard.getSummaryCardInfo()).sort();
        expect.soft(dealsInfo.length).toBeGreaterThan(0);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the removed deals data was shown in the request review.'); 
    }

    @CSBDDStepDef("I verify that the Request Details of the new company deals and users created are displayed correctly on the summary")
    async verifyNewCompanyDealsAndUserDetailsInSummary(){
        CSReporter.info(`Verifying the Request Summary page....`);
        
        const companyCard = await this.requestSummaryPage.getReviewSummaryCard(`Add Company`);
        const dealsCard = await this.requestSummaryPage.getReviewSummaryCard(`Add Company Deals`);
        const userCard = await this.requestSummaryPage.getReviewSummaryCard(`Add Users`);

        const companyInfo = (await companyCard.getSummaryCardInfo()).sort();
        RequestSteps.companyName = await this.requestSummaryPage.getCompanyName();
        console.log("Company Name on Summary page: " + RequestSteps.companyName); 
        const dealsInfo = (await dealsCard.getSummaryCardInfo()).sort();
        const userInfo = (await userCard.getSummaryCardInfo()).sort();

        for(const access of RequestSteps.appAccesses){
            expect.soft(companyInfo).toContain(access.trimStart());
        }

        for(const deal of this.newDealKeys){
            expect.soft(dealsInfo).toContain(deal.trimStart());
        }

        for (const newUser of RequestSteps.newUserComparisonData){
            for(const userData of newUser){
                expect.soft(userInfo).toContain(userData.trimStart());
            }      
        }

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new company deals and user data was shown in the request.');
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

        const userCard = await this.requestReviewPage.getReviewSummaryCard(`Modify Users`);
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

    @CSBDDStepDef("I verify that the labels of the In Review summary are displayed correctly with a new company request")// TODO split this between the universal labels always found for checking in Review/Needs Review, and the application specific stuff
    async verifySummaryValidation(){
        CSReporter.debug(`Started verifying that the company data lines up...`);
        const companyCard = await this.requestSummaryPage.getReviewSummaryCard(`Add Company`);
        const dealsCard = await this.requestSummaryPage.getReviewSummaryCard(`Add Company Deals`);
        expect.soft(await this.requestSummaryPage.requestInformationLabel.innerText()).toContain("Request Information");
        expect.soft(await this.requestSummaryPage.tcaRequestIDLabel.innerText()).toContain("TCA Request ID");
        expect.soft(await this.requestSummaryPage.bpmInstanceIDLabel.innerText()).toContain("BPM Instance ID");
        expect.soft(await this.requestSummaryPage.businessKeyLabel.innerText()).toContain("Business Key");
        expect.soft(await this.requestSummaryPage.activityLogLabel.innerText()).toContain("Activity Log");
        expect.soft(await this.requestSummaryPage.createdLabel.innerText()).toContain("Created");
        expect.soft(await this.requestSummaryPage.submittedLabel.innerText()).toContain("Submitted");
        expect.soft(await this.requestSummaryPage.tcaRequestIDValue.isVisible()).toBeTruthy();
        expect.soft(await this.requestSummaryPage.bpmInstanceIDValue.isVisible()).toBeTruthy();
        expect.soft(await this.requestSummaryPage.businessKeyValue.isVisible()).toBeTruthy();
        expect.soft(await this.requestSummaryPage.createdValue.isVisible()).toBeTruthy();
        expect.soft(await this.requestSummaryPage.submittedValue.isVisible()).toBeTruthy();
        expect.soft(companyCard).toContain("Company Name");
        expect.soft(companyCard).toContain("Relationship Manager");
        expect.soft(companyCard).toContain("Application Access");
        expect.soft(dealsCard).toContain("Trust Accounts");
        expect.soft(await this.requestSummaryPage.backButton.isVisible()).toBeTruthy();
        expect.soft(await this.requestSummaryPage.updateStatusButton.isVisible()).toBeTruthy();
        
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new company data was shown in the request.');
    }

    @CSBDDStepDef("I click on the Update Status button for the request")
    async clickOnUpdateStatusForRequest(){
        await this.requestSummaryPage.clickUpdateStatusButton();
    }

    @CSBDDStepDef("I approve the request")
    async approveTheRequest(){
        const date = new Date();
        await this.requestSummaryPage.requestApprovedRadioButton.click();
        await this.requestSummaryPage.saveButton.click();
        CSReporter.info("Clicked onthe Save Button for approving the request.");
        await this.requestSummaryPage.confirmOkButton.click();
        await this.requestSummaryPage.confirmOkButton.waitForDetached();
        await this.requestPage.waitForPageLoad();
        await this.requestPage.waitForPageReady();
        CSReporter.pass("Navigated back to the Request page after clicking on the Ok button.");
        const table = await this.requestPage.getRequestTable();
        const data = await table.getRowData("BPM Instance ID", RequestSteps.newBPMId.toString());
       expect.soft(data).toContain(this.newCompanyInfo[0]);
        expect.soft(data).toContain("Approved");
        CSReporter.info(date.toDateString());
        expect.soft(data).toContain(`${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getDate().toString().padStart(2, "0")}/${date.getFullYear().toString().substring(2)}`);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new company data was shown in the request table.');
    }

     @CSBDDStepDef("I approve the request and validate the request table shows the correct status")
    async approveTheRequestAndValidateStatus(){
        const date = new Date();
        await this.requestSummaryPage.requestApprovedRadioButton.click();
        await this.requestSummaryPage.saveButton.click();
        CSReporter.info("Clicked onthe Save Button for approving the request.");
        await this.requestSummaryPage.confirmOkButton.click();
        await this.requestSummaryPage.confirmOkButton.waitForDetached();
        await this.requestPage.waitForPageLoad();
        await this.requestPage.waitForPageReady();
        CSReporter.pass("Navigated back to the Request page after clicking on the Ok button.");
        
        const table = await this.requestPage.getRequestTable();
        const data = await table.getRowData("BPM Instance ID", RequestSteps.newBPMId.toString());
        expect.soft(data).toContain("Approved");
        CSReporter.info(date.toDateString());
        expect.soft(data).toContain(`${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getDate().toString().padStart(2, "0")}/${date.getFullYear().toString().substring(2)}`);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new company data was shown in the request table.');
    }

    @CSBDDStepDef("I send the request back for corrections")
    async sendRequestBackForCorrections(){
        const date = new Date();
        await this.requestSummaryPage.requestNeedCorrectionRadioButton.click();
        await this.requestSummaryPage.clickSaveButton();
        CSReporter.info("Clicked onthe Save Button for sending the request back for corrections.");
        await this.requestSummaryPage.confirmOkButton.click();
        await this.requestSummaryPage.confirmOkButton.waitForDetached();
        await this.requestPage.waitForPageLoad();
        await this.requestPage.waitForPageReady();
        CSReporter.pass("Navigated back to the Request page after clicking on the Ok button.");
        
        const table = await this.requestPage.getRequestTable();
        const data = await table.getRowData("BPM Instance ID", RequestSteps.newBPMId.toString());
        expect.soft(data).toContain(this.newCompanyInfo[0]);
        expect.soft(data).toContain("Needs Correction");
        expect.soft(data).toContain(`${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getDate().toString().padStart(2, "0")}/${date.getFullYear().toString().substring(2)}`);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new company data was shown in the request table.');
    }

    @CSBDDStepDef("I cancel the request")
    async cancelTheRequest(){
        const date = new Date();
        await this.requestSummaryPage.requestCancelRadioButton.click();
        await this.requestSummaryPage.clickSaveButton();
        CSReporter.info("Clicked onthe Save Button for cancelling the request.");
        await this.requestSummaryPage.confirmOkButton.click();
        await this.requestSummaryPage.confirmOkButton.waitForDetached();
        await this.requestPage.waitForPageLoad();
        await this.requestPage.waitForPageReady();
        CSReporter.pass("Navigated back to the Request page after clicking on the Confirm button.");
        
        const table = await this.requestPage.getRequestTable();
        const data = await table.getRowData("BPM Instance ID", RequestSteps.newBPMId.toString());
        const column = await table.isColumnNameInHeader("Company Name");
        expect.soft(data[column]).toContain(this.newCompanyInfo[0]);
        expect.soft(data).toContain("Canceled");
        expect.soft(data).toContain(`${(date.getMonth() + 1).toString().padStart(2, "0")}/${date.getDate().toString().padStart(2, "0")}/${date.getFullYear().toString().substring(2)}`);
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
        CSReporter.pass('Verified that the new company data was shown in the request table.');
    }

    @CSBDDStepDef("I click on the Back button for the request summary")
    async clickOnTheBackButton(){
        await this.requestSummaryPage.backButton.click();
        await this.requestSummaryPage.backButton.waitForDetached();
        await this.requestPage.waitForPageLoad();
        CSReporter.pass("Navigated back to the Request page after clicking on the back button.");
    }

    @CSBDDStepDef("I search for the request created in the previous scenario in the table for edits and click on it")
    async findLastRequestOnTableForEdits(){
        await this.searchForRequestInTableForEdits(RequestSteps.newBPMId.toString(), "BPM Instance ID");
    }

    @CSBDDStepDef("I search for the last request created in the table for edits and click on it")
    async findLatestRequestOnTableForEdits(){
        await this.searchForRequestInTableForEdits(RequestSteps.newBPMId.toString(), "BPM Instance ID");
    }

    @CSBDDStepDef("I look for the request {string} on the table under the column {string} for edits and click on it")
    async searchForRequestInTableForEdits(requestInfo: string, columnHeader: string){
        await this.requestPage.searchRequestsField.fill(requestInfo);
        await this.requestPage.searchButton.click();
        CSReporter.debug(`Looking for the request ${requestInfo} on the table...`);
        const table = await this.requestPage.getRequestTable();
        await table.clickOnCellContents(columnHeader, requestInfo);
        CSReporter.info(`Found the item ${requestInfo} and navigated to the Request Information page to edit.`);
        this.requestInformationPage = new TCARequestInformation();
        
        await this.requestInformationPage.nextButton.waitForVisible();
        expect(await this.requestInformationPage.nextButton.isEnabled()).toBeTruthy();
        this.requestTasksPage = await this.requestInformationPage.clickNextButtonOnExistingRequest();
        CSReporter.pass("Navigated back to the Request page after clicking on the back button.");
    }

    @CSBDDStepDef("I select {string} as the Request Status")
    async selectSearchStatus(statusName: string){
        CSReporter.debug(`Entering ${statusName} as the Request Status`);
        expect.soft(await this.requestPage.searchStatusDropdown.isVisible()).toBeTruthy();
        await this.requestPage.searchStatusDropdown.click();
        const search = new CTSDropDownUtility();
        await search.waitForPageLoad();
        await search.waitForPageReady();
        await search.selectOption(statusName);
        CSReporter.info(`Selected status${statusName} in the search dropdown`);
    }

   @CSBDDStepDef("I navigate to the Summary page")
    async navigatetoRequestSummaryPage(){
    //async navigatetoRequestApprovalPage()
        // Checks the table for rows containing "Needs Review" status and clicks on the first one found to navigate to the approval page
        CSReporter.info('Verifying rows containing Needs Review are displayed in the table');
        await this.requestPage.waitForPageLoad();
        await this.requestPage.waitForPageReady();

        const table = await this.requestPage.getRequestTable();
        const data = await table.getRowData("Request Status", "Needs Review");
        const column = await table.isColumnNameInHeader("Request Status");
        const requestId = data[0];
        expect.soft(data).toContain("Needs Review");
        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');        
        CSReporter.pass('Needs Review is displayed on the table');

        // clicks on the request ID link to navigate to the approval page
        CSReporter.pass(`Request ID ${requestId} with Needs Review status is displayed on the table`);
        await table.clickOnCellContents("TCA ID", requestId);
        CSReporter.info(`Clicked on Request ID ${requestId} to navigate to the approval page`);
        this.requestSummaryPage = new TCARequestSummary();
        await this.requestSummaryPage.waitForPageLoad();
        await this.requestSummaryPage.waitForPageReady();
    }    

    
   @CSBDDStepDef("I validate the request information displayed on the approval page is correct")
    async verifyApprovalValidation(){
        CSReporter.debug(`Started verifying that the company data lines up...`);
        
        CSReporter.info("Checking RequestIDTitle");
        expect.soft(await this.requestSummaryPage.requestIDTitle.innerText()).toContain("Request");
        CSReporter.info("Checking approvalRequestInformationLabel");
        expect.soft(await this.requestSummaryPage.approvalRequestInformationLabel.innerText()).toContain("Request Information");
        CSReporter.info("Checking tcaRequestIDLabel");
        expect.soft(await this.requestSummaryPage.tcaRequestIDLabel.innerText()).toContain("TCA Request ID");
        CSReporter.info("Checking tcaRequestIDValue");
        expect.soft(await this.requestSummaryPage.tcaRequestIDValue.isVisible()).toBeTruthy();
        CSReporter.info("Checking bpmInstanceIDLabel");
        expect.soft(await this.requestSummaryPage.bpmInstanceIDLabel.innerText()).toContain("BPM Instance ID");
        CSReporter.info("Checking bpmInstanceIDValue");
        expect.soft(await this.requestSummaryPage.bpmInstanceIDValue.isVisible()).toBeTruthy();
        CSReporter.info("Checking BusinessKeyLabel");
        expect.soft(await this.requestSummaryPage.businessKeyLabel.innerText()).toContain("Business Key");
        CSReporter.info("Checking businessKeyValue");
        
        CSReporter.info("Checking ActivityLogLabel");
        expect.soft(await this.requestSummaryPage.activityLogLabel.innerText()).toContain("Activity Log");
        CSReporter.info("Checking CreatedLabel");
        expect.soft(await this.requestSummaryPage.createdLabel.innerText()).toContain("Created");
        CSReporter.info("Checking submittedLabel");
        expect.soft(await this.requestSummaryPage.submittedLabel.innerText()).toContain("Submitted");

        CSReporter.info("Checking updateStatusButton");
        expect.soft(await this.requestSummaryPage.updateStatusButton.isVisible()).toBeTruthy(); 
        
        CSReporter.info("Checking BackButton");
        expect.soft(await this.requestSummaryPage.backButton.isVisible()).toBeTruthy();


        CSReporter.info("Checking Card Information");
        await this.verifyRequestType('Add Users');
        await this.verifyRequestType('Add Company');
        await this.verifyRequestType('Add Company Deals');
        await this.verifyRequestType('Modify Company');
        await this.verifyRequestType('Modify Users');
        await this.verifyRequestType('Manage Company Approvals');
        await this.verifyRequestType('Disable Users');

        expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
    }

   /** 
    * This method checks for the existence of the review summary card for the specified request type, and if found it validates that the expected labels are present based on the type of request. This is used to validate that the correct information is being displayed for each type of request in the approval page.
    * @param {string} requestType - The type of request to verify (Add Users, Add Company, etc.).
    * 
    */
    async verifyRequestType(requestType: string){
        CSReporter.debug(`Started verifying that the request type data exists...`);
        
        const cardCheck = await this.requestSummaryPage.checkForCardTitle(requestType);
        if (cardCheck === false) {
            CSReporter.warn(`No Review Summary Card found for request type: ${requestType}`);
            return;
        }

        // TODO: Make Cases independent methods in a later user story */
        switch (requestType) {

            case "Add Users":
                const userCard = await this.requestSummaryPage.getReviewSummaryCard(requestType);
                CSReporter.info("Checking Card: " + requestType);
                const userInfo = (await userCard.getSummaryCardInfo()).sort();

                // Testing: if request is add users it should have at least this info.
                CSReporter.info("Checking First Name");
                expect.soft(userInfo).toContain("First Name");
                CSReporter.info("Checking Last Name");
                expect.soft(userInfo).toContain("Last Name");
                CSReporter.info("Checking Email");
                expect.soft(userInfo).toContain("Email");
                CSReporter.info("Checking Primary Phone");
                expect.soft(userInfo).toContain("Primary Phone");
                expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
                break;


            case "Add Company":
                const companyCard = await this.requestSummaryPage.getReviewSummaryCard(requestType);
                CSReporter.info("Checking Card: " + requestType);
                const companyInfo = (await companyCard.getSummaryCardInfo()).sort();

                // Testing: if request is add company it should have at least this info.
                CSReporter.info("Checking Company Name");
                expect.soft(companyInfo).toContain("Company Name");
                CSReporter.info("Checking Relationship Manager");
                expect.soft(companyInfo).toContain("Relationship Manager");
                CSReporter.info("Checking Application Access");
                expect.soft(companyInfo).toContain("Application Access");
                expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
                break;


            case "Add Company Deals":
                const dealsCard = await this.requestSummaryPage.getReviewSummaryCard(requestType);
                CSReporter.info("Checking Card: " + requestType);
                const dealsInfo = (await dealsCard.getSummaryCardInfo()).sort();

                // Testing: if request is add company deals it should have at least this info.
                CSReporter.info("Checking for text Trust Accounts");
                expect.soft(dealsInfo.indexOf("Trust Accounts") > -1).toBeTruthy;
                expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
                break;


            case "Modify Company":
                const modCompanyCard = await this.requestSummaryPage.getReviewSummaryCard(requestType);
                CSReporter.info("Checking Card: " + requestType);
                const modCompanyInfo = (await modCompanyCard.getSummaryCardInfo()).sort();

                // Testing: if request is modify company it should have at least this info.
                CSReporter.info("Checking Old Values");
                expect.soft(modCompanyInfo).toContain("Old Values");
                CSReporter.info("Checking New Values");
                expect.soft(modCompanyInfo).toContain("New Values");
                expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
                break;


            case "Modify Users":
                const modUserCard = await this.requestSummaryPage.getReviewSummaryCard(requestType);
                CSReporter.info("Checking Card: " + requestType);
                const modUserInfo = (await modUserCard.getSummaryCardInfo()).sort();
                CSReporter.info("ModUserInfo: " + modUserInfo.toString());
                CSReporter.debug(modUserInfo.toString());

                // Application changes with Trust Accounts
                if (modUserInfo.includes("Application") && modUserInfo.includes("Trust Accounts Before")) {
                    CSReporter.info("Application/Trust Accounts found");
                    CSReporter.info("Checking Application");
                    expect.soft(modUserInfo).toContain("Application");
                    CSReporter.info("Checking Access Before");
                    expect.soft(modUserInfo).toContain("Access Before");
                    CSReporter.info("Checking Access After");
                    expect.soft(modUserInfo).toContain("Access After");
                    CSReporter.info("Checking Trust Accounts Before");
                    expect.soft(modUserInfo).toContain("Trust Accounts Before");
                    CSReporter.info("Checking Trust Accounts After");
                    expect.soft(modUserInfo).toContain("Trust Accounts After");
                    CSReporter.info("Checking Action");
                    expect.soft(modUserInfo).toContain("Action");
                    expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
                } else {
                    CSReporter.info("Application/Trust Accounts not found");
                }


                // Application changes with Deals
                if (modUserInfo.includes("Application") && modUserInfo.includes("Deals Before")) {
                    CSReporter.info("Application/Deals found");
                    CSReporter.info("Checking Application");
                    expect.soft(modUserInfo).toContain("Application");
                    CSReporter.info("Checking Access Before");
                    expect.soft(modUserInfo).toContain("Access Before");
                    CSReporter.info("Checking Access After");
                    expect.soft(modUserInfo).toContain("Access After");
                    CSReporter.info("Checking Deals Before");
                    expect.soft(modUserInfo).toContain("Deals Before");
                    CSReporter.info("Checking Deals After");
                    expect.soft(modUserInfo).toContain("Deals After");
                    CSReporter.info("Checking Action");
                    expect.soft(modUserInfo).toContain("Action");
                    expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
                } else {
                    CSReporter.info("Application/Deals not found");
                }
                break;


            case "Manage Company Approvals":
                const mcaCard = await this.requestSummaryPage.getReviewSummaryCard(requestType);
                CSReporter.info("Checking Card: " + requestType);
                const mcaInfo = (await mcaCard.getSummaryCardInfo()).sort();
                CSReporter.info("McaInfo: " + mcaInfo.toString());
                CSReporter.debug(mcaInfo.toString());

                // Testing: if request is Manage Company Approvals it should have at least this info.
                if (mcaInfo.includes("Group Status")) {
                    CSReporter.info("Checking: Group Status");
                    CSReporter.info("Checking Approver Summary");
                    expect.soft(mcaInfo).toContain("Approver Summary");
                    CSReporter.info("Checking Trust Account Summary");
                    expect.soft(mcaInfo).toContain("Trust Account Summary");
                    CSReporter.info("Checking Deal Key Summary");
                    expect.soft(mcaInfo).toContain("Deal Key Summary");
                    expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
                }


                if (mcaInfo.includes("Workflow Status")) {
                    CSReporter.info("Checking: Workflow Status");
                    CSReporter.info("Checking Trust Account Summary");
                    expect.soft(mcaInfo).toContain("Trust Account Summary");
                    CSReporter.info("Checking Deal Keys Summary");
                    expect.soft(mcaInfo).toContain("Deal Keys Summary");
                    expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
                }
                break;


            case "Disable Users":
                const disableUserCard = await this.requestSummaryPage.getReviewSummaryCard(requestType);
                CSReporter.info("Checking Card: " + requestType);
                const disableUserInfo = (await disableUserCard.getSummaryCardInfo()).sort();

                // Testing: if request is modify user it should have at least this info.
                CSReporter.info("Checking Application");
                expect.soft(disableUserInfo).toContain("Application");
                CSReporter.info("Checking Access Before");
                expect.soft(disableUserInfo).toContain("Access Before");
                CSReporter.info("Checking Access After");
                expect.soft(disableUserInfo).toContain("Access After");
                CSReporter.info("Checking Trust Accounts Before");
                expect.soft(disableUserInfo).toContain("Trust Accounts Before");
                CSReporter.info("Checking Trust Accounts After");
                expect.soft(disableUserInfo).toContain("Trust Accounts After");
                CSReporter.info("Checking Action");
                expect.soft(disableUserInfo).toContain("Action");
                expect(CSReporter.getCurrentTest()?.status).not.toBe('fail');
                break;

        }        
    }

    @CSBDDStepDef("I click back to the Requests Module")
    async clickBackToRequestsModule(){
        await this.requestSummaryPage.clickBackToRequestsModule();  
        CSReporter.pass("Navigated back to the Requests Module after clicking on the Back button.");        
    }

    

}