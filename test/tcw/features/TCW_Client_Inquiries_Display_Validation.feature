Feature: TCW_Client Inquiries Display Validation Feature
  
As a QA engineer
I want to verify the TCW_Client Inquiries Display Validation is loaded as expected
So that users can view all the expected options and data on the page

@smoke @displayvalidation @tcw
Scenario: Verify that Client Inquires is displayed as expected for TCW
Given I navigate to the TCW
When I click on the Login button
Then I login with user "<Username>" and password "<Password>"
And I click on the Link Submit or View Inquiries
And Submitted Inquires page is displayed with new tab

Examples: {"type": "excel", "source": "test/tcw/data/TCWTestData.xlsx", "sheet": "Credentials Testing", "filter":"Username=tccmma09"}