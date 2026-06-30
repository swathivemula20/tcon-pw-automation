import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CTSDropDownUtility } from '../../utilities/CTS_DropDownUtility';

@CSPage('tca-company-info-card')
export class CompanyInfoCard extends CSBasePage {

    @CSGetElement({ 
        css: '.ctsjv-field__label[for="txtinput"]',
        description: 'Company Name Label',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly companyNameLabelBy!: CSWebElement;
	
    @CSGetElement({
        xpath: "//label[contains(.,'Company Name')]//following::input[1]",
        description: 'Company Name Textbox',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly companyNameTextBoxBy!: CSWebElement;

    @CSGetElement({
        css: "input[name='relationship_manager']",
        description: 'Relationship Manager Textbox',
        waitForVisible: true,
        timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly relationshipManagerTextBoxBy!: CSWebElement;

    @CSGetElement({
        xpath: "(//div[contains(text(),'Account Activity')]/preceding-sibling::div/div/button)[1]",
        description: 'Access Account Activity Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessAccountActivityToggleBy!: CSWebElement;

    
    @CSGetElement({
        xpath: "//span[contains(text(),'OK')]/parent::button",
        description: 'Confirmation OK Button',
        waitForVisible: true,   
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly okButtonOnModal!: CSWebElement;

    @CSGetElement({
        xpath: "(//div[contains(text(),'Mortgage Document Custody emBTRUST')]/preceding-sibling::div/div/button)[1]",
        description: 'Access Mortgage Document Custody emBTRUST Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessMortgageDocumentCustodyemBTRUSTBy!: CSWebElement;

    @CSGetElement({
        xpath: "(//div[contains(text(),'Asset Backed Document Custody emBTRUST')]/preceding-sibling::div/div/button)[1]",
        description: 'Access Asset Backed Document Custody emBTRUST Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessAssetBackedDocumentCustodyemBTRUSTBy!: CSWebElement;

    @CSGetElement({
        xpath: "(//div[contains(text(),'CLO-ABL Direct')]/preceding-sibling::div/div/button)[1]",
        description: 'Access CLO-ABL Direct Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessCLOABLDirectBy!: CSWebElement;

    @CSGetElement({
        xpath: "(//div[contains(text(),'Trade Settlement')]/preceding-sibling::div/div/button)[1]",
        description: 'Access Trade Settlement Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessTradeSettlementBy!: CSWebElement;

    @CSGetElement({
        xpath: "(//div[contains(text(),'Account Statements')]/preceding-sibling::div/div/button)[1]",
        description: 'Access Account Statements Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessAccountStatementToggleBy!: CSWebElement;

    @CSGetElement({
        xpath: "(//div[contains(text(),'Cash Movement')]/preceding-sibling::div/div/button)[1]",
        description: 'Access Cash Movement Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessCashMovementBy!: CSWebElement;

    @CSGetElement({
        xpath: "(//div[contains(text(),'Future Module A no accounts')]/preceding-sibling::div/div/button)[1]",
        description: 'Access Future Module A Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessFutureABy!: CSWebElement;

    @CSGetElement({
        xpath: "(//div[contains(text(),'Future Module B with accounts')]/preceding-sibling::div/div/button)[1]",
        description: 'Access Future Module B Toggle',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly accessFutureBBy!: CSWebElement;

    @CSGetElement({
        xpath: "//*[@data-testid='save-company-button']",
        description: 'Company Save Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    public readonly companySaveButtonBy!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Company Info Card elements initialized');
    }

    public async waitForPageReady(): Promise<void> {
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        await this.companyNameLabelBy.first().waitForVisible();
        CSReporter.debug('The Company Info Card is ready for interaction');
    }

	/***
	 * Enter the Company Name
	 * @param name the name to use
	 * @param clearFirst True to clear the text first Default: False
	 */
	public async inputCompanyName( name: string, clearFirst: boolean = false) {
        await this.companyNameTextBoxBy.highlight();		
		if(clearFirst) {
			await this.companyNameTextBoxBy.clear();
			CSReporter.debug("Cleared the textbox");
		}
		await this.companyNameTextBoxBy.fill(name);
		CSReporter.info("Entered the Company Name: "+ name);
	}

      /***
     * Clicks the Clear Relationship Manager button and navigates back to the Request Information page
     */
    public async clearRelationshipManager(): Promise<void> {
       await this.page.getByRole('button', { name: 'Clear Relationship Manager' }).click();
        CSReporter.info('Clicked on Clear Relationship Manager button to clear the selected manager');
    }

	/***
	 *  Relationship Manager get Text
	 * @param input the manager to start searching for
	 * @param clearFirst true to clean out the box first
	 * @return a CTS_SearchDropdown to get the manager with
	 */
	public async inputRelationshipManagerText( name: string, clearFirst: boolean = false) {
        await this.relationshipManagerTextBoxBy.highlight();		
		if(clearFirst) {
			await this.relationshipManagerTextBoxBy.clear();
			CSReporter.debug("Cleared the textbox");
		}
		await this.relationshipManagerTextBoxBy.pressSequentially(name, {delay: 500, timeout: 30000}); // Will make sure the fill feature works with search fields
		CSReporter.info("Entered the Relationship Manager Text: "+ name);
        await this.page.waitForLoadState('networkidle', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        const dropDown = new CTSDropDownUtility();
        await dropDown.waitForPageReady();
        return dropDown;
	}

    /***
	 *  Relationship Manager get Text
	 * @param input the manager to start searching for
	 * @return a CTS_SearchDropdown to get the manager with
	 */
	public async selectRelationshipManagerFromDropDown() {
        await this.page.locator('.ctsjv-autocomplete__list-item').first().click({delay: 2000});
        CSReporter.info("Selected the first option from the Relationship Manager dropdown");
        await this.relationshipManagerTextBoxBy.press("ArrowDown");
        await this.page.keyboard.press("Enter");
    }

    /***    
     * Click on okay button on the confirmation dialog after clicking removing the app access
     */

     public async clickOKButtonOnModal(): Promise<void> {
        await this.okButtonOnModal.click();
        CSReporter.info('Clicked on OK button on the confirmation dialog');
    }

    /***
     * Toggles the Account Activity access
     * @return True if it toggled
     */
    public async toggleAccessAccountActivity(): Promise<boolean> {
        const precheck = await this.accessAccountActivityToggleBy.getAttribute("class");
        await this.accessAccountActivityToggleBy.highlight();
        await this.accessAccountActivityToggleBy.click();
        CSReporter.info('Toggled Access Account Activity');
        const postcheck = await this.accessAccountActivityToggleBy.getAttribute("class");
        return postcheck !== precheck;
    }
 
    /***
     * Toggles the Mortgage Document Custody emBTRUST access
     * @return True if it toggled
     */
    public async toggleAccessMortgageDocumentCustodyemBTRUST(): Promise<boolean> {
        const precheck = await this.accessMortgageDocumentCustodyemBTRUSTBy.getAttribute("class");
        await this.accessMortgageDocumentCustodyemBTRUSTBy.highlight();
        await this.accessMortgageDocumentCustodyemBTRUSTBy.click();
        CSReporter.info('Toggled Access Mortgage Document Custody emBTRUST');
        const postcheck = await this.accessMortgageDocumentCustodyemBTRUSTBy.getAttribute("class");
        return postcheck !== precheck;
    }
 
    /***
     * Toggles the Asset Backed Document Custody emBTRUST access
     * @return True if it toggled
     */
    public async toggleAccessAssetBackedDocumentCustodyemBTRUST(): Promise<boolean> {
        const precheck = await this.accessAssetBackedDocumentCustodyemBTRUSTBy.getAttribute("class");
        await this.accessAssetBackedDocumentCustodyemBTRUSTBy.highlight();
        await this.accessAssetBackedDocumentCustodyemBTRUSTBy.click();
        CSReporter.info('Toggled Access Asset Backed Document Custody emBTRUST');
        const postcheck = await this.accessAssetBackedDocumentCustodyemBTRUSTBy.getAttribute("class");
        return postcheck !== precheck;
    }

     /***
     * Toggles the CLO-ABL Direct access
     * @return True if it toggled
     */
    public async toggleAccessCLOABLDirect(): Promise<boolean> {
        const precheck = await this.accessCLOABLDirectBy.getAttribute("class");
        await this.accessCLOABLDirectBy.highlight();
        await this.accessCLOABLDirectBy.click();
        CSReporter.info('Toggled Access CLO-ABL Direct');
        const postcheck = await this.accessCLOABLDirectBy.getAttribute("class");
        return postcheck !== precheck;
    }

     /***
     * Toggles the Trade Settlement access
     * @return True if it toggled
     */
    public async toggleAccessTradeSettlement(): Promise<boolean> {
        const precheck = await this.accessTradeSettlementBy.getAttribute("class");
        await this.accessTradeSettlementBy.highlight();
        await this.accessTradeSettlementBy.click();
        CSReporter.info('Toggled Access Trade Settlement');
        const postcheck = await this.accessTradeSettlementBy.getAttribute("class");
        return postcheck !== precheck;
    }

     /***
     * Toggles the Account Statements access
     * @return True if it toggled
     */
    public async toggleAccessAccountStatements(): Promise<boolean> {
        const precheck = await this.accessAccountStatementToggleBy.getAttribute("class");
        await this.accessAccountStatementToggleBy.highlight();
        await this.accessAccountStatementToggleBy.click();
        CSReporter.info('Toggled Access Account Statements');
        const postcheck = await this.accessAccountStatementToggleBy.getAttribute("class");
        return postcheck !== precheck;
    }

     /***
     * Toggles the Cash Movement access
     * @return True if it toggled
     */
    public async toggleAccessCashMovement(): Promise<boolean> {
        const precheck = await this.accessCashMovementBy.getAttribute("class");
        await this.accessCashMovementBy.highlight();
        await this.accessCashMovementBy.click();
        CSReporter.info('Toggled Access Cash Movement');
        const postcheck = await this.accessCashMovementBy.getAttribute("class");
        return postcheck !== precheck;
    }

     /***
     * Toggles the Future Module A access
     * @return True if it toggled
     */
    public async toggleAccessFutureA(): Promise<boolean> {
        const precheck = await this.accessFutureABy.getAttribute("class");
        await this.accessFutureABy.highlight();
        await this.accessFutureABy.click();
        CSReporter.info('Toggled Access Future Module A');
        const postcheck = await this.accessFutureABy.getAttribute("class");
        return postcheck !== precheck;
    }

     /***
     * Toggles the Future Module B access
     * @return True if it toggled
     */
    public async toggleAccessFutureB(): Promise<boolean> {
        const precheck = await this.accessFutureBBy.getAttribute("class");
        await this.accessFutureBBy.highlight();
        await this.accessFutureBBy.click();
        CSReporter.info('Toggled Access Future Module B');
        const postcheck = await this.accessFutureBBy.getAttribute("class");
        return postcheck !== precheck;
    }

    /***
     * Clicks the Save button to save the added information.
     */
    public async clickSaveButton(): Promise<void> {
        await this.companySaveButtonBy.highlight();
        await this.companySaveButtonBy.click();
        CSReporter.info('Save button clicked');
        await this.companySaveButtonBy.waitForDetached();
    }
}