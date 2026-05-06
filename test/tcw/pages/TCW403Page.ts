import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { CSBrowserManager } from '@computershare.cct/cs-playwright-test-framework/browser';
import { TCWHomePage } from './TCWHomePage';
import { TCWLandingPage } from './TCWLandingPage';


@CSPage('tcw-403')
export class TCW403Page extends CSBasePage {

    @CSGetElement({
        css: '.error-container img[alt="IconImpairment"]',
        description: 'Error Logo',
        waitForVisible: true,
        selfHeal: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000
    })
    public readonly error403Logo!: CSWebElement;


    @CSGetElement({ 
        css: '.error-container .error-desc',
        description: 'Error Description',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly errorDescription!: CSWebElement; 


    @CSGetElement({ 
        css: '.error-container .error-desc2',
        description: 'Error Description Contact',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly errorDescriptionContact!: CSWebElement; 


    @CSGetElement({ 
        css: '.error-container .error-support',
        description: 'Error Support',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly errorSupport!: CSWebElement; 


    @CSGetElement({ 
        //css: '.error-container .error-support-timings',
        css: 'div[class="error-support-timings"]>>nth=0',
        description: 'Error Support Timings',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly errorSupportTimings!: CSWebElement; 


    @CSGetElement({ 
        css: 'div[class="error-support-timings"]>>nth=1',
        description: 'Error Support Timings Phone',
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
        public readonly errorSupportTimingsPhone!: CSWebElement; 

    // Commented out privacy and terms links as they are not present on 403 page as of now. Will uncomment and validate once they are added to the page.
 /*   @CSGetElement({
        css: 'a[href*="https://www.computershare.com/us/privacy"]',
        description: 'Privacy link',
        waitForClickable: true,
        selfHeal: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000
    })
        public readonly privacyLink!: CSWebElement;

        @CSGetElement({
        css: 'a[href*="https://www.trustconnect.computershare.com/terms"]',
        description: 'Terms and Conditions link',
        waitForClickable: true,
        selfHeal: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000
    })
        public readonly termsAndConditionsLink!: CSWebElement;
*/
    public async waitForPageReady(){
        await this.page.waitForLoadState('domcontentloaded', { timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000) });
        await this.error403Logo.waitForVisible(this.config.getNumber('EXPECT_TIMEOUT', 10000));
   }


    public initializeElements(): void {
        // Initialize elements if needed
    }


    public async open403Page(){ 
            CSReporter.info('Begin Page.goto to 403 page');
            await this.page.goto('https://tconactions-sit.apps.wata-sit-cct-01.americas.cshare.net/unAuthorized', { 
            timeout: this.config.getNumber('NAVIGATION_TIMEOUT', 10000),
            waitUntil: 'domcontentloaded'
        });
        CSReporter.info('End Page.goto to 403 page')

        const newPage = new TCW403Page();
        await newPage.waitForPageLoad();
        //await newPage.submitInquiryPagesDisplayed();
        CSReporter.pass('Navigated to 403 Error Page');
        return newPage;
    }

 } 
