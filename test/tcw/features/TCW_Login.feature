Feature: TCW Login Feature
  
  As a QA engineer
  I want to verify the login functionality works correctly
  So that users can access the application securely

  @smoke @login
  Scenario Outline: Verify that a user can login successfully to TCW
    When I navigate to the TCW
    Then I login with user "<Username>" and password "<Password>"

  Examples: {"type": "excel", "source": "test/tcw/data/TCWTestData.xlsx", "sheet": "Credentials Testing"}