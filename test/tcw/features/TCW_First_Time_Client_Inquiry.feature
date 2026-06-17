Feature: TCW_First_Time_Client_Inquiry
  
As a QA engineer
I want to verify the Client Inquiry page is loaded as expected
So that a new user can view all the expected options on the page

@smoke @displayvalidation @tcw @TestPlanId:94970 @TestSuiteId:521767 @TestCaseId:521776
Scenario: Verify that TCW user can navigate to the Client Inquiry Page
Given I navigate to the TCW
And I dismiss the pre-login Public News pop-up if it exists
When I click on the Login button
Then I login with user "<Username>" and password "<Password>"
And I click on the Link Submit or View Inquiries
And Get help from your Relationship Team page is displayed


Examples: {"type": "excel", "source": "test/tcw/data/TCWTestData.xlsx", "sheet": "Credentials Testing", "filter":"Username=tccmma17"}