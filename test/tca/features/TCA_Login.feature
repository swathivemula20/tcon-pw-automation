Feature: TCA Login Feature
  
  As a QA engineer
  I want to verify the login functionality works correctly
  So that users can access the application securely

  @smoke @login @TCA @TestPlanId:94970 @TestSuiteId:185544 @TestCaseId:185545
  Scenario Outline: Verify that a user can login successfully to TCA
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
   

  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect"}