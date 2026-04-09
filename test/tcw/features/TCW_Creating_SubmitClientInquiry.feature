Feature: TCW_Creating_SubmitClientInquiry Feature
  
As a QA engineer
I want to verify the TCW_Creating_SubmitClientInquiry is loaded as expected
So that users can view all the expected options and data on the page

@smoke @SubmitClientInquiry @tcw
Scenario Outline: Verify that submit Client Inquiries is displayed as expected for TCW
Given I navigate to the TCW
And I dismiss the pre-login Public News pop-up if it exists
When I click on the Login button
Then I login with user "<Username>" and password "<Password>"
And I click on the Link Submit or View Inquiries
And I click on Submit and Inquiry button
And I select "General Inquiry" from the Inquiry Topic dropdown
And I select "Deal 1" from the Deal dropdown
And I enter text in the Inquiry Details text area
And I click on the Submit button
Then a confirmation message "We've received your inquiry. Your Relationship Team has been notified and will respond shortly." should be displayed


Examples: {"type": "excel", "source": "test/tcw/data/TCWTestData.xlsx", "sheet": "Credentials Testing", "filter":"Username=tccmma09"}