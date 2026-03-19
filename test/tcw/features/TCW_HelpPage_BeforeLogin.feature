Feature: TCW Help Page Before Login
  
  As a QA engineer
  I want to verify the help page functionality works correctly before login
  So that users can access help information securely
 
@smoke @help
Scenario: Verify that a user can access the help page before login
  Given I navigate to the TCW
  And I click on the TCW Help button pre login
  When the Help page should load successfully
  Then I should see the Contact Us information on the Help page



