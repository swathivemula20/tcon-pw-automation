Feature: TCA Login Feature
  
  As a QA engineer
  I want to verify the login functionality works correctly
  So that users can access the application securely

  @smoke @login @TCA
  Scenario Outline: Verify that a user can login successfully to TCA
    Given I navigate to the TCA
    Then I login to TCA with user "<Username>" and password "<Password>" 
   

  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}