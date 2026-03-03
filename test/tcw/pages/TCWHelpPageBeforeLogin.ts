import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWHomePage } from './TCWHomePage';
import { TCWLoginPage } from './TCWLoginPage';
import { TCWLandingPage } from './TCWLandingPage';


@CSPage('tcw-help-before-login')
export class TCWHelpPageBeforeLogin extends CSBasePage {

 @CSGetElement({
        css: '.help-info-card-heading',
        description: 'Help Page Contact US Heading',
        waitForVisible: true,
        selfHeal: true
    })
    public readonly contactUsHeading!: CSWebElement;



    protected initializeElements(): void {
        CSReporter.debug('Trust Connect Help Page Before Login elements initialized');
    }

    

    
}