Feature: TCWgethelprelationship.feature
  
As a QA engineer
I want to verify the TCWgethelprelationship page is loaded as expected
So that users can view all the expected options and data on the page

@smoke @displayvalidation @tcw
Scenario: Verify that TCW get help relationship team page
Given I navigate to the TCW
When I click on the Login button
Then I login with user "<Username>" and password "<Password>"
And I click on the Link Submit or View Inquiries
And Get help from your Relationship Team page is displayed


Examples: {"type": "excel", "source": "test/tcw/data/TCWTestData.xlsx", "sheet": "Credentials Testing", "filter":"Username=tccmma17"}