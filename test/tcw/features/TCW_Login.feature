Feature: TCW Login Feature
  
  As a QA engineer
  I want to verify the login functionality works correctly
  So that users can access the application securely

  @smoke @login @TestPlanId:94970 @TestSuiteId:185541 @TestCaseId:190153
  Scenario Outline: Verify that a user can login successfully to TCW
    Given I navigate to the TCW
    And I dismiss the pre-login Public News pop-up if it exists
    When I click on the Login button
    Then I login with user "<Username>" and password "<Password>"

  Examples: {"type": "excel", "source": "test/tcw/data/TCWTestData.xlsx", "sheet": "Credentials Testing", "filter": "qaauq5733"}