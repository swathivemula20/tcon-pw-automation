import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { expect, type Locator } from '@playwright/test';
import { CTSTableUtility } from '../../tca/pages/utilities/CTSTableUtility';
import { UIHighlightHelper } from '../utils/highlightHelper';
import { faker } from '@faker-js/faker';

@CSPage('tcw-help')
export class TCWHelpPage extends CSBasePage {
    

    @CSGetElement({
        css: ".help-heading",
        description: "Help heading",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private helpHeading!: CSWebElement;

    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Inquiry Page elements initialized');
    }

     /**
     * Verifies that the given document option is visible in the help content section
     * @param sentence Verify the Content Title with the given sentence is visible in the help content section
     */
     public async verifyHelpContentTitleExistsONHelpPage(sentence: string){
        await this.page.waitForTimeout(3000); 
        console.log('Verifying Help Content Title exists with sentence: ' + sentence);
        console.log(await this.page.locator(`//*[contains(text(),"${sentence}")]`).textContent());
        return this.page.locator(`//*[contains(text(),"${sentence}")]`).isVisible();
     }

    public async verifyHelpContentDescriptionExistsONHelpPage(paragraph: string){
        await this.page.waitForTimeout(3000); // Adding a wait here as sometimes the description takes a bit longer to appear after the title is visible, we can optimize this later with better synchronization if needed
        const timeout = this.config.getNumber('EXPECT_TIMEOUT', 10000);
        return this.page.locator(`//*[contains(text(),"${paragraph}")]`).isVisible({ timeout });
    }

       public async verifyHelpContentTitleNotExistsONHelpPage(sentence: string){
        const timeout = this.config.getNumber('EXPECT_TIMEOUT', 10000);
        return await this.page.locator(`//*[contains(text(),"${sentence}")]`).isHidden({ timeout });
     }

    public async verifyHelpContentDescriptionNotExistsONHelpPage(paragraph: string){
        const timeout = this.config.getNumber('EXPECT_TIMEOUT', 10000);
        return await this.page.locator(`//*[contains(text(),"${paragraph}")]`).isHidden({ timeout });
    }
    
   

    
}


