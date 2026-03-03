Feature: TCW Help Page Before Login
  
  As a QA engineer
  I want to verify the help page functionality works correctly before login
  So that users can access help information securely
 
  @smoke @help
 Scenario: Verify that a user can access the help page before login
    Given I navigate to the TCW
    When I click on the Help button before login
    Then Validate the Contact Us heading in the Help page
