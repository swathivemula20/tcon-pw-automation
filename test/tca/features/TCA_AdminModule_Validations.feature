Feature: TCA Admin Validations Feature
  
  As a QA engineer
  I want to verify the Admin Module Display Validations works correctly
  
  @smoke @TCA @Admin @TestPlanId:94970 @TestSuiteId:137225 @TestCaseId:152954
  Scenario Outline: Verify that a user can login successfully to TCA
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    And click on Admin Module
    And Validate all the table headers on News Tab
    And click on Help Content Tab
    And Validate all the table headers on Help Content Tab
    And click on Help Documents Tab
    And Validate all the table headers on Help Documents Tab
    And click on Reports Tab
    And Validate the table headers on Reports Tab

  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}