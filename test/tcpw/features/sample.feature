Feature: Login Test Feature
  
  As a QA engineer
  I want to verify the login functionality works correctly
  So that users can access the application securely

  @smoke
  Scenario: Successful login
    Given I navigate to the Falcon home page
    When I login with user "testuser" and password "testpass"
    Then I should see the home page
