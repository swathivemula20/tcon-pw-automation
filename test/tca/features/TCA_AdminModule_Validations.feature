Feature: TCA Admin Validations Feature
  
  As a QA engineer
  I want to verify the Admin Module Display Validations works correctly
  

  @smoke @TCA @Admin
  Scenario Outline: Verify that a user can login successfully to TCA
    Given I navigate to the TCA
    Then I login to TCA with user "<Username>" and password "<Password>" 
    And click on Admin Module
    And Validate all the table headers on News Tab
    And click on Help Content Tab
    And Validate all the table headers on Help Content Tab
    And click on Help Documents Tab
    And Validate all the table headers on Help Documents Tab
    And click on Reports Tab
    And Validate the table headers on Reports Tab
    

 

   

  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}