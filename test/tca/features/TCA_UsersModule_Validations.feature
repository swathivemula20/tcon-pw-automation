Feature: TCA Users Validations 
  
  As a QA engineer
  I want to verify the Users Module is displayed correctly
  
  @smoke @TCA @Admin
  Scenario Outline: Verify that the Requests page is displayed as expected
    Given I navigate to the TCA
    When I login to TCA with user "<Username>" and password "<Password>" 
    And I click on Users Module
    Then I validate the Users Page is displayed with correct elements
    And I verify that the Users Table has the correct headers

  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}