import { CSBDDStepDef, Page, StepDefinitions } from "@computershare.cct/cs-playwright-test-framework";
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { TCWHomePage } from "../pages/TCWHomePage";

@StepDefinitions
export class HomeSteps{

    @Page("tcw-home")
    private homePage!: TCWHomePage;
  
     @CSBDDStepDef("I validate the Home Page is displayed with {string[]}")
    async validateHomePageIsDisplayed(appAccess: string[]) {
        CSReporter.info('Validating the Home Page is displayed with correct universal elements');
        // TODO: Implement validation steps
    }
}