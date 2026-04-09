Feature: TCA Requests Validations 
  
  As a QA engineer
  I want to verify the Requests Module is displayed correctly
  
  @smoke @TCA @Admin
  Scenario Outline: Verify that the Requests page is displayed as expected
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    And I click on Requests Module
    Then I validate the Request Page is displayed with correct elements
    And I verify that the Requests Table has the correct headers

  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}