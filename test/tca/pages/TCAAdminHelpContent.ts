import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';

@CSPage('tca-home')
export class TCAAdminHelpContent extends CSBasePage {
    @CSGetElement({ 
        xpath: '//*[@href="/admin"]',
        description: 'Admin Module',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
        public readonly adminModule!: CSWebElement;

     @CSGetElement({ 
        xpath: '//span[text()="Help Content"]',
        description: 'Help Content',
        waitForVisible: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true,
        
    })
        public readonly helpContent!: CSWebElement;    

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
    public readonly newsContentHeader!: CSWebElement;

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

    

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Admin Home Page elements initialized');

    }
    public async waitForPageReady(){
        return this.activeHeader.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
    }

   

}