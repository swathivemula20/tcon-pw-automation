Feature: TCW_Client Inquiries Display Validation Feature
  
As a QA engineer
I want to verify the TCW_Client Inquiries Display Validation is loaded as expected
So that users can view all the expected options and data on the page

@smoke @displayvalidation @tcw
Scenario: Verify that Client Inquires is displayed as expected for TCW
Given I navigate to the TCW
When I click on the Login button
Then I login with user "<Username>" and password "<Password>"
And I validate the Link Submit or View Inquiries
And Submitted Inquires page is displayed with new tab
And I click on the Inquiry ID link
Then I validate the Inquiry Details page is displayed
And I validate all Inquiry Topics are displayed correctly
And I validate all available Deals are displayed
And I validate all Inquiry Status values are displayed
And I validate Last Activity shows the most recent activity
When I click on the Submit an Inquiry button
Then I validate the Submit an Inquiry to your relationship team window is displayed
When I click on the Cancel button on Submit Inquiry modal
Then I validate the Home page is displayed again
And I logout from the application

Examples: {"type": "excel", "source": "test/tcw/data/TCWTestData.xlsx", "sheet": "Credentials Testing", "filter":"Username=qaauq5733"}