Feature: TCW Validate 400 Pages Feature

As a QA engineer
I want to verify the 400 pages are displayed as expected

@smoke @displayvalidation @tcw @TestPlanId:94970 @TestSuiteId:575123 @TestCaseId:575140 @TestCaseId:575141
Scenario: Verify the 400 pages display correctly
Given I navigate to the TCW
And I dismiss the pre-login Public News pop-up if it exists
When I click on the Login button
Then I login with user "<Username>" and password "<Password>"
Then I navigate to the TCW 401 page
Then I validate the 401 error page is displayed with correct elements
Then I navigate to the TCW 403 page
Then I validate the 403 error page is displayed with correct elements
Then I navigate to the TCW 402 page
Then I validate the 402 error page is displayed with correct elements

Examples: {"type": "excel", "source": "test/tcw/data/TCWTestData.xlsx", "sheet": "Credentials Testing", "filter":"Username=tccmma09"}