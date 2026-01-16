Feature: TCW Login Feature
  
  As a QA engineer
  I want to verify the login functionality works correctly
  So that users can access the application securely

  @smoke @login
  Scenario: Successful login
    When I navigate to the TCW home page
    Then I login with user "qaauq5733" and password "testpass"
