import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-help-content')
export class TCAAdminHelpContent extends CSBasePage {
    

     @CSGetElement({ 
        xpath: '//span[text()="Help Content"]',
        description: 'Help Content',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
        public readonly helpContentTab!: CSWebElement;    

    @CSGetElement({ 
        xpath: '//table//th[contains(text(),"Active")]',
        description: 'Active Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 20000,
        
        
    })
     public readonly activeHeader!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[contains(text(),"Category")]',
        description: 'News Content Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly categoryHeader!: CSWebElement;

    @CSGetElement({ 
        xpath: '//span[contains(text(),"Title")]',
        description: 'Title Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly titleHeader!: CSWebElement;
    
     @CSGetElement({ 
        xpath: '//span[contains(text(),"Type")]',
        description: 'Title Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly typeHeader!: CSWebElement;

     @CSGetElement({ 
        xpath: '//table//th[contains(text(),"Display")]',
        description: 'Display Header',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly displayHeader!: CSWebElement;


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
        xpath: '//span[text()="ADD HELP CONTENT"]',
        description: 'Add Help Content Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly addHelpContentButton!: CSWebElement;

     @CSGetElement({ 
        xpath: '//button[@name="category"]',
        description: 'Category Dropdown',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly categoryDropdown!: CSWebElement;

    
     @CSGetElement({ 
        id: 'postAuth',
        description: 'Post Auth Dropdown',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly postAuth!: CSWebElement;


     @CSGetElement({ 
        xpath: '//button[@name="type"]',
        description: 'Type Dropdown',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly typeDropdown!: CSWebElement;

       @CSGetElement({ 
        xpath: '//input[@name="enTitle"]',
        description: 'English Title Input',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly englishTitleInput!: CSWebElement;

      @CSGetElement({ 
        xpath: '//*[@name="enContent"]',
        description: 'English Content Input',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly englishContentInput!: CSWebElement;

        @CSGetElement({ 
        xpath: '//input[@name="frTitle"]',
        description: 'French Title Input',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly frenchTitleInput!: CSWebElement;

      @CSGetElement({ 
        xpath: '//*[@name="frContent"]',
        description: 'French Content Input',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly frenchContentInput!: CSWebElement;

     @CSGetElement({ 
        xpath: '//span[contains(text(),"NEXT")]',
        description: 'Next Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly nextButton!: CSWebElement;

     @CSGetElement({ 
        xpath: '//span[text()="SAVE"]',
        description: 'Save Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
    public readonly saveButton!: CSWebElement;

     @CSGetElement({ 
        xpath: '(//*[@class="ctsjv-toggleswitchknob"])[1]',
        description: 'Help Status Toggle Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly helpStatusToggle!: CSWebElement;

    @CSGetElement({ 
        xpath: "(//button[contains(@id,'MenuButton')])[1]",
        description: 'Menu Button',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly menuHelpContentButton!: CSWebElement;

     @CSGetElement({ 
        xpath: "//input[@name='enLink']",
        description: 'English Link Input',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly englishLinkInput!: CSWebElement;

     @CSGetElement({ 
        xpath: "//input[@name='frLink']",
        description: 'French Link Input',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly frenchLinkInput!: CSWebElement;

     @CSGetElement({ 
        css: '.tc-admin-modal',
        description: 'Delete Help Content Modal',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly deleteHelpContentModal!: CSWebElement;

    @CSGetElement({ 
        xpath: '//button[@name="enHostedDocumentId"]',
        description: 'English Document Select',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly englishDocumentSelect!: CSWebElement;

      @CSGetElement({ 
        xpath: '//button[@name="frHostedDocumentId"]',
       description: 'French Document Select',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly frenchDocumentSelect!: CSWebElement;

    @CSGetElement({ 
        xpath: '(//span[contains(text(),"Delete")])[1]',
        description: 'Delete Button in Help Content',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly deleteButtonOnHelpContent!: CSWebElement;

     @CSGetElement({ 
        xpath: '//ul//li[2]/div[1]',
        description: 'Selected Document in Help Content',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly selectedDocumentInHelpContent!: CSWebElement;

     @CSGetElement({ 
        css: 'div > div.ctsjv-panel__footer > div > button.ctsjv-button.ctsjv-button--primary',
        description: 'Confirm Button in Help Content Modal',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
    })
    public readonly confirmButtonInHelpContent!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Home Page elements initialized');

    }
    public async waitForPageReady(){
        return this.activeHeader.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }
    
    /**
     * Selects a specific Category Access option for the help content being added or edited
     * @param categoryAccess The access to select
     */
    public async clickAddHelpContentButton(){      
        CSReporter.info('Clicking Add Help Content Button');
        await this.addHelpContentButton.click({force: true});
        CSReporter.pass('Add Help Content Button clicked successfully');
        return this.categoryDropdown.isVisible(); 
    }

    public async clickNextButton(){      
        CSReporter.info('Clicking Next Button');
        await this.nextButton.click({force: true});
        CSReporter.pass('Next Button clicked successfully');
        return this.categoryDropdown.isVisible(); 
    }

    public async verifyHelpContentSentenceExists(sentence: string){
        return this.page.locator(`//span[contains(text(),"${sentence}")]`).isVisible();
    }

    public async verifyHelpContentParagraphExists(paragraph: string){
        return this.page.locator(`//span[contains(text(),"${paragraph}")]`).isVisible(); 
    }

    public async categoryOption(category: string){
            return this.page.locator(`//span[text()="${category}"]`).last().click();
    }

    public async typeOption(type: string){
            return this.page.locator(`//span[text()="${type}"]`).click();
    }

    public async selectDocument(optionText: string = 'sample.pdf'){      
        CSReporter.info('Selecting Document');
        //await this.page.keyboard.press('ArrowDown');
        //await this.page.keyboard.press('Enter');
        //await this.page.getByText('sample.pdf').last().click({force: true});
        //await this.page.locator('//div[@class="ctsjv-balloon__content"]').waitFor({state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000});
        //await this.selectedDocumentInHelpContent.last().click({force: true});
        //await this.page.locator('body').click(); // Click outside to close the dropdown
        
        //this.page.locator('//div[@class="ctsjv-balloon"]').waitFor({state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000});
        const options=this.page.locator('.ctsjv-balloon__content li[role="option"]');
        for(const option of await options.all()){
            CSReporter.debug(`Option found: ${await option.innerText()}`);
            if(await option.innerText() === optionText){
                await option.click();
                CSReporter.info(`Option ${optionText} selected from dropdown`);
                break;
            }
        }
        CSReporter.pass('Document selected successfully');
    } 

}