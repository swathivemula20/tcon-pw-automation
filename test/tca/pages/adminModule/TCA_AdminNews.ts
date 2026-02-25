import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCAModuleNavigation } from '../TCA_ModuleNavigation';
import { expect } from '@computershare.cct/cs-playwright-test-framework/dist/assertions/CSExpect.js';

@CSPage('tca-adminnews')
export class TCAAdminNews extends CSBasePage {
     @CSGetElement({ 
        xpath: '//table//th[contains(text(),"Active")]',
        description: 'Active Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 20000,
        
        
    })
     public readonly activeHeader!: CSWebElement;

    @CSGetElement({ 
        xpath: '//table//th[contains(text(),"News Content")]',
        description: 'News Content Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly newsContentHeader!: CSWebElement;

    @CSGetElement({ 
        xpath: '//table//th[contains(text(),"Module")]',
        description: 'Module Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly moduleHeader!: CSWebElement;

    @CSGetElement({ 
        xpath: '//table//th//span[contains(text(),"Date Added")]',
        description: 'Date Added header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly dateAddedHeader!: CSWebElement;

    @CSGetElement({ 
        xpath: '//table//th//span[contains(text(),"Last Updated")]',
        description: 'Last Updated Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly lastUpdatedHeader!: CSWebElement;

      @CSGetElement({ 
        xpath: '//span[text()="ADD NEWS"]',
        description: 'Add News Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly addNewsButton!: CSWebElement;

     @CSGetElement({ 
        xpath: '//input[@name="enNewsHeadline"]',
        description: 'News Headline Input',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly newsHeadlineInput!: CSWebElement;

    @CSGetElement({     
        xpath: '//*[@name="enNewsContent"]',
        description: 'News Description',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly newsDescription!: CSWebElement;
    

    @CSGetElement({     
        xpath: '//input[@name="frNewsHeadline"]',
        description: 'French News Headline',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly frenchNewsHeadline!: CSWebElement;

    @CSGetElement({     
        xpath: '//*[@name="frNewsContent"]',
        description: 'French News Description',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly frenchNewsDescription!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[text()="Active"]',
        description: 'Active Status Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly activeStatusButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[text()="Inactive"]',
        description: 'Inactive Status Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly inactiveStatusButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[text()="Account Activity"]',
        description: 'Account Activity Radio Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly accountActivityRadioButton!: CSWebElement;


    @CSGetElement({ 
        xpath: '//span[text()="Account Statements"]',
        description: 'Account Statements Radio Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly accountStatementsRadioButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[text()="Mortgage Document Custody emBTRUST"]',
        description: 'Mortgage Document Custody emBTRUST Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly mortgageDocumentCustodyButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[text()="Cash Movement"]',
        description: 'Cash Movement Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly cashMovementButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[text()="Trade Settlement"]',
        description: 'Trade Settlement Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly tradeSettlementButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[text()="CLO-ABL Direct"]',
        description: 'CLO-ABL Direct Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly cloAblDirectButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[text()="Asset Backed Document Custody emBTRUST"]',
        description: 'Asset Backed Document Custody emBTRUST Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly assetBackedDocumentCustodyButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[text()="Public (Pre-login)"]',
        description: 'Public (Pre-login) Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly publicPreLoginButton!: CSWebElement;

    @CSGetElement({ 
        xpath: "(//button[contains(@id,'MenuButton')])[1]",
        description: 'First Menu Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly menuButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '(//span[contains(text(),"Delete")])[1]',
        description: 'Delete Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly deleteButton!: CSWebElement;

    
    @CSGetElement({ 
        xpath: '(//span[contains(text(),"Edit")])[1]',
        description: 'Edit Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly editButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[text()="SAVE"]',
        description: 'Save Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly saveButton!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[contains(@class,"ctsjv-row news-content-headline")][1]',
        description: 'English News Headline Validation',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly englishNewsValidationHeadline!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[contains(@class,"ctsjv-row text")][1]',
        description: 'English News Description Validation',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly englishNewsValidationDescription!: CSWebElement;

    @CSGetElement({ 
        xpath: '(//*[@class="ctsjv-toggleswitchknob"])[1]',
        description: 'News Status Toggle Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly newsStatusToggle!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[text()="Confirm"]',
        description: 'Confirm Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly confirmButton!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Home Page elements initialized');

    }
    public async waitForPageReady(){
        return this.activeHeader.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

    /**
     * Selects a specific Application Access option for the news being added or edited
     * @param ApplicationAccess The access to select
     */
    public async selectApplicationAccessForNews(ApplicationAccess: string){     // TODO Needs a more appropriate name  
        CSReporter.info('Selecting Application Access');
        await this.page.locator(`//span[contains(text(),"${ApplicationAccess}")]/parent::label/preceding-sibling::input`).click({force: true});
        CSReporter.pass(`Application Access ${ApplicationAccess} selected successfully`);
    }

    public async verifyNewSentenceExists(sentence: string){
        return this.page.locator(`//span[contains(text(),"${sentence}")]`).isVisible(); // Once I have the table class finished, we should update this to use that instead of searching this way. Prevents catching a duplicate data on the screen.
    }

    public async verifyNewParagraphExists(paragraph: string){
        return this.page.locator(`//span[contains(text(),"${paragraph}")]`).isVisible(); 
    }

    public async clickAddNewsButton(){      
        CSReporter.info('Clicking Add News Button');
        await this.addNewsButton.click({force: true});
        CSReporter.pass('Add News Button clicked successfully');
        return this.newsHeadlineInput.isVisible(); 
    }

}