Feature: TCW_Creating_SubmitClientInquiry Feature
  
As a QA engineer
I want to verify the TCW_Creating_SubmitClientInquiry is loaded as expected
So that users can view all the expected options and data on the page

@smoke @SubmitClientInquiry @tcw @TestPlanId:94970 @TestSuiteId:521767 @TestCaseId:521772
Scenario Outline: Create a Client Inquiry Submission
Given I navigate to the TCW
And I dismiss the pre-login Public News pop-up if it exists
When I click on the Login button
Then I login with user "<Username>" and password "<Password>"
And I click on the Link Submit or View Inquiries
And I click on Submit and Inquiry button
And I select "Trade Scenario Inquiry" from the Inquiry Topic dropdown
And I select "Aeolus Re Ltd KJ22" from the Deal dropdown
And I enter text in the Inquiry Details text area
And I click on the Submit button
Then a confirmation message "We've received your inquiry. Your Relationship Team has been notified and will respond shortly." should be displayed
And I click on the request Id to validate the details of the submitted inquiry


Examples: {"type": "excel", "source": "test/tcw/data/TCWTestData.xlsx", "sheet": "Credentials Testing", "filter":"Username=tccmma09"}