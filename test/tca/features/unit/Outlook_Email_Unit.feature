Feature: Outlook UI Validation test
  
  As a QA engineer
  I want to verify that we can access outlook with our playwright automation
  using our test account to prevent login issues

  @unit @outlook
  Scenario: Verify that we can log into Outlook
    Given I login to Outlook with username "<Email>" and password "<Password>"
    When I select the "<Email>" inbox
    And I search for an email with subject "<Username>" in Outlook
    Then I get the MFA Code stored in the email body
    
  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Ping", "filter": "Username=pingdcautotest"}