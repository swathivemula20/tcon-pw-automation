Feature: TCA Companies Validations
  
  As a QA engineer
  I want to verify the Companies Module is displayed correctly
    
  @smoke @TCA @Admin
  Scenario Outline: Verify that the Companies page is displayed as expected
    Given I navigate to the TCA
    When I login to TCA with CPU user "<Username>"
    And I click on Companies Module
    Then I validate the Companies Page is displayed with correct elements
    And I verify that the Companies Table has the correct headers
  
  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}
