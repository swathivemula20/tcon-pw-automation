Feature: TCW Homepage Validation Feature
  
  As a QA engineer
  I want to verify the home page is loaded as expected
  So that users can view all the expected options and data on the page

  @smoke @displayvalidation @tcw @TestPlanId:94970 @TestSuiteId:181211 @TestCaseId:191734
  Scenario: Verify that the home page is displayed as expected for TCW
    Given I navigate to the TCW
    And I dismiss the pre-login Public News pop-up if it exists
    When I click on the Login button
    Then I login with user "<Username>" and password "<Password>"
    And I validate the Home Page is displayed for user "<Full Name>" with "<Application Access>"
    And I validate the Home Page contains the correct app access cards "<Application Access>"
    And I validate the Home Page contains the correct relationship managers "<Relationship Manager Data>"

Examples: {"type": "excel", "source": "test/tcw/data/TCWTestData.xlsx", "sheet": "Credentials Testing", "filter":"Username=tccmma09"}